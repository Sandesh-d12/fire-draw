
// Get context id
const canvas = document.getElementById("canvas");

//Get parent wrapper widht and height
const parent = canvas!.parentElement;
canvas.width = parent!.offsetWidth;
canvas.height = parent!.offsetHeight;

// Get canvascontext
const ctx = canvas!.getContext("2d", { alpha: 0.5 });

export { ctx, canvas, parent }
