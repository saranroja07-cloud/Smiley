# Ex07 Smiley Drawing using HTML5 Canvas
## Date: 19.11.2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
"""
index.html

<!DOCTYPE html>
<html>
<head>
<title>Drawing App</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<h2>Drawing Application</h2>

<div class="toolbar">
<select id="tool">
<option value="free">Free Draw</option>
<option value="line">Line</option>
<option value="circle">Circle</option>
<option value="rectangle">Rectangle</option>
<option value="erase">Eraser</option>
</select>

<input type="color" id="color" value="#000000">
<input type="range" id="width" min="1" max="20" value="3">
<button onclick="clearCanvas()">Clear Canvas</button>
</div>

<canvas id="canvas" width="800" height="450"></canvas>

<script src="script.js"></script>
</body>
</html>

style.css

body {
    font-family: Arial;
    text-align: center;
    background: #f0f0f0;
}

.toolbar {
    margin: 20px;
}

canvas {
    background: rgb(244, 244, 246);
    border: 2px solid black;
    cursor: crosshair;
}

button, select, input {
    margin: 5px;
    padding: 8px;
}

script.js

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
"""


## OUTPUT

![alt text](<Screenshot 2026-12-09 215628.png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
