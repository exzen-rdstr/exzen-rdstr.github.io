alert("PRELOAD LOADED");

console.log("PRELOAD LOADED");

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("havenAPI", {
    openSite(url) {
        ipcRenderer.send("open-site", url);
    }
});
