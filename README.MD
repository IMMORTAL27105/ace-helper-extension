# Ace Helper (No UI)

A lightweight Chrome extension designed to automate interactions with the Skillrack coding platform.

The extension provides helper functions for:

* Extracting the problem statement
* Injecting code into the Ace Editor
* Synchronizing editor content with hidden textareas required for submission

---

# Features

## Problem Statement Extraction

Extracts the problem statement directly from the page using DOM queries.

## Ace Editor Code Injection

* Detects the Ace Editor instance
* Removes read-only restrictions
* Injects code into the editor session
* Clears editor selection after injection

## Submission Compatibility

Updates the hidden textarea used by Skillrack and dispatches:

* `input` events
* `change` events

This ensures the platform properly detects the injected code during submission.

---

# Project Structure

```text id="v54y9o"
├── manifest.json
├── background.js
├── content.js
```

---

# Installation

1. Open Google Chrome
2. Navigate to:

   ```
   chrome://extensions/
   ```
3. Enable Developer Mode
4. Click "Load unpacked"
5. Select the project folder

---

# Usage Guidelines

## Step 1: Open a Skillrack Problem

Navigate to a Skillrack coding problem page:

```text id="cxysfh"
https://skillrack.com/faces/candidate/*
```

The extension automatically injects helper functions into the page.

---

## Step 2: Open Browser Console

Press:

### Windows / Linux

```text id="d2v3ns"
F12
```

or

```text id="ckb4p7"
Ctrl + Shift + I
```

### Mac

```text id="qjlwm1"
Cmd + Option + I
```

Then open the **Console** tab.

---

## Step 3: Extract Problem Statement

Run:

```javascript id="5c4uhh"
getProblemStatement()
```

This prints and returns the problem statement text.

---

## Step 4: Inject Code into Ace Editor

Run:

```javascript id="qjpd5q"
injectToAce(`
print("Hello World")
`)
```

The extension:

* Injects code into the Ace Editor
* Updates the hidden textarea
* Triggers required events for Skillrack submission detection

---

# How It Works

1. `content.js` sends a message to the background service worker
2. `background.js` injects helper functions into the page context
3. The extension interacts with:

   * Ace Editor (`window.ace`)
   * Hidden textarea elements required for submission

The project uses:

* Chrome Extension Manifest V3
* `chrome.scripting.executeScript`

---

# Permissions

## scripting

Used to inject scripts into Skillrack pages.

## host_permissions

Restricted to:

```text id="uzh8qt"
https://skillrack.com/*
```

---

# Limitations

* Designed specifically for Skillrack
* Requires Ace Editor to be loaded on the page
* Depends on the current DOM structure of the platform

---

# Future Improvements

* Extension popup interface
* Additional coding platform support
* Automated workflow integrations
* Enhanced editor utilities

---

# Author

Developed by IMMORTAL27105
