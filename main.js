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

const dockIcons = document.querySelectorAll(".app-icon");
let activeIcon = null;
let dragPreview = null;

dockIcons.forEach(icon => {
    icon.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    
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
});

document.addEventListener('pointermove', (event) => {
    if (!dragPreview) return;
    dragPreview.style.left = event.clientX + "px";
    dragPreview.style.top = event.clientY + "px";
});

document.addEventListener('pointerup', (event) => {
    if (!dragPreview) return;
    const dropTarget = document.elementFromPoint(
        event.clientX, event.clientY
    );
    if (dropTarget?.closest("#desktop")) {
         const shortcut = document.createElement("div");
         shortcut.className = "desktop-icon";
         shortcut.dataset.app = activeIcon.dataset.app
         const image = activeIcon.querySelector("img").cloneNode();
         const label = document.createElement("span");

         label.textContent = activeIcon.title;
         shortcut.appendChild(image);
         shortcut.appendChild(label);

         const desktop = document.getElementById("desktop");
         const desktopRect = desktop.getBoundingClientRect();

         shortcut.style.left =
    (event.clientX - desktopRect.left - 40) + "px";

shortcut.style.top =
    (event.clientY - desktopRect.top - 40) + "px";
    desktop.appendChild(shortcut); 
    }
    dragPreview.remove();
    dragPreview = null;
    activeIcon = null;
});