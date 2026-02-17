// Global helpers
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function updateBadge(count) {
  const text = count > 0 ? count.toString() : "";
  chrome.action.setBadgeText({ text });
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("list");
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearBtn");

  const renderClips = async (filter = "") => {
    const data = await chrome.storage.local.get("clips");
    const clips = data.clips || [];
    list.innerHTML = "";

    // Map and filter, ensuring we only deal with the text content
    const filtered = clips
      .map((text, originalIndex) => ({ text: String(text), originalIndex }))
      .filter((item) => item.text.toLowerCase().includes(filter.toLowerCase()))
      .reverse();

    if (filtered.length === 0) {
      list.innerHTML = `<div style="text-align:center; padding: 40px; opacity: 0.4; font-size: 13px;">Nothing here yet</div>`;
      return;
    }

    filtered.forEach((item) => {
      const div = document.createElement("div");
      div.className = "clip-item";

      const displayContent = filter
        ? item.text.replace(
            new RegExp(`(${filter})`, "gi"),
            '<span class="match" style="background: var(--warning); color: #000; padding: 0 2px; border-radius: 2px;">$1</span>',
          )
        : escapeHtml(item.text);

      // Using the Multiplication Sign (×) for a clean cross
      div.innerHTML = `
        <span class="text-content">${displayContent}</span>
        <button class="delete-btn" title="Delete">×</button>
      `;

      div.addEventListener("click", async (e) => {
        if (e.target.closest(".delete-btn")) return;
        await copyToClipboard(item.text);
        div.classList.add("copied");
        setTimeout(() => div.classList.remove("copied"), 600);
      });

      div.querySelector(".delete-btn").addEventListener("click", async (e) => {
        e.stopPropagation();
        div.classList.add("deleting");
        setTimeout(async () => {
          const res = await chrome.storage.local.get("clips");
          const currentClips = res.clips || [];
          currentClips.splice(item.originalIndex, 1);
          await chrome.storage.local.set({ clips: currentClips });
          updateBadge(currentClips.length);
          renderClips(searchInput.value);
        }, 200);
      });

      list.appendChild(div);
    });
  };

  searchInput.addEventListener("input", (e) => renderClips(e.target.value));

  clearBtn.addEventListener("click", async () => {
    await chrome.storage.local.set({ clips: [] });
    updateBadge(0);
    renderClips();
  });

  renderClips();
});
