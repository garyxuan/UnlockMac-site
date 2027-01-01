"use strict";

// Newest release first. Keep older entries and their files at the original URLs.
const macReleases = [
  {
    version: "1.3.0",
    build: 66,
    download: "./downloads/UnlockMac-1.3.0-66.zip",
    date: "2027-01-01",
    notes: [["新增 Mac 设置向导，带你完成 iPhone 配对、选择锁屏和解锁功能。中途离开后，可从菜单栏继续设置。", "The new Mac setup assistant guides you through pairing your iPhone and choosing how to lock and unlock your Mac. Pick up where you left off from the menu bar."], ["授权时，小窗会提示你把 UnlockMac 图标拖到权限列表。需要重新打开应用时，设置进度会保留。", "On supported macOS versions, a floating window shows where to drag UnlockMac to grant access. Your setup progress is saved if the app needs to reopen."], ["自动解锁的两种方式现在并排显示，输入密码后也能分清当前密码和确认密码。", "Compare both Auto Unlock options side by side. Password fields now keep their labels visible as you type."]]
  },
  {
    version: "1.2.1",
    build: 65,
    download: "./downloads/UnlockMac-1.2.1-65.zip",
    date: "2027-01-01",
    notes: [["使用 1.2.0 或更早版本？请退出旧版，下载并手动替换一次。此后可在菜单栏检查更新。", "Using 1.2.0 or earlier? Quit the app and replace it manually once. Future updates will be available from the menu bar."], ["修复了部分 Mac 在 iPhone 扫码后无法完成蓝牙配对的问题。建议同时更新 iPhone 版至 1.2.1。", "Fixed a Bluetooth pairing issue affecting some Macs after scanning the QR code. Update the iPhone app to 1.2.1 as well."], ["改善了重启后的连接和提醒同步，让深色模式下的开关状态更清楚。", "Improved reconnection and reminder sync after relaunch, and made switches easier to read in Dark Mode."]]
  },
  {
    version: "1.2.0",
    build: 62,
    date: "2026-12-29",
    notes: [["新增起身提醒。在 Mac 上记下一件事，带着 iPhone 起身走开时就会收到提醒，点「完成」即可勾掉。", "Set a reminder on your Mac and get it on your iPhone when you walk away. Tap Done to check it off."], ["步行离开时，iPhone 可以通知你 Mac 是否已锁定。回来自动解锁后，如需重新锁定，可长按解锁通知，点「立即锁定」。需开启「从手机锁定 Mac」。", "Get notified on your iPhone when your Mac locks as you walk away. After an automatic unlock, touch and hold the notification and tap Lock Now to lock it again. This action requires remote locking to be enabled on your Mac."], ["即使你离开期间 Mac 曾解锁又重新锁定，回来时仍能识别配对的 iPhone 并尝试自动解锁。", "Your Mac can now recognize your return and try to unlock automatically even if it was unlocked and locked again while you were away."], ["通知与提醒需要两端都更新到 1.2.0。现在可以在 Mac 的设备信息中查看 iPhone 上的 UnlockMac 版本。", "Notifications and reminders require UnlockMac 1.2.0 on both devices. You can now see the iPhone app version in device details on your Mac."]]
  },
  {
    version: "1.1.11",
    build: 61,
    download: "./downloads/UnlockMac-1.1.11-61-notarized.dmg",
    date: "2026-12-28",
    notes: [["当 Mac 无法连接更新服务器时，UnlockMac 会自动换用备用地址再试一次。", "If your Mac can’t reach the update server, UnlockMac now tries a second download location automatically."], ["如果仍无法检查更新，手动检查时会显示具体的网络错误。", "If both attempts fail, Check for Updates now shows the network error."]]
  },
  {
    version: "1.1.10",
    build: 60,
    date: "2026-12-28",
    notes: [["在 Mac 菜单栏点「检查更新…」，可以同时检查 Mac 和配对 iPhone 上的 UnlockMac。手机端需升级至 1.1.9 或更高版本。", "Check for Updates in the Mac menu bar now checks both apps when your paired iPhone is running UnlockMac 1.1.9 or later."], ["手机端有新版本时，用 iPhone 相机扫描更新窗口中的二维码，即可前往 App Store。", "When an iPhone update is available, scan the QR code in the update window with your iPhone camera to open the App Store."]]
  },
  {
    version: "1.1.9",
    build: 59,
    date: "2026-12-25",
    notes: [["1.支持iPhone解锁自动解锁Mac", "1. Supports automatically unlocking a Mac when an iPhone is unlocked"], ["2.优化触发距离判定", "2. Optimized detection of trigger distance"]]
  },
  {
    version: "1.1.8",
    build: 58,
    date: "2026-12-24",
    notes: [
      ["首次配对时，用 iPhone 扫码，再在系统弹窗里选择这台 Mac。",
       "When pairing for the first time, scan the QR code with your iPhone, then select your Mac in the system prompt."],
      ["已经配对？更新后会尝试沿用原来的配对。如果 iPhone 提示授权，点「授权连接 Mac」即可。",
       "Already paired? UnlockMac tries to keep your pairing after the update. If your iPhone asks for permission, allow it to connect to your Mac."],
      ["改善了 iPhone 在后台重新连接 Mac 的稳定性。",
       "Your iPhone reconnects to your Mac more reliably in the background."]
    ]
  },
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

const currentMac = macReleases[0];
window.unlockMacDownloads = {
  mac: currentMac.download || "./downloads/UnlockMac-" + currentMac.version + "-" + currentMac.build + ".dmg",
  iphone: "https://apps.apple.com/app/id6851558014",
  releases: macReleases
};
