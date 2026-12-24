const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const saveButton = document.getElementById("save");
const statusText = document.getElementById("status");

// Boş "yeni sekme" sayfaları kaydedilmez.
const isBlank = (url) => /^(about:blank|(chrome|edge):\/\/(newtab|new-tab-page).*)?$/.test(url);

async function getOpenTabs() {
  const tabs = await chrome.tabs.query({}); // tüm pencereler
  return tabs
    .map((tab) => ({ url: tab.url || tab.pendingUrl || "", title: tab.title }))
    .filter((tab) => !isBlank(tab.url));
}

async function saveTabs(folderName) {
  const tabs = await getOpenTabs();
  if (tabs.length === 0) throw new Error("Kaydedilecek açık sekme yok.");

  const [root] = await chrome.bookmarks.getTree();
  const bookmarksBar = root.children[0];
  const folder = await chrome.bookmarks.create({ parentId: bookmarksBar.id, title: folderName });

  // İstekler topluca gönderilir; popup erken kapansa bile kayıt yarım kalmaz.
  const results = await Promise.allSettled(
    tabs.map((tab) =>
      chrome.bookmarks.create({ parentId: folder.id, title: tab.title || tab.url, url: tab.url })
    )
  );
  const failed = results.filter((result) => result.status === "rejected").length;
  return { saved: tabs.length - failed, failed };
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const folderName = nameInput.value.trim();
  if (!folderName) {
    statusText.textContent = "Lütfen bir klasör adı yazın.";
    return;
  }

  saveButton.disabled = true;
  try {
    const { saved, failed } = await saveTabs(folderName);
    statusText.textContent =
      `✓ ${saved} sekme "${folderName}" klasörüne kaydedildi.` +
      (failed ? ` ${failed} sekme kaydedilemedi.` : "");
    // Yanlışlıkla ikinci kez kaydetmeyi önlemek için düğme kapalı kalır.
  } catch (error) {
    statusText.textContent = `Hata: ${error.message}`;
    saveButton.disabled = false;
  }
});
