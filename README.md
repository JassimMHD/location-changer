# Location Changer - Chrome Extension

A Chrome extension to spoof your browser's geolocation to any GPS coordinates. Perfect for testing location-based web applications like AttendOn.

## 🚀 Installation

1. **Open Chrome Extensions Page**
   - Go to `chrome://extensions/` in your Chrome browser
   - Or click Menu (⋮) → More Tools → Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension**
   - Click "Load unpacked"
   - Navigate to this folder (`location-changer`)
   - Click "Select Folder"

4. **Pin the Extension** (Optional)
   - Click the puzzle icon 🧩 in the Chrome toolbar(beside the search bar)
   - Click the pin icon next to "Location Changer"

## 📍 How to Use

### Method 1: Enter Coordinates Directly
1. Click the extension icon in your toolbar
2. Enter **Latitude** (e.g., `6.9271`)
3. Enter **Longitude** (e.g., `79.8612`)
4. Click **"Set Location"**
5. **Refresh** the target website (AttendOn, etc.)

### Method 2: Use Google Maps URL
1. Go to Google Maps and find your desired location
2. Copy the URL from the address bar
3. Click the extension icon
4. Paste the URL in the "Paste Google Maps URL" field
5. Click **"Extract"** - coordinates will auto-fill
6. Click **"Set Location"**
7. **Refresh** the target website

### Getting Coordinates from Google Maps
1. Open [Google Maps](https://www.google.com/maps)
2. Right-click on any location
3. Click the coordinates that appear (they'll be copied)
4. Paste directly into the Latitude/Longitude fields

## ✅ Verify It's Working

1. Set your desired location in the extension
2. Open a new tab and go to: https://www.google.com/maps
3. Click the "Your location" button (target icon on the right side)
4. The map should center on your spoofed location!

## 🎓 Using with AttendOn

1. Set your location to your university coordinates
2. Open the AttendOn web app
3. Mark your attendance
4. The app will see the spoofed location

## ⚙️ Options

- **Accuracy**: Set GPS accuracy in meters (default: 10m). Lower = more precise
- **Reset**: Click "Reset" to disable spoofing and use real location

## 🔧 Troubleshooting

**Location not changing?**
- Make sure to **refresh the page** after setting location
- Check that the status shows "Location spoofing active"
- Try closing and reopening the target tab

**Extension not loading?**
- Ensure Developer mode is enabled
- Check for errors in `chrome://extensions/`

**Site detects spoofing?**
- Some sites may use additional checks beyond GPS
- Try adjusting accuracy to match real GPS behavior

## 📁 Files

```
location-changer/
├── manifest.json      # Extension configuration
├── popup.html         # Extension popup UI
├── popup.js           # Popup logic & URL parsing
├── content.js         # Geolocation API override
├── background.js      # Service worker
├── styles.css         # Popup styling
├── icons/             # Extension icons
└── README.md          # This file
```

## ⚠️ Disclaimer

This extension is intended for:
- Development and testing purposes
- Educational use

Use responsibly and in accordance with applicable laws and terms of service.

## 🐛 Known Limitations

- Location changes require page refresh to take effect
- Does not affect other location methods (IP geolocation, WiFi triangulation)
- Only works in Chrome/Chromium-based browsers
