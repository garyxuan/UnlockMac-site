"use strict";

const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const media = window.matchMedia("(prefers-color-scheme: dark)");
let preference;
let language = /^zh\b/i.test(navigator.language) ? "zh-CN" : "en";
try {
  preference = localStorage.getItem("unlockmac-theme");
  const saved = localStorage.getItem("unlockmac-language");
  if (saved === "zh-CN" || saved === "en") language = saved;
} catch {}

// A shared link overrides the preference only for this visit.
const linkedLanguage = new URLSearchParams(location.search).get("lang");
if (linkedLanguage === "zh-CN" || linkedLanguage === "en") language = linkedLanguage;

const translate = (zh, en) => language === "en" ? en : zh;

function applyTheme() {
  const theme = preference || (media.matches ? "dark" : "light");
  document.documentElement.dataset.theme = theme;
  const label = theme === "dark" ? translate("切换到浅色外观", "Switch to light mode")
                                 : translate("切换到深色外观", "Switch to dark mode");
  $(".theme-switch").setAttribute("aria-label", label);
  $(".theme-switch").title = label;
  $('link[rel="icon"]').href = theme === "dark" ? "./assets/icon-dark.png" : "./assets/icon.png";
}

media.addEventListener("change", applyTheme);
$(".theme-switch").onclick = () => {
  preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("unlockmac-theme", preference); } catch {}
  applyTheme();
};

function openPanel(dialog) {
  dialog.showModal();
  dialog.scrollTop = 0;
}

all("[data-panel]").forEach(button => {
  button.onclick = () => openPanel(document.getElementById(button.dataset.panel));
});
all("dialog").forEach(dialog => {
  dialog.querySelector(".dismiss").onclick = () => dialog.close();
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});

const guide = $("#guide");
const blocked = guide.querySelector(".blocked");
blocked.addEventListener("toggle", () => {
  if (!guide.open || !blocked.open) return;
  const panel = guide.getBoundingClientRect();
  const help = blocked.getBoundingClientRect();
  if (help.bottom > panel.bottom) {
    guide.scrollTop += help.top - panel.top - guide.querySelector(".guide-title").offsetHeight - 4;
  }
});
guide.addEventListener("close", () => { blocked.open = false; });

function configureDownload(button) {
  const platform = button.dataset.platform;
  const url = window.unlockMacDownloads?.[platform]?.trim();
  if (!url) {
    button.setAttribute("aria-haspopup", "dialog");
    button.onclick = event => {
      event.preventDefault();
      openPanel($("#guide"));
    };
    return;
  }
  const mac = platform === "mac";
  const channel = /^https:\/\/testflight\.apple\.com\//i.test(url) ? "TestFlight" : "App Store";
  button.href = url;
  button.querySelector("strong").textContent = mac ? translate("下载 Mac 版", "Download for Mac") : translate("获取 iPhone 版", "iPhone");
  button.querySelector("small").textContent = mac ? translate(".dmg", "") : channel;
  const link = document.createElement("a");
  link.href = url;
  if (mac) {
    button.download = "";
    link.download = "";
  }
  link.textContent = mac ? translate("下载 DMG", "Download the DMG") : translate("在 " + channel + " 中打开", "Open in " + channel);
  const instructions = mac ? translate("，打开后将 UnlockMac 拖入「应用程序」。", ", open it and drag UnlockMac to Applications.")
                           : translate("，在 iPhone 上安装 UnlockMac。", " to install UnlockMac on your iPhone.");
  $('[data-instructions="' + platform + '"]').replaceChildren(link, instructions);
}

function renderReleases() {
  const releases = window.unlockMacDownloads?.releases;
  if (!releases?.length) return;
  const label = item => "Mac " + item.version + " (" + item.build + ")";
  $(".release-version").textContent = label(releases[0]);
  $(".release-link").hidden = false;
  const dates = new Intl.DateTimeFormat(language, {dateStyle: "long", timeZone: "UTC"});
  $(".release-list").replaceChildren(...releases.map(release => {
    const section = document.createElement("section");
    const heading = document.createElement("h3");
    const date = document.createElement("time");
    date.dateTime = release.date;
    date.textContent = dates.format(new Date(release.date));
    heading.append(label(release), date);
    const notes = document.createElement("ul");
    for (const [zh, en] of release.notes) {
      const item = document.createElement("li");
      item.textContent = translate(zh, en).replace(/^\d+\.(?!\d)\s*/, "");
      notes.append(item);
    }
    section.append(heading, notes);
    return section;
  }));
}

// Keep the original Chinese values so switching languages needs no page reload.
const translations = [];
function registerTranslations(attribute, property) {
  all("[" + attribute + "]").forEach(node => {
    const zh = property ? node[property] : node.getAttribute("aria-label");
    const en = node.getAttribute(attribute);
    translations.push(() => {
      if (property) node[property] = translate(zh, en);
      else node.setAttribute("aria-label", translate(zh, en));
    });
  });
}
registerTranslations("data-en", "textContent");
registerTranslations("data-description-en", "content");
registerTranslations("data-alt-en", "alt");
registerTranslations("data-src-en", "src");
registerTranslations("data-href-en", "href");
registerTranslations("data-label-en");

const languageButton = $(".language-switch");
function applyLanguage() {
  document.documentElement.lang = language;
  translations.forEach(update => update());
  all("[data-page]").forEach(a => a.href = "./" + a.dataset.page + ".html?lang=" + language);
  languageButton.lang = translate("en", "zh-CN");
  languageButton.textContent = translate("EN", "中文");
  languageButton.setAttribute("aria-label", translate("Switch to English", "切换到简体中文"));
  all("[data-platform]").forEach(configureDownload);
  renderReleases();
  applyTheme();
}

languageButton.onclick = () => {
  language = translate("en", "zh-CN");
  try { localStorage.setItem("unlockmac-language", language); } catch {}
  if (linkedLanguage !== null) {
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    try { history.replaceState(history.state, "", url); } catch {}
  }
  applyLanguage();
};
applyLanguage();
