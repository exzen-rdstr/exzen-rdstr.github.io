const { app, BrowserWindow, ipcMain } = require("electron");

function createWindow() {

   const win = new BrowserWindow({
    width: 1400,
    height: 900,

    webPreferences: {
        preload: path.join(__dirname, "preload.js")
    }
});

   ipcMain.on("open-site", (event, url) => {

    const siteWindow = new BrowserWindow({

        width: 1600,
        height: 900,

        autoHideMenuBar: true
    });

    siteWindow.loadURL(url);

});

    win.loadFile('haven.html');
}

app.whenReady().then(createWindow);
