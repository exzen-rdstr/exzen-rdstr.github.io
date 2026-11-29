const path = require("path");
const { app, BrowserWindow, ipcMain } = require("electron");

const win = new BrowserWindow({
    width: 1400,
    height: 900,

    webPreferences: {
        preload: path.join(__dirname, "preload.js"),
        contextIsolation: true,
        nodeIntegration: false
    }
});

win.webContents.openDevTools();

console.log(
    "Preload path:",
    path.join(__dirname, "preload.js")
);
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
