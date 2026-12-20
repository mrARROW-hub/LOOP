const timeElement = document.getElementById("time");
const dateElement = document.getElementById("date");
function updateClock() {
    const now = new Date();
    timeElement.textContent = now.toLocaleTimeString();
    dateElement.textContent = now.toLocaleDateString();
}
updateClock();
setInterval(updateClock, 1000);

const batteryLevel = document.getElementById("battery-level");

async function updateBattery() {
    
    if(!navigator.getBattery) {
        batteryLevel.textContent = "N/A";
        return;
    }
try {
    const battery = await navigator.getBattery();
    function showBatteryLevel() {
        batteryLevel.textContent = 
        Math.round(battery.level * 100) + "%";
    }
    showBatteryLevel();
    battery.addEventListener("levelchange", showBatteryLevel);
}    
catch (error) {
    batteryLevel.textContent = "N/A";
}
}

updateBattery();

const navigationBar = document.getElementById("navigation-bar");
let activeIcon = null;
let dragPreview = null;

document.getElementById("desktop").addEventListener('pointerdown', (event) => {
    const icon = event.target.closest(".app-icon, .desktop-icon");
    if (!icon) return;
    
    activeIcon = icon;
        dragPreview = icon.cloneNode(true);

        dragPreview.style.position = "fixed";
        dragPreview.style.left = event.clientX + "px";
        dragPreview.style.top = event.clientY + "px";
        dragPreview.style.transform = "translate(-50%, -50%)";
        dragPreview.style.pointerEvents = "none";
        dragPreview.style.zIndex = "10000";
        dragPreview.style.opacity = "0.85";
        dragPreview.style.width = "44px";
        dragPreview.style.height = "32px";
        dragPreview.style.padding = "6px";
        const previewImage = dragPreview.querySelector("img");

        if (previewImage) {
            previewImage.style.width = "32px";
            previewImage.style.height = "32px";
            previewImage.style.objectFit = "contain";
        }

        document.body.appendChild(dragPreview);
    });

document.addEventListener('pointermove', (event) => {
    if (!dragPreview) return;
    dragPreview.style.left = event.clientX + "px";
    dragPreview.style.top = event.clientY + "px";
});

document.addEventListener('pointerup', (event) => {
    if (!dragPreview) return;

    const desktop = document.getElementById("desktop");
    const appId = activeIcon.dataset.app;

    const dropTarget = document.elementFromPoint(event.clientX, event.clientY);

    const desktopRect = desktop.getBoundingClientRect();

    const gridWidth = 100;
    const gridHeight = 110;
    const topSpace = 45;

    const rawLeft = event.clientX - desktopRect.left - 40;
    const rawTop = event.clientY - desktopRect.top - 40;

    const newLeft = Math.max(
        10,
        Math.round((rawLeft - 10)/ gridWidth) * gridWidth + 10
    );

    const newTop = Math.max(
    topSpace,
    Math.round((rawTop - topSpace) / gridHeight) * gridHeight + topSpace
    );

    const occupied = [...desktop.querySelectorAll(".desktop-icon")].some((item) => {
        if (item === activeIcon) return false;
        const itemLeft = parseFloat(item.style.left);
        const itemTop = parseFloat(item.style.top);

        return itemLeft === newLeft && itemTop === newTop;
    });

    if (dropTarget?.closest("#desktop") && !occupied) {

        if (activeIcon.classList.contains("desktop-icon")) {

            activeIcon.style.left = newLeft + "px";
            activeIcon.style.top = newTop + "px";

        }

          else {
            const shortcut = document.createElement("div");

            shortcut.className = "desktop-icon";
            shortcut.dataset.app = appId;

            const image = activeIcon.querySelector("img").cloneNode();
            const label = document.createElement("span");
            label.textContent = activeIcon.title;

            shortcut.appendChild(image);
            shortcut.appendChild(label);

            const existingShortcut = desktop.querySelector(`.desktop-icon[data-app="${appId}"]`);
            if (existingShortcut) {
            existingShortcut.remove()
         }

         shortcut.style.left = newLeft + "px";
         shortcut.style.top = newTop + "px";

         desktop.appendChild(shortcut);
        }
    }
    dragPreview.remove();
    dragPreview = null;
    activeIcon = null;
});

const desktop = document.getElementById("desktop");
const contextmenu = document.getElementById("desktop-context-menu");
desktop.addEventListener('contextmenu', (event) => {
    event.preventDefault();

    const rect = desktop.getBoundingClientRect();

    contextmenu.style.left = (event.clientX - rect.left) + "px";
    contextmenu.style.top = (event.clientY - rect.top) + "px";
    contextmenu.style.display = "flex";
});

contextmenu.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) return;
    const action = button.dataset.action;

    if (action === "refresh") {
        location.reload();
    }

    else if (action === "new") {
    const folderName = prompt("enter folder name:");
    if (!folderName || !folderName.trim()) return;

    const folder = document.createElement("div");
    folder.className = "desktop-icon";
    folder.dataset.type = "folder";
    folder.dataset.folderName = folderName.trim();

    const icon = document.createElement("span");
    icon.textContent = "📁";
    
    const label = document.createElement("span");
    label.textContent = folderName.trim();

    folder.appendChild(icon);
    folder.appendChild(label);

    const existingItems = [...desktop.querySelectorAll(".desktop-icon")];

let folderLeft = 10;
let folderTop = 45;

while (existingItems.some((item) => {
    const itemLeft = parseFloat(item.style.left);
    const itemTop = parseFloat(item.style.top);

    return itemLeft === folderLeft && itemTop === folderTop;
})) {
    folderLeft += 100;

    if (folderLeft + 80 > desktop.clientWidth) {
        folderLeft = 10;
        folderTop += 110;
    }
}

folder.style.left = folderLeft + "px";
folder.style.top = folderTop + "px";

desktop.appendChild(folder);
    }    
});

document.addEventListener("click", (event) => {
    const contextMenu = document.getElementById("desktop-context-menu");

    if (!contextMenu.contains(event.target)) {
        contextMenu.style.display = "none";
    }
});
function createWindow(title, content) {
    const windowLayer = document.getElementById("window-layer");

    const appWindow = document.createElement("div");
    appWindow.className = "app-window";

    const titleBar = document.createElement("div");
    titleBar.className ="window-titleBar";

    const titleText = document.createElement("span");
    titleText.textContent = title;

    const closeButton = document.createElement("button");
    closeButton.textContent = "🔴";

    const windowContent = document.createElement("div");
    windowContent.className = "window-content";

    const notepad = document.createElement("div");
    notepad.className = "notepad";

    const timestamp = document.createElement("div");
    timestamp.className = "notepad-timestamp";
    timestamp.textContent = new Date().toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
});

    const headline = document.createElement("input");
    headline.className = "notepad-headline";
    headline.placeholder = "Headline!!";

    const body = document.createElement("textarea");
    body.className = "notepad-body";
    body.placeholder = "Body";

    notepad.append(timestamp, headline, body);
    windowContent.appendChild(notepad);

    closeButton.addEventListener("click", () => {
        appWindow.remove();
    });

    titleBar.append(titleText, closeButton);
    appWindow.append(titleBar, windowContent);

    windowLayer.appendChild(appWindow);
}

document.getElementById("desktop").addEventListener("dblclick", (event) => {
    const notepad = event.target.closest('[data-app="notepad"]');
    if(!notepad) return;
    createWindow();
    });
