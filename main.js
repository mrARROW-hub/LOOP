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

         const newLeft = event.clientX - desktopRect.left - 40;
         const newTop = event.clientY - desktopRect.top - 40;

    if (dropTarget?.closest("#desktop")) {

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

    document.addEventListener("click", (event) => {
    if (!contextmenu.contains(event.target)) {
        contextmenu.style.display = "none";
    }
});
contextmenu.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) return;
    const action = button.dataset.action;

    if (action === "refresh") {
        location.reload();
    }
})
});

