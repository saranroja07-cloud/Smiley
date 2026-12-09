const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let drawing = false;
let startX, startY;
let snapshot;

canvas.addEventListener("mousedown", e => {
    drawing = true;
    startX = e.offsetX;
    startY = e.offsetY;
    snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
});

canvas.addEventListener("mousemove", e => {
    if (!drawing) return;

    let tool = document.getElementById("tool").value;
    let color = document.getElementById("color").value;
    let width = document.getElementById("width").value;

    if (tool === "free" || tool === "erase") {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.strokeStyle = tool === "erase" ? "white" : color;
        ctx.lineWidth = tool === "erase" ? 20 : width;
        ctx.lineCap = "round";
        ctx.stroke();

        startX = e.offsetX;
        startY = e.offsetY;
    } else {
        ctx.putImageData(snapshot, 0, 0);
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;

        if (tool === "line") {
            ctx.moveTo(startX, startY);
            ctx.lineTo(e.offsetX, e.offsetY);
        }

        if (tool === "rectangle") {
            ctx.rect(startX, startY,
                e.offsetX - startX, e.offsetY - startY);
        }

        if (tool === "circle") {
            let radius = Math.hypot(
                e.offsetX - startX,
                e.offsetY - startY
            );
            ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        }

        ctx.stroke();
    }
});

canvas.addEventListener("mouseup", () => drawing = false);
canvas.addEventListener("mouseleave", () => drawing = false);

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}