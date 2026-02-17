// Listen for messages from content.js or popup.js
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "NEW_COPY") {
    handleNewClip(message.text);
  }
});

// Logic to save clips and update badge
async function handleNewClip(text) {
  const { clips = [] } = await chrome.storage.local.get("clips");

  // Skip if it's a duplicate of the most recent item
  if (clips.length > 0 && clips[clips.length - 1] === text) return;

  clips.push(text);

  // Maintain a limit (Circular Buffer logic)
  if (clips.length > 50) clips.shift();

  await chrome.storage.local.set({ clips });
  
  // Note: Badge update is handled by the onChanged listener below
}

// ⭐️ THE RIGHT WAY: Sync Badge with Storage
// This works whether you add a clip, delete one, or clear all
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.clips) {
    const newCount = changes.clips.newValue ? changes.clips.newValue.length : 0;
    const badgeText = newCount > 0 ? newCount.toString() : "";
    
    chrome.action.setBadgeText({ text: badgeText });
    chrome.action.setBadgeBackgroundColor({ color: "#1a73e8" });
  }
});