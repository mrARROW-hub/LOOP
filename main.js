let isDragging = false;
const NotesIcon = document.getElementById("notes-icon")
NotesIcon.addEventListener("click", function() {
    NotesIcon.classList.toggle("selected");
});
NotesIcon.addEventListener("mousedown", function() {
    console.log("mouse clicked!!");
    isDragging = true;
});
document.addEventListener("mousemove", function() {
    console.log("Mouse is moving over Notes!");
});
NotesIcon.addEventListener("mouseup", function() {
    console.log("Mouse released!");
    isDragging = false;
});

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