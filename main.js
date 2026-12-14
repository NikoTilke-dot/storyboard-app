"use strict";
/* Storyboard – Desktop-App (Electron)
   Fenster für die einzelne HTML-Datei storyboard.html.
   Daten (localStorage der Webansicht) bleiben im App-Profil erhalten. */

const { app, BrowserWindow, shell, screen } = require("electron");
const path = require("path");
const fs = require("fs");

const APP_TITLE = "Storyboard – Das Buch";
let mainWindow = null;

/* ---------- Fensterzustand merken ---------- */
function statePath() {
  return path.join(app.getPath("userData"), "window-state.json");
}
function loadState() {
  try {
    const s = JSON.parse(fs.readFileSync(statePath(), "utf8"));
    if (s && s.width >= 820 && s.height >= 560) return s;
  } catch (e) { /* erster Start */ }
  return null;
}
function saveState() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  try {
    const b = mainWindow.getNormalBounds();
    fs.writeFileSync(statePath(), JSON.stringify(b));
  } catch (e) { /* ignorieren */ }
}
function stateIsVisible(s) {
  if (!s) return false;
  return screen.getAllDisplays().some(d => {
    const a = d.workArea;
    return s.x + 120 > a.x && s.y + 60 > a.y && s.x < a.x + a.width && s.y < a.y + a.height;
  });
}
function iconPath() {
  return app.isPackaged
    ? path.join(process.resourcesPath, "icon.png")
    : path.join(__dirname, "build", "icon.png");
}

/* ---------- Hauptfenster ---------- */
function createWindow() {
  const s = loadState();
  const visible = stateIsVisible(s);

  mainWindow = new BrowserWindow({
    title: APP_TITLE,
    x: visible ? s.x : undefined,
    y: visible ? s.y : undefined,
    width: visible ? s.width : 1400,
    height: visible ? s.height : 900,
    minWidth: 820,
    minHeight: 560,
    center: !visible,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#101218",
    icon: iconPath(),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, "storyboard.html"));
  mainWindow.once("ready-to-show", () => mainWindow.show());
  mainWindow.on("close", saveState);
  mainWindow.on("closed", () => { mainWindow = null; });

  // Kein natives Menü – dafür Tastaturkürzel direkt abfangen
  mainWindow.webContents.on("before-input-event", (event, input) => {
    const wc = mainWindow.webContents;
    if (input.type !== "keyDown") return;
    if (input.key === "F5" || (input.control && input.key.toLowerCase() === "r")) {
      event.preventDefault(); wc.reload();
    } else if (input.key === "F11") {
      event.preventDefault();
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
    } else if (input.control && (input.key === "+" || input.key === "=")) {
      event.preventDefault(); wc.setZoomLevel(Math.min(3, wc.getZoomLevel() + 0.5));
    } else if (input.control && input.key === "-") {
      event.preventDefault(); wc.setZoomLevel(Math.max(-3, wc.getZoomLevel() - 0.5));
    } else if (input.control && input.key === "0") {
      event.preventDefault(); wc.setZoomLevel(0);
    }
  });

  // Links nicht in der App öffnen, sondern im Browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
}

/* ---------- App-Lebenszyklus ---------- */
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(createWindow);

  app.on("window-all-closed", () => app.quit());

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
}
