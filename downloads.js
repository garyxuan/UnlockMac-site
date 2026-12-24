"use strict";

// Newest release first. Keep older entries and their files at the original URLs.
const macReleases = [
  {
    version: "1.1.8",
    build: 55,
    date: "2026-12-24",
    notes: [
      ["带着 iPhone 走回桌前，Mac 会更快确认你已靠近。",
       "Your Mac now checks sooner when you walk back with your iPhone."],
      ["唤醒 Mac 时，外接显示器短暂断开再恢复，自动解锁的等待时间更短。",
       "Auto Unlock waits less if a display briefly drops out and comes back as your Mac wakes."],
      ["连接或解锁遇到问题？可在 Mac 端的 UnlockMac 设置里导出诊断日志。日志默认只保存在本机。",
       "Trouble connecting or unlocking? Export diagnostics from UnlockMac settings on your Mac. Logs stay on your Mac until you share them."]
    ]
  }
];

const iphoneStoreURL = "https://apps.apple.com/app/id6851558014";
const iphoneAvailable = false;

const currentMac = macReleases[0];
window.unlockMacDownloads = {
  mac: "./downloads/UnlockMac-" + currentMac.version + "-" + currentMac.build + ".dmg",
  iphone: iphoneAvailable ? iphoneStoreURL : "",
  releases: macReleases
};
