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
