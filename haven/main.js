const { app, BrowserWindow, ipcMain } = require("electron");

ipcMain.on("open-site", (event, url) => {

    const siteWindow = new BrowserWindow({
        width: 1600,
        height: 900,
        autoHideMenuBar: true
    });

    siteWindow.loadURL(url);

});

function createWindow() {

    const win = new BrowserWindow({
        width: 1400,
        height: 900,

        webPreferences: {
            preload: __dirname + "/preload.js"
        }
    });

    win.webContents.openDevTools();

    win.loadFile("haven.html");

}

app.whenReady().then(createWindow);
