document.addEventListener('DOMContentLoaded', () => {
  const latitudeInput = document.getElementById('latitude');
  const longitudeInput = document.getElementById('longitude');
  const accuracyInput = document.getElementById('accuracy');
  const mapsUrlInput = document.getElementById('mapsUrl');
  const parseUrlBtn = document.getElementById('parseUrl');
  const setLocationBtn = document.getElementById('setLocation');
  const clearLocationBtn = document.getElementById('clearLocation');
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');
  const currentCoords = document.getElementById('currentCoords');

  // Load saved location on popup open
  loadSavedLocation();

  // Parse Google Maps URL
  parseUrlBtn.addEventListener('click', () => {
    const url = mapsUrlInput.value.trim();
    const coords = parseGoogleMapsUrl(url);
    
    if (coords) {
      latitudeInput.value = coords.latitude;
      longitudeInput.value = coords.longitude;
      mapsUrlInput.value = '';
      showNotification('Coordinates extracted successfully!', 'success');
    } else {
      showNotification('Could not extract coordinates from URL', 'error');
    }
  });

  // Set location
  setLocationBtn.addEventListener('click', () => {
    const latitude = parseFloat(latitudeInput.value);
    const longitude = parseFloat(longitudeInput.value);
    const accuracy = parseInt(accuracyInput.value) || 10;

    if (isNaN(latitude) || isNaN(longitude)) {
      showNotification('Please enter valid coordinates', 'error');
      return;
    }

    if (latitude < -90 || latitude > 90) {
      showNotification('Latitude must be between -90 and 90', 'error');
      return;
    }

    if (longitude < -180 || longitude > 180) {
      showNotification('Longitude must be between -180 and 180', 'error');
      return;
    }

    const locationData = {
      enabled: true,
      latitude,
      longitude,
      accuracy
    };

    chrome.storage.local.set({ locationData }, () => {
      updateUI(locationData);
      
      // Notify background.js to inject into all tabs
      chrome.runtime.sendMessage({ action: 'locationUpdated', data: locationData });
      
      showNotification('Location set! Refresh target page.', 'success');
    });
  });

  // Clear/Reset location
  clearLocationBtn.addEventListener('click', () => {
    const locationData = {
      enabled: false,
      latitude: null,
      longitude: null,
      accuracy: 10
    };

    chrome.storage.local.set({ locationData }, () => {
      latitudeInput.value = '';
      longitudeInput.value = '';
      accuracyInput.value = '10';
      updateUI(locationData);
      
      // Notify background.js
      chrome.runtime.sendMessage({ action: 'locationUpdated', data: locationData });
      
      showNotification('Reset! Click location button to get real location.', 'success');
    });
  });

  function loadSavedLocation() {
    chrome.storage.local.get(['locationData'], (result) => {
      if (result.locationData) {
        const data = result.locationData;
        if (data.latitude !== null) {
          latitudeInput.value = data.latitude;
        }
        if (data.longitude !== null) {
          longitudeInput.value = data.longitude;
        }
        if (data.accuracy) {
          accuracyInput.value = data.accuracy;
        }
        updateUI(data);
      }
    });
  }

  function updateUI(data) {
    if (data.enabled && data.latitude !== null && data.longitude !== null) {
      statusDot.classList.add('active');
      statusText.textContent = 'Location spoofing active';
      currentCoords.textContent = `${data.latitude}, ${data.longitude} (±${data.accuracy}m)`;
    } else {
      statusDot.classList.remove('active');
      statusText.textContent = 'Location spoofing disabled';
      currentCoords.textContent = 'Not set';
    }
  }

  function parseGoogleMapsUrl(url) {
    if (!url) return null;

    // Pattern 1: @lat,lng,zoom format
    // https://www.google.com/maps/@6.9271,79.8612,15z
    let match = url.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    if (match) {
      return {
        latitude: parseFloat(match[1]),
        longitude: parseFloat(match[2])
      };
    }

    // Pattern 2: ?q=lat,lng format
    // https://www.google.com/maps?q=6.9271,79.8612
    match = url.match(/[?&]q=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    if (match) {
      return {
        latitude: parseFloat(match[1]),
        longitude: parseFloat(match[2])
      };
    }

    // Pattern 3: /place/lat,lng format
    // https://www.google.com/maps/place/6.9271,79.8612
    match = url.match(/\/place\/(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    if (match) {
      return {
        latitude: parseFloat(match[1]),
        longitude: parseFloat(match[2])
      };
    }

    // Pattern 4: !3d lat !4d lng format (from embed/directions)
    // ...!3d6.9271!4d79.8612...
    match = url.match(/!3d(-?\d+\.?\d*)!4d(-?\d+\.?\d*)/);
    if (match) {
      return {
        latitude: parseFloat(match[1]),
        longitude: parseFloat(match[2])
      };
    }

    // Pattern 5: ll=lat,lng format
    match = url.match(/ll=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    if (match) {
      return {
        latitude: parseFloat(match[1]),
        longitude: parseFloat(match[2])
      };
    }

    // Pattern 6: destination or origin params
    match = url.match(/destination=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    if (match) {
      return {
        latitude: parseFloat(match[1]),
        longitude: parseFloat(match[2])
      };
    }

    return null;
  }

  function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 10px;
      left: 50%;
      transform: translateX(-50%);
      padding: 10px 20px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      z-index: 1000;
      animation: slideDown 0.3s ease;
      ${type === 'success' 
        ? 'background: #2ed573; color: #000;' 
        : 'background: #ff4757; color: #fff;'}
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove after 2 seconds
    setTimeout(() => {
      notification.style.animation = 'slideUp 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }

  // Add animation styles
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideDown {
      from { top: -50px; opacity: 0; }
      to { top: 10px; opacity: 1; }
    }
    @keyframes slideUp {
      from { top: 10px; opacity: 1; }
      to { top: -50px; opacity: 0; }
    }
  `;
  document.head.appendChild(style);
});
