console.log("Firedraw Initializing...");
import CoreContext from "../pkg/core/context";
import GlobalState from "../pkg/state";
import LifeCycle from "../pkg/lifecycle";

// Import Plugins
import RectangleActionPlugin from "../pkg/rectangleComponent";
import CircleActionPlugin from "../pkg/circleComponent";
import LineActionPlugin from "../pkg/lineComponent";
import ArrowActionPlugin from "../pkg/arrowComponent";
import PencilActionPlugin from "../pkg/pencilComponent";
import TextActionPlugin from "../pkg/textComponent";
import EraserActionPlugin from "../pkg/eraserComponent";

// Initialize Engine
const globalStateInstance = GlobalState.stateInstance;
const lifecycleInstance = new LifeCycle();
const CoreEngine = new CoreContext(document, globalStateInstance, lifecycleInstance);

const { canvas, context: ctx, state } = CoreEngine.getResources();
const { applicationState } = state;

// Register Plugins
CoreEngine.registerPlugin(RectangleActionPlugin());
CoreEngine.registerPlugin(CircleActionPlugin());
CoreEngine.registerPlugin(LineActionPlugin());
CoreEngine.registerPlugin(ArrowActionPlugin());
CoreEngine.registerPlugin(PencilActionPlugin());
CoreEngine.registerPlugin(TextActionPlugin());
CoreEngine.registerPlugin(EraserActionPlugin());

// Start CoreEngine
CoreEngine.start();

// Push initial history state
applicationState.pushHistory();

// -------------------------------------------------------------
// UI Interactivity Setup
// -------------------------------------------------------------

// 1. Tool Selection Event Handlers
const tools = [
  { id: "tool-pan", action: "PAN" },
  { id: "tool-move", action: "MOVE" },
  { id: "tool-rect", action: "RECT" },
  { id: "tool-circle", action: "CIRCLE" },
  { id: "tool-arrow", action: "ARROW" },
  { id: "tool-line", action: "LINE" },
  { id: "tool-pencil", action: "PENCIL" },
  { id: "tool-text", action: "TEXT" },
  { id: "tool-eraser", action: "ERASER" }
];

tools.forEach(tool => {
  const btn = document.getElementById(tool.id);
  if (btn) {
    btn.addEventListener("click", () => {
      // Toggle active states on UI
      tools.forEach(t => document.getElementById(t.id)?.classList.remove("active"));
      btn.classList.add("active");

      // Update state
      applicationState.selectedAction = tool.action;

      // Handle custom styling layout fields (fonts settings shown only for Text tool)
      const fontOnlyFields = document.querySelectorAll(".font-only") as NodeListOf<HTMLElement>;
      fontOnlyFields.forEach(field => {
        field.style.display = tool.action === "TEXT" ? "flex" : "none";
      });

      // Clear selection unless in MOVE mode
      if (tool.action !== "MOVE") {
        applicationState.selectedEle = null;
      }
      
      // Update cursor
      if (tool.action === "PAN") {
        canvas.style.cursor = "grab";
      } else if (tool.action === "MOVE") {
        canvas.style.cursor = "default";
      } else {
        canvas.style.cursor = "crosshair";
      }

      CoreEngine.rehydrate();
    });
  }
});

// Helper: Apply modification to selected element or current preference
function updateStylePreference(
  stateKey: "currentStrokeColor" | "currentFillColor" | "currentStrokeWidth" | "currentStrokeStyle" | "currentFontFamily" | "currentFontSize",
  elementKey: "stroke" | "fill" | "strokeWidth" | "strokeStyle" | "fontFamily",
  value: any
) {
  // Update state preference
  (applicationState as any)[stateKey] = value;

  // If there's an active selected element, update its style
  const selected = applicationState.selectedEle;
  if (selected && applicationState.selectedAction === "MOVE") {
    selected.value[elementKey] = value;

    // Recreate path if properties change (for text rendering width recalculations)
    if (selected.value.type === "text") {
      const tempPath = applicationState.createPathForShape(
        "text",
        selected.value.startPoint,
        selected.value.endPoint,
        [],
        []
      );
      selected.value.path = tempPath;
    }

    applicationState.pushHistory(); // Save styles edit in undo history
    CoreEngine.rehydrate();
  }
}

// 2. Stroke Color Selection
const strokePaletteOptions = document.querySelectorAll("#stroke-palette .color-option");
strokePaletteOptions.forEach(opt => {
  opt.addEventListener("click", () => {
    strokePaletteOptions.forEach(o => o.classList.remove("active"));
    opt.classList.add("active");
    const color = opt.getAttribute("data-color") || "#1e1e1e";
    (document.getElementById("stroke-custom") as HTMLInputElement).value = color === "transparent" ? "#ffffff" : color;
    updateStylePreference("currentStrokeColor", "stroke", color);
  });
});

const strokeCustomColor = document.getElementById("stroke-custom") as HTMLInputElement;
if (strokeCustomColor) {
  strokeCustomColor.addEventListener("input", (e) => {
    strokePaletteOptions.forEach(o => o.classList.remove("active"));
    const color = (e.target as HTMLInputElement).value;
    updateStylePreference("currentStrokeColor", "stroke", color);
  });
}

// 3. Background Fill Color Selection
const fillPaletteOptions = document.querySelectorAll("#fill-palette .color-option");
fillPaletteOptions.forEach(opt => {
  opt.addEventListener("click", () => {
    fillPaletteOptions.forEach(o => o.classList.remove("active"));
    opt.classList.add("active");
    const color = opt.getAttribute("data-color") || "transparent";
    (document.getElementById("fill-custom") as HTMLInputElement).value = color === "transparent" ? "#ffffff" : color;
    updateStylePreference("currentFillColor", "fill", color);
  });
});

const fillCustomColor = document.getElementById("fill-custom") as HTMLInputElement;
if (fillCustomColor) {
  fillCustomColor.addEventListener("input", (e) => {
    fillPaletteOptions.forEach(o => o.classList.remove("active"));
    const color = (e.target as HTMLInputElement).value;
    updateStylePreference("currentFillColor", "fill", color);
  });
}

// 4. Stroke Width Options
const strokeWidthBtns = document.querySelectorAll("#stroke-width-group .option-btn");
strokeWidthBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    strokeWidthBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const val = parseInt(btn.getAttribute("data-value") || "2", 10);
    updateStylePreference("currentStrokeWidth", "strokeWidth", val);
  });
});

// 5. Stroke Style Options
const strokeStyleBtns = document.querySelectorAll("#stroke-style-group .option-btn");
strokeStyleBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    strokeStyleBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const val = btn.getAttribute("data-value") || "solid";
    updateStylePreference("currentStrokeStyle", "strokeStyle", val as any);
  });
});

// 6. Font Family Options
const fontFamilyBtns = document.querySelectorAll("#font-family-group .option-btn");
fontFamilyBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    fontFamilyBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const val = btn.getAttribute("data-value") || "sans-serif";
    updateStylePreference("currentFontFamily", "fontFamily", val);
  });
});

// 7. Font Size Options
const fontSizeBtns = document.querySelectorAll("#font-size-group .option-btn");
fontSizeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    fontSizeBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const val = parseInt(btn.getAttribute("data-value") || "24", 10);
    // Approximate stroke width scaling for text size mappings:
    // S=16px (strokeWidth=1), M=24px (strokeWidth=2), L=36px (strokeWidth=4), XL=48px (strokeWidth=6)
    let mockStrokeWidth = 2;
    if (val === 16) mockStrokeWidth = 1;
    if (val === 24) mockStrokeWidth = 2;
    if (val === 36) mockStrokeWidth = 4;
    if (val === 48) mockStrokeWidth = 6;
    updateStylePreference("currentStrokeWidth", "strokeWidth", mockStrokeWidth);
  });
});

// 8. Zoom Controllers
const zoomIndicator = document.getElementById("zoom-value")!;
const zoomInBtn = document.getElementById("zoom-in")!;
const zoomOutBtn = document.getElementById("zoom-out")!;
const zoomResetBtn = document.getElementById("zoom-reset")!;

function updateZoom(newZoom: number) {
  applicationState.zoom = Math.max(0.1, Math.min(newZoom, 20.0));
  zoomIndicator.textContent = `${Math.round(applicationState.zoom * 100)}%`;
  CoreEngine.rehydrate();
}

zoomInBtn.addEventListener("click", () => {
  updateZoom(applicationState.zoom * 1.1);
});
zoomOutBtn.addEventListener("click", () => {
  updateZoom(applicationState.zoom / 1.1);
});
zoomResetBtn.addEventListener("click", () => {
  applicationState.pan = { x: 0, y: 0 };
  updateZoom(1.0);
});

// 9. History Buttons (Undo / Redo)
const undoBtn = document.getElementById("action-undo")!;
const redoBtn = document.getElementById("action-redo")!;

undoBtn.addEventListener("click", () => {
  applicationState.undo();
  CoreEngine.rehydrate();
});

redoBtn.addEventListener("click", () => {
  applicationState.redo();
  CoreEngine.rehydrate();
});

// 10. File Operations & Clean Canvas
const clearBtn = document.getElementById("action-clear")!;
const exportPngBtn = document.getElementById("action-export-png")!;
const exportJsonBtn = document.getElementById("action-export-json")!;
const importJsonBtn = document.getElementById("action-import-json")!;
const fileInputEl = document.getElementById("import-file") as HTMLInputElement;

clearBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to clear the canvas?")) {
    applicationState.elementStates.clear();
    applicationState.selectedEle = null;
    applicationState.hoveredEle = null;
    applicationState.pushHistory();
    CoreEngine.rehydrate();
  }
});

// Export PNG
exportPngBtn.addEventListener("click", () => {
  const exportCanvas = document.createElement("canvas");
  exportCanvas.width = canvas.width;
  exportCanvas.height = canvas.height;
  const exportCtx = exportCanvas.getContext("2d")!;
  
  // Fill background
  exportCtx.fillStyle = "#ffffff";
  exportCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
  
  // Render shapes (apply current offset zoom/pan matrix)
  exportCtx.save();
  const pan = applicationState.pan;
  const zoom = applicationState.zoom;
  exportCtx.translate(pan.x, pan.y);
  exportCtx.scale(zoom, zoom);
  
  applicationState.elementStates.forEach((val: any) => {
    exportCtx.save();
    exportCtx.lineWidth = val.strokeWidth || 2;
    exportCtx.strokeStyle = val.stroke || "#1e1e1e";
    exportCtx.fillStyle = val.fill || "transparent";

    if (val.strokeStyle === "dashed") {
      exportCtx.setLineDash([8, 6]);
    } else if (val.strokeStyle === "dotted") {
      exportCtx.setLineDash([2, 4]);
    } else {
      exportCtx.setLineDash([]);
    }

    if (val.type === "text") {
      const fontSize = val.strokeWidth * 6 + 12;
      const fontFamily = val.fontFamily || "sans-serif";
      exportCtx.font = `${fontSize}px ${fontFamily}`;
      exportCtx.fillStyle = val.stroke;
      exportCtx.fillText(val.text || "", val.startPoint.x, val.startPoint.y + fontSize);
    } else {
      if (val.fill && val.fill !== "transparent") {
        exportCtx.fill(val.path);
      }
      if (val.stroke) {
        exportCtx.stroke(val.path);
      }
    }
    exportCtx.restore();
  });
  
  exportCtx.restore();
  
  const link = document.createElement("a");
  link.download = "firedraw-export.png";
  link.href = exportCanvas.toDataURL("image/png");
  link.click();
});

// Export JSON
exportJsonBtn.addEventListener("click", () => {
  const entries = Array.from(applicationState.elementStates.entries()).map(([k, v]) => {
    const cleanVal = { ...v };
    delete (cleanVal as any).path; // Path2D cannot be serialized
    return [k, cleanVal];
  });
  
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(entries));
  const link = document.createElement("a");
  link.download = "firedraw-canvas.json";
  link.href = dataStr;
  link.click();
});

// Import JSON
importJsonBtn.addEventListener("click", () => {
  fileInputEl.click();
});

fileInputEl.addEventListener("change", (e) => {
  const file = fileInputEl.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target?.result as string;
        const parsed = JSON.parse(text) as [string, any][];
        
        applicationState.elementStates.clear();
        parsed.forEach(([key, val]) => {
          const path = applicationState.createPathForShape(val.type, val.startPoint, val.endPoint, val.midPoints, val.points);
          applicationState.elementStates.set(key, { ...val, path });
        });
        
        applicationState.selectedEle = null;
        applicationState.hoveredEle = null;
        applicationState.pushHistory(); // Capture import state in history
        CoreEngine.rehydrate();
        
        // Reset file input
        fileInputEl.value = "";
      } catch (err) {
        alert("Failed to parse board file. Make sure it is a valid Firedraw JSON.");
      }
    };
    reader.readAsText(file);
  }
});
