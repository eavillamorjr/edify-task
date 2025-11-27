document.addEventListener('DOMContentLoaded', function() {
  const button = document.getElementById('click-me');
  const status = document.getElementById('status');

  button.addEventListener('click', function() {
    status.textContent = 'Button clicked!';

    // Example: Send a message to the background script
    chrome.runtime.sendMessage({ action: "popupClicked" }, function(response) {
      if (chrome.runtime.lastError) {
        console.error(chrome.runtime.lastError);
        status.textContent = 'Error sending message';
      } else {
        console.log("Response from background:", response);
        if (response && response.result) {
          status.textContent = response.result;
        }
      }
    });

    // Example: Execute a script on the current tab
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      if (tabs[0]) {
        chrome.scripting.executeScript({
          target: {tabId: tabs[0].id},
          function: () => {
            alert('Hello from the extension popup!');
          }
        });
      }
    });
  });
});
