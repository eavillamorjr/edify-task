// This script runs on web pages that match the pattern in manifest.json

console.log("Extension content script loaded.");

// Example: Listen for messages from the background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log("Content script received message:", request);
  sendResponse({status: "received"});
});

// Example: Modify the page
// document.body.style.border = "5px solid red";
