# Location Changer - Detailed Usage Guide

## Table of Contents
1. [Installing the Extension](#1-installing-the-extension)
2. [Finding the Extension in Chrome](#2-finding-the-extension-in-chrome)
3. [Pinning the Extension to Toolbar](#3-pinning-the-extension-to-toolbar)
4. [Setting Your Location](#4-setting-your-location)
5. [Using Google Maps URL](#5-using-google-maps-url)
6. [Getting Coordinates from Google Maps](#6-getting-coordinates-from-google-maps)
7. [Verifying the Location Spoof Works](#7-verifying-the-location-spoof-works)
8. [Using with AttendOn](#8-using-with-attendon)
9. [Resetting to Real Location](#9-resetting-to-real-location)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. Installing the Extension

### Step 1: Open Chrome Extensions Page

**Option A:** Type in address bar:
```
chrome://extensions/
```

**Option B:** Use menu:
1. Click the **three dots (⋮)** in top-right corner of Chrome
2. Click **More Tools**
3. Click **Extensions**

### Step 2: Enable Developer Mode

Look at the **TOP-RIGHT corner** of the extensions page. You'll see a toggle switch labeled **"Developer mode"**.

```
┌─────────────────────────────────────────────────────────┐
│  Extensions                              [Developer mode ○] │
└─────────────────────────────────────────────────────────┘
                                                    ↑
                                          Click this toggle!
```

**Click the toggle to turn it ON.** It should look like this when enabled:

```
[Developer mode ●]  ← Blue/enabled
```

### Step 3: Load the Extension

After enabling Developer mode, three buttons will appear:

```
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│   Load unpacked  │  │  Pack extension  │  │     Update       │
└──────────────────┘  └──────────────────┘  └──────────────────┘
         ↑
   Click this one!
```

1. Click **"Load unpacked"**
2. A folder selection dialog will open
3. Navigate to: `C:\Users\PC\Documents\FocalDive\Development\CBS\location-changer`
4. Click **"Select Folder"**

### Step 4: Confirm Installation

You should now see the extension in your list:

```
┌─────────────────────────────────────────────────────────┐
│  📍 Location Changer                                    │
│  Spoof your browser location to any GPS coordinates    │
│                                                         │
│  ID: xxxxxxxxxxxxxxxxxxxxxxxx                          │
│  [Remove]  [Details]  [Errors]                         │
└─────────────────────────────────────────────────────────┘
```

---

## 2. Finding the Extension in Chrome

### Where is the Chrome Toolbar?

The Chrome toolbar is at the **TOP of your browser window**, to the right of the address bar:

```
┌─────────────────────────────────────────────────────────────────────────┐
│  ←  →  ↻  │  🔒 https://www.google.com                │ 🧩 👤  ⋮  │
│           │                                            │              │
│  Back/    │           Address Bar                      │  Toolbar     │
│  Forward  │                                            │  Area        │
└─────────────────────────────────────────────────────────────────────────┘
                                                              ↑
                                                    Extensions are here!
```

### The Puzzle Piece Icon (🧩)

Look for the **puzzle piece icon** - this is the Extensions button:

```
                                               ┌───┐
                                               │ 🧩 │  ← Click this!
                                               └───┘
```

Click the puzzle piece to see all your extensions.

---

## 3. Pinning the Extension to Toolbar

For easy access, you should PIN the extension:

### Step 1: Click the Puzzle Icon (🧩)

A dropdown menu will appear showing all your extensions:

```
┌─────────────────────────────────────┐
│  Extensions                         │
├─────────────────────────────────────┤
│  📍 Location Changer           📌   │  ← Click the pin!
│  📧 Gmail                      📌   │
│  🔒 Password Manager           📌   │
├─────────────────────────────────────┤
│  Manage Extensions                  │
└─────────────────────────────────────┘
```

### Step 2: Click the Pin Icon

Click the **pin icon (📌)** next to "Location Changer"

When pinned, the pin turns **blue** and the extension icon appears directly in your toolbar:

```
┌─────────────────────────────────────────────────────────────────────────┐
│  ←  →  ↻  │  🔒 https://www.google.com         │ 📍 🧩 👤  ⋮  │
│           │                                     │                     │
└─────────────────────────────────────────────────────────────────────────┘
                                                    ↑
                                          Location Changer icon!
```

Now you can click the **📍 icon** directly to open the extension.

---

## 4. Setting Your Location

### Step 1: Open the Extension

Click the **📍 Location Changer icon** in your toolbar.

A popup window will appear:

```
┌───────────────────────────────────┐
│     📍 Location Changer           │
│                                   │
│  ● Location spoofing disabled     │
│                                   │
│  ENTER COORDINATES                │
│  ┌─────────────────────────────┐  │
│  │ Latitude: [6.9271         ] │  │
│  └─────────────────────────────┘  │
│  ┌─────────────────────────────┐  │
│  │ Longitude: [79.8612       ] │  │
│  └─────────────────────────────┘  │
│                                   │
│  ────────── OR ──────────         │
│                                   │
│  PASTE GOOGLE MAPS URL            │
│  ┌───────────────────────┐ ┌───┐  │
│  │ Paste URL here...     │ │Ext│  │
│  └───────────────────────┘ └───┘  │
│                                   │
│  ACCURACY (METERS)                │
│  ┌─────────────────────────────┐  │
│  │ [10                       ] │  │
│  └─────────────────────────────┘  │
│                                   │
│  ┌─────────────────┐ ┌─────────┐  │
│  │  Set Location   │ │  Reset  │  │
│  └─────────────────┘ └─────────┘  │
│                                   │
│  Current Spoofed Location:        │
│  Not set                          │
│                                   │
│  💡 After setting location,       │
│     refresh the target page       │
└───────────────────────────────────┘
```

### Step 2: Enter Coordinates

1. In the **Latitude** field, enter the latitude number
   - Example: `6.9271`
   - Range: -90 to 90

2. In the **Longitude** field, enter the longitude number
   - Example: `79.8612`
   - Range: -180 to 180

### Step 3: Set Accuracy (Optional)

The **Accuracy** field sets how precise the GPS reading appears (in meters):
- Lower number = More precise (like indoor GPS)
- Default is 10 meters

### Step 4: Click "Set Location"

Click the blue **"Set Location"** button.

You'll see:
- Status changes to **"Location spoofing active"** (green dot)
- Current coordinates displayed at bottom

### Step 5: Refresh Your Target Website

**⚠️ IMPORTANT:** You must refresh (F5) the website you want to spoof location for!

---

## 5. Using Google Maps URL

Instead of typing coordinates, you can paste a Google Maps URL:

### Step 1: Copy a Google Maps URL

Go to Google Maps, find a location, and copy the URL from your address bar. Examples:

```
https://www.google.com/maps/@6.9271,79.8612,15z
https://www.google.com/maps/place/6.9271,79.8612
https://www.google.com/maps?q=6.9271,79.8612
```

### Step 2: Paste in the Extension

1. Open the Location Changer extension
2. Paste the URL in the "Paste Google Maps URL" field
3. Click the **"Extract"** button

### Step 3: Verify and Set

- The coordinates will automatically fill in the Latitude/Longitude fields
- Click **"Set Location"**
- Refresh your target page

---

## 6. Getting Coordinates from Google Maps

### Method 1: Right-Click Menu (Easiest)

1. Go to [Google Maps](https://www.google.com/maps)
2. Find the location you want
3. **Right-click** on that exact spot on the map
4. A menu appears with the coordinates at the top:

```
┌─────────────────────────────────┐
│  6.9271, 79.8612               │  ← Click to copy!
├─────────────────────────────────┤
│  Directions to here            │
│  Directions from here          │
│  Measure distance              │
│  ...                           │
└─────────────────────────────────┘
```

5. **Click the coordinates** - they're automatically copied!
6. Paste into the extension (separate lat and lng into each field)

### Method 2: Copy from Address Bar

1. Navigate to any place on Google Maps
2. The URL contains coordinates like: `@6.9271,79.8612,15z`
3. Copy the entire URL
4. Paste in extension and click "Extract"

### Method 3: Search a Place

1. Search for a place (e.g., "University of Colombo")
2. Click on the place to select it
3. Look in the URL - coordinates are there
4. Copy URL and use "Extract" in extension

---

## 7. Verifying the Location Spoof Works

### Quick Test

1. Set your fake location in the extension
2. Open a **NEW TAB**
3. Go to: https://www.google.com/maps
4. Click the **"Your Location"** button (looks like a target/crosshair):

```
┌────────────────────────────────────────┐
│                                        │
│              MAP                       │
│                               ┌───┐    │
│                               │ ◎ │ ← Click this!
│                               └───┘    │
│                               ┌───┐    │
│                               │ + │    │
│                               └───┘    │
│                               ┌───┐    │
│                               │ - │    │
│                               └───┘    │
└────────────────────────────────────────┘
```

5. The map should center on your **SPOOFED location**, not your real location!

### Alternative Test (Developer Console)

1. Press **F12** to open Developer Tools
2. Go to the **Console** tab
3. Type this command and press Enter:

```javascript
navigator.geolocation.getCurrentPosition(pos => console.log(pos.coords.latitude, pos.coords.longitude))
```

4. It should show your spoofed coordinates!

---

## 8. Using with AttendOn

### Before Marking Attendance

1. **Open the Location Changer extension**
2. **Enter your university coordinates** (get from Google Maps)
3. **Click "Set Location"**
4. **Confirm status shows "Location spoofing active"**

### Mark Attendance

1. Open AttendOn in a **NEW TAB** (or refresh if already open)
2. Log in and navigate to attendance
3. Mark your attendance
4. AttendOn will receive your spoofed location!

### Tips for AttendOn

- Get the EXACT coordinates of your lecture hall for best accuracy
- Set accuracy to 10-20 meters (realistic GPS)
- Always refresh AttendOn AFTER changing location
- Keep the extension active while marking attendance

---

## 9. Resetting to Real Location

To stop spoofing and return to your real location:

1. Click the **📍 Location Changer** icon
2. Click the **"Reset"** button (red button)
3. Status will change to "Location spoofing disabled"
4. Refresh any open pages

---

## 10. Troubleshooting

### Problem: "Location not changing"

**Solutions:**
1. Make sure status shows "Location spoofing active" (green dot)
2. **REFRESH the page** (press F5 or Ctrl+R)
3. Try opening the site in a NEW tab after setting location
4. Close all tabs of that site and reopen

### Problem: "Coordinates extraction shows error"

**Solutions:**
- Make sure you copied the COMPLETE Google Maps URL
- Try copying directly from the address bar
- Some shortened URLs may not work - use full URL

### Problem: "Extension not appearing in toolbar"

**Solutions:**
1. Click the puzzle icon (🧩) to find it
2. Pin the extension (click the pin icon)
3. Go to `chrome://extensions/` and make sure it's enabled

### Problem: "Site still shows real location"

**Possible causes:**
- Page was loaded BEFORE you set the location
- Site uses IP-based geolocation (extension can't spoof this)
- Site cached your previous location

**Solutions:**
- Clear browser cache for that site (Ctrl+Shift+Delete)
- Open in Incognito mode (Ctrl+Shift+N)
- Set location BEFORE opening the site
- Try refreshing multiple times

### Problem: "Extension shows errors"

**Solutions:**
1. Go to `chrome://extensions/`
2. Find "Location Changer"
3. If there's an "Errors" button, click it to see details
4. Try: Click "Remove" → then reload the extension fresh

---

## Quick Reference Card

| Action | How To |
|--------|--------|
| Open extension | Click 📍 in toolbar (or puzzle icon first) |
| Set location | Enter lat/lng → Click "Set Location" |
| Use Maps URL | Paste URL → Click "Extract" → Click "Set Location" |
| Get coordinates | Right-click on Google Maps → Click coordinates |
| Verify working | Google Maps → Click target icon → Check location |
| Reset location | Click "Reset" button |
| **Always remember** | **REFRESH the target page after setting location!** |

---

## Example Coordinates

| Location | Latitude | Longitude |
|----------|----------|-----------|
| New York City, USA | 40.7128 | -74.0060 |
| London, UK | 51.5074 | -0.1278 |
| Tokyo, Japan | 35.6762 | 139.6503 |
| Sydney, Australia | -33.8688 | 151.2093 |
| Colombo, Sri Lanka | 6.9271 | 79.8612 |
| Dubai, UAE | 25.2048 | 55.2708 |

---

## Need More Help?

1. Check the browser console (F12 → Console) for error messages
2. Look for `[Location Changer]` messages in the console
3. Make sure the extension is enabled in `chrome://extensions/`
