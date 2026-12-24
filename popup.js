const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const currentWindowInput = document.getElementById("current-window");
const saveButton = document.getElementById("save");
const statusText = document.getElementById("status");

nameInput.value = `Sekmeler ${new Date().toLocaleDateString("tr-TR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
})}`;
nameInput.select();

// Boş "yeni sekme" sayfaları kaydedilmez.
const isBlank = (url) => /^(about:blank|(chrome|edge):\/\/(newtab|new-tab-page).*)?$/.test(url);

async function getOpenTabs(currentWindowOnly) {
  const tabs = await chrome.tabs.query(currentWindowOnly ? { currentWindow: true } : {});
  return tabs
    .map((tab) => ({ url: tab.url || tab.pendingUrl || "", title: tab.title }))
    .filter((tab) => !isBlank(tab.url));
}

// Yer imleri çubuğunda aynı adlı klasör varsa onu kullanır, yoksa oluşturur.
async function getFolder(title) {
  const [root] = await chrome.bookmarks.getTree();
  const bookmarksBar = root.children[0];
  const existing = bookmarksBar.children.find((node) => !node.url && node.title === title);
  return existing ?? { ...(await chrome.bookmarks.create({ parentId: bookmarksBar.id, title })), children: [] };
}

async function saveTabs(folderName, currentWindowOnly) {
  const tabs = await getOpenTabs(currentWindowOnly);
  if (tabs.length === 0) throw new Error("Kaydedilecek açık sekme yok.");

  const folder = await getFolder(folderName);
  const seen = new Set(folder.children.map((node) => node.url));
  const newTabs = tabs.filter((tab) => !seen.has(tab.url) && seen.add(tab.url));

  // İstekler topluca gönderilir; popup erken kapansa bile kayıt yarım kalmaz.
  const results = await Promise.allSettled(
    newTabs.map((tab) =>
      chrome.bookmarks.create({ parentId: folder.id, title: tab.title || tab.url, url: tab.url })
    )
  );
  const failed = results.filter((result) => result.status === "rejected").length;
  return { saved: newTabs.length - failed, skipped: tabs.length - newTabs.length, failed };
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
    const { saved, skipped, failed } = await saveTabs(folderName, currentWindowInput.checked);
    statusText.textContent =
      `✓ ${saved} sekme "${folderName}" klasörüne kaydedildi.` +
      (skipped ? ` ${skipped} yinelenen sekme atlandı.` : "") +
      (failed ? ` ${failed} sekme kaydedilemedi.` : "");
  } catch (error) {
    statusText.textContent = `Hata: ${error.message}`;
  } finally {
    saveButton.disabled = false;
  }
});
