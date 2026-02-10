// Location Changer - Background Service Worker
// Uses chrome.scripting.executeScript with world: 'MAIN' to bypass CSP

// Setup function - stores originals and creates dynamic override
// This reads from window.__spoofedLocation on EACH call (not cached)
function setupGeolocationOverride(locationData) {
  // Store the spoofed location in window for dynamic updates
  window.__spoofedLocation = locationData;
  
  // Only setup overrides once - check if already done
  if (window.__locationChangerInstalled) {
    console.log('[Location Changer] Already installed, updating location to:', 
      locationData.enabled ? (locationData.latitude + ', ' + locationData.longitude) : 'DISABLED');
    return;
  }
  
  // Store original geolocation methods for restoration
  window.__originalGeolocation = {
    getCurrentPosition: navigator.geolocation.getCurrentPosition.bind(navigator.geolocation),
    watchPosition: navigator.geolocation.watchPosition.bind(navigator.geolocation),
    clearWatch: navigator.geolocation.clearWatch.bind(navigator.geolocation)
  };
  
  // Create fake position - reads CURRENT values from window.__spoofedLocation
  function createFakePosition() {
    const loc = window.__spoofedLocation;
    return {
      coords: {
        latitude: loc.latitude,
        longitude: loc.longitude,
        accuracy: loc.accuracy || 10,
        altitude: null,
        altitudeAccuracy: null,
        heading: null,
        speed: null
      },
      timestamp: Date.now()
    };
  }

  // Override getCurrentPosition - checks enabled status on each call
  navigator.geolocation.getCurrentPosition = function(successCallback, errorCallback, options) {
    const loc = window.__spoofedLocation;
    
    // If disabled, use original
    if (!loc || !loc.enabled) {
      console.log('[Location Changer] Spoofing disabled, using real location');
      return window.__originalGeolocation.getCurrentPosition(successCallback, errorCallback, options);
    }
    
    console.log('[Location Changer] Returning spoofed location:', loc.latitude, loc.longitude);
    setTimeout(() => successCallback(createFakePosition()), 50 + Math.random() * 100);
  };

  // Override watchPosition - checks enabled status on each call
  navigator.geolocation.watchPosition = function(successCallback, errorCallback, options) {
    const loc = window.__spoofedLocation;
    
    // If disabled, use original
    if (!loc || !loc.enabled) {
      console.log('[Location Changer] Spoofing disabled, using real watchPosition');
      return window.__originalGeolocation.watchPosition(successCallback, errorCallback, options);
    }
    
    console.log('[Location Changer] Spoofing watchPosition:', loc.latitude, loc.longitude);
    const watchId = Math.floor(Math.random() * 10000);
    
    setTimeout(() => successCallback(createFakePosition()), 50 + Math.random() * 100);
    
    const intervalId = setInterval(() => {
      // Check if still enabled on each interval
      const currentLoc = window.__spoofedLocation;
      if (!currentLoc || !currentLoc.enabled) {
        clearInterval(intervalId);
        return;
      }
      const position = createFakePosition();
      position.coords.latitude += (Math.random() - 0.5) * 0.00001;
      position.coords.longitude += (Math.random() - 0.5) * 0.00001;
      successCallback(position);
    }, 3000);

    if (!window.__locationChangerWatches) window.__locationChangerWatches = {};
    window.__locationChangerWatches[watchId] = intervalId;
    return watchId;
  };

  // Override clearWatch
  navigator.geolocation.clearWatch = function(watchId) {
    if (window.__locationChangerWatches && window.__locationChangerWatches[watchId]) {
      clearInterval(window.__locationChangerWatches[watchId]);
      delete window.__locationChangerWatches[watchId];
    }
    // Also call original in case it was a real watch
    try {
      window.__originalGeolocation.clearWatch(watchId);
    } catch(e) {}
  };

  window.__locationChangerInstalled = true;
  console.log('[Location Changer] Geolocation override installed!');
  if (locationData.enabled) {
    console.log('[Location Changer] Spoofing to:', locationData.latitude, locationData.longitude);
  }
}

// Just update the location data without re-installing overrides
function updateSpoofedLocation(locationData) {
  window.__spoofedLocation = locationData;
  console.log('[Location Changer] Location updated:', 
    locationData.enabled ? (locationData.latitude + ', ' + locationData.longitude) : 'DISABLED');
}

// Inject the override into a tab
async function injectLocationOverride(tabId, forceUpdate = false) {
  try {
    const result = await chrome.storage.local.get(['locationData']);
    const locationData = result.locationData || { enabled: false };

    // Always inject - even when disabled (so it can use real location)
    await chrome.scripting.executeScript({
      target: { tabId: tabId },
      world: 'MAIN',
      func: setupGeolocationOverride,
      args: [locationData]
    });
    
    console.log('[Location Changer] Injected into tab:', tabId);
  } catch (error) {
    // Ignore errors for tabs we can't access
  }
}

// Update location in existing tabs (without re-installing)
async function updateLocationInTab(tabId, locationData) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tabId },
      world: 'MAIN',
      func: updateSpoofedLocation,
      args: [locationData]
    });
  } catch (error) {
    // Ignore errors
  }
}

// Listen for page navigation - inject EARLY before page scripts run
chrome.webNavigation.onCommitted.addListener(async (details) => {
  if (details.frameId === 0 && (details.url.startsWith('http://') || details.url.startsWith('https://'))) {
    await injectLocationOverride(details.tabId);
  }
});

// Also inject when tab starts loading
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading' && tab.url && (tab.url.startsWith('http://') || tab.url.startsWith('https://'))) {
    await injectLocationOverride(tabId);
  }
});

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'locationUpdated') {
    const locationData = message.data;
    
    // Update location in all existing tabs
    chrome.tabs.query({}, async (tabs) => {
      for (const tab of tabs) {
        if (tab.url && (tab.url.startsWith('http://') || tab.url.startsWith('https://'))) {
          // First ensure override is installed, then update location
          await injectLocationOverride(tab.id);
          await updateLocationInTab(tab.id, locationData);
        }
      }
    });
    sendResponse({ success: true });
  }
  
  if (message.action === 'getLocation') {
    chrome.storage.local.get(['locationData'], (result) => {
      sendResponse({ data: result.locationData || null });
    });
    return true;
  }
});

// Initialize default settings on install
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    chrome.storage.local.set({
      locationData: {
        enabled: false,
        latitude: null,
        longitude: null,
        accuracy: 10
      }
    });
    console.log('[Location Changer] Extension installed');
  }
});

console.log('[Location Changer] Background service worker started');