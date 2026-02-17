document.addEventListener("copy", () => {
  // Grab the text currently highlighted by the user
  const selectedText = window.getSelection().toString();

  if (selectedText && selectedText.trim().length > 0) {
    chrome.runtime.sendMessage(
      {
        type: "NEW_COPY",
        text: selectedText,
      },
      (response) => {
        // Handle the case where the background script might be asleep
        if (chrome.runtime.lastError) {
          console.warn(
            "Background script not responding. Try refreshing the page.",
          );
        }
      },
    );
  }
});
