const { app, BrowserWindow } = require('electron');

function createWindow () {
  const win = new BrowserWindow({
    width: 1440,
    height: 1080,
    backgroundColor: '#000000',
    autoHideMenuBar: true, // 隐藏顶部的菜单栏，让软件更专业
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webSecurity: false // 解除视频加载限制
    }
  });

  win.maximize(); // 默认最大化
  // 这里的名字必须和你的网页文件一模一样！
  win.loadFile('404_unicorn_ultimate.html');
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});