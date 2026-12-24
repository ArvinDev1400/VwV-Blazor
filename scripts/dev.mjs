import { execFile, spawn } from "node:child_process";

const watcher = spawn("dotnet", ["watch", "--no-hot-reload", "--non-interactive", "run", ...process.argv.slice(2)], {
    env: {
        ...process.env,
        // Windows file notifications can overflow while the build updates generated assets.
        DOTNET_USE_POLLING_FILE_WATCHER: process.env.DOTNET_USE_POLLING_FILE_WATCHER
            ?? (process.platform === "win32" ? "1" : undefined)
    },
    stdio: ["ignore", "inherit", "inherit"],
    windowsHide: true
});

const terminal = process.platform === "win32" && process.stdin.isTTY ? process.stdin : null;
const ctrlC = 0x03;
let stopping = false;

function stopOnCtrlC(input) {
    if (!input.includes(ctrlC) || stopping || !watcher.pid || watcher.exitCode !== null || watcher.signalCode !== null) {
        return;
    }

    stopping = true;
    execFile("taskkill.exe", ["/pid", String(watcher.pid), "/t", "/f"], { windowsHide: true }, error => {
        if (error && watcher.exitCode === null && watcher.signalCode === null) {
            stopping = false;
            console.error(error.message);
        }
    });
}

if (terminal) {
    // Let this script handle Ctrl+C before Windows can interrupt npm.cmd.
    terminal.setRawMode(true);
    terminal.on("data", stopOnCtrlC);
}

watcher.once("error", error => console.error(error.message));

watcher.once("close", code => {
    if (terminal) {
        terminal.off("data", stopOnCtrlC);
        terminal.setRawMode(false);
        terminal.pause();
    }

    process.exitCode = stopping ? 0 : (code ?? 1);
});
