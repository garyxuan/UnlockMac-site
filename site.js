"use strict";

const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const media = window.matchMedia("(prefers-color-scheme: dark)");
let preference;
try { preference = localStorage.getItem("unlockmac-theme"); } catch {}

function applyTheme() {
  const theme = preference || (media.matches ? "dark" : "light");
  document.documentElement.dataset.theme = theme;
  const label = theme === "dark" ? "切换到浅色外观" : "切换到深色外观";
  $(".theme-switch").setAttribute("aria-label", label);
  $(".theme-switch").title = label;
  $('link[rel="icon"]').href = theme === "dark" ? "./assets/icon-dark.png" : "./assets/icon.png";
}
applyTheme();
media.addEventListener("change", applyTheme);
$(".theme-switch").onclick = () => {
  preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("unlockmac-theme", preference); } catch {}
  applyTheme();
};

const guide = $("#guide");
const viewer = $("#viewer");

function openPanel(dialog) {
  dialog.showModal();
  dialog.scrollTop = 0;
}

function showScreenshot(platform) {
  const image = platform === "mac" ? $(".devices .window") : $(".devices .phone-screen");
  $("#preview").replaceChildren(image.cloneNode(true));
  all("[data-show]").forEach(tab => tab.setAttribute("aria-pressed", String(tab.dataset.show === platform)));
}

all("[data-panel]").forEach(button => {
  button.onclick = () => openPanel(document.getElementById(button.dataset.panel));
});
all("[data-zoom]").forEach(button => {
  button.onclick = () => {
    showScreenshot(button.dataset.zoom);
    openPanel(viewer);
  };
});
all("[data-show]").forEach(tab => {
  tab.onclick = () => showScreenshot(tab.dataset.show);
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

all("[data-platform]").forEach(button => {
  const platform = button.dataset.platform;
  const url = window.unlockMacDownloads?.[platform]?.trim();
  if (!url) {
    button.setAttribute("aria-haspopup", "dialog");
    button.onclick = event => {
      event.preventDefault();
      openPanel(guide);
    };
    return;
  }
  const mac = platform === "mac";
  const testFlight = /^https:\/\/testflight\.apple\.com\//i.test(url);
  const channel = testFlight ? "TestFlight" : "App Store";
  button.href = url;
  button.querySelector("strong").textContent = mac ? "下载 Mac 版" : "获取 iPhone 版";
  button.querySelector("small").textContent = mac ? "macOS 14+ · DMG" : "iOS 18+ · " + channel;
  const link = document.createElement("a");
  link.href = url;
  link.textContent = mac ? "下载 DMG" : "在 " + channel + " 中打开";
  const instructions = mac ? "，打开后将 UnlockMac 拖入「应用程序」。" : "，在 iPhone 上安装 UnlockMac。";
  $('[data-instructions="' + platform + '"]').replaceChildren(link, instructions);
});
