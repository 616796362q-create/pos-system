const { app, BrowserWindow, protocol } = require('electron');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

let backendProcess = null;

// Register the 'app' protocol for static files
protocol.registerSchemesAsPrivileged([
    { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, allowServiceWorkers: true, corsEnabled: true } }
]);

function createWindow() {
    const win = new BrowserWindow({
        width: 1280,
        height: 800,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
        },
        autoHideMenuBar: true,
        title: "Supermarket POS System",
        backgroundColor: '#f8fafc',
        icon: path.join(__dirname, 'frontend/src/app/favicon.ico')
    });

    const isDev = !app.isPackaged;

    if (isDev) {
        // In development, load from dev server
        const startUrl = 'http://127.0.0.1:3000/dashboard';
        const loadWithRetry = () => {
            win.loadURL(startUrl).catch(() => {
                console.log('Dev server not ready, retrying in 1s...');
                setTimeout(loadWithRetry, 1000);
            });
        };
        loadWithRetry();
    } else {
        // In production, load via custom protocol
        win.loadURL('app://dashboard/');
    }

    win.on('ready-to-show', () => {
        win.show();
        win.focus();
    });
}

app.whenReady().then(() => {
    // 1. Setup custom protocol to serve Next.js static files in production
    if (app.isPackaged) {
        protocol.handle('app', async (request) => {
            const url = new URL(request.url);
            let requestedPath = url.pathname;

            if (requestedPath.startsWith('/')) {
                requestedPath = requestedPath.substring(1);
            }

            // Handle Next.js static assets
            if (requestedPath.includes('_next/') || requestedPath.includes('static/') || requestedPath.includes('favicon.ico')) {
                const assetMatch = requestedPath.match(/(_next\/|static\/|favicon\.ico).*/);
                if (assetMatch) {
                    requestedPath = assetMatch[0];
                }
            }

            const outDir = path.join(__dirname, 'frontend', 'out');
            let filePath = path.join(outDir, requestedPath);

            if (fs.existsSync(filePath)) {
                if (fs.statSync(filePath).isDirectory()) {
                    filePath = path.join(filePath, 'index.html');
                }
            } else {
                if (fs.existsSync(filePath + '.html')) {
                    filePath += '.html';
                } else {
                    filePath = path.join(outDir, 'dashboard', 'index.html');
                }
            }

            return {
                status: 200,
                path: filePath
            };
        });
    }

    // 2. Start backend sidecar (ONLY in production)
    if (app.isPackaged) {
        let backendPath = path.join(process.resourcesPath, 'app', 'backend', 'server.js');
        const nodeBin = process.execPath;

        backendProcess = spawn(nodeBin, [backendPath], {
            stdio: 'inherit',
            env: { ...process.env, NODE_ENV: 'production', ELECTRON_RUN_AS_NODE: '1' }
        });

        backendProcess.on('error', (err) => {
            console.error('Failed to start backend:', err);
        });
    }

    createWindow();
});

app.on('quit', () => {
    if (backendProcess) {
        backendProcess.kill();
    }
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});
