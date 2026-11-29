const path = require("path");
const { app, BrowserWindow, ipcMain } = require("electron");

function createWindow() {
    const win = new BrowserWindow({
        width: 1400,
        height: 900,

        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    });

    // Open DevTools automatically for testing
    win.webContents.openDevTools();

    // Load Haven
    win.loadFile("haven.html");
}

// Listen for requests from Haven
ipcMain.on("open-site", (event, url) => {

    const siteWindow = new BrowserWindow({
        width: 1600,
        height: 900,
        autoHideMenuBar: true
    });

    siteWindow.loadURL(url);

});

app.whenReady().then(createWindow);
