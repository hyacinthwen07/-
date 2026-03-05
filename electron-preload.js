
const { contextBridge, ipcRenderer } = require('electron');

// 暴露安全的 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 这里可以添加桌面端特有的功能，比如选择本地文件夹、读写本地 Excel 等
  platform: process.platform,
  version: process.versions.electron
});
