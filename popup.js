const button = document.getElementById("go");
const hint = document.getElementById("hint");

function convert(rawUrl) {
  const url = new URL(rawUrl);
  if (!/(^|\.)kinopoisk\.ru$/i.test(url.hostname)) return null;
  url.hostname = url.hostname.replace(/kinopoisk\.ru$/i, "kinokino.vip");
  return url.toString();
}

chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
  const target = tab && tab.url ? convert(tab.url) : null;

  if (!target) {
    button.disabled = true;
    hint.textContent = "Откройте страницу на kinopoisk.ru";
    return;
  }

  hint.textContent = target;
  button.addEventListener("click", () => {
    chrome.tabs.create({ url: target });
    window.close();
  });
});
