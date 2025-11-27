// Listen for installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});

// Listen for messages from popup or content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "popupClicked") {
    console.log("Popup button clicked!");
    // Send a response back
    sendResponse({ result: "Background received the click!" });
  }
  return true; // Indicates we wish to send a response asynchronously
});
