import { CListeners } from "../types";

export default function({ canvas, context, state, childs, clearSelection, hydrate }: CListeners.RootListernerArgs) {
	// Excalidraw standard wheel zoom & pan
	canvas.addEventListener("wheel", function(event: WheelEvent) {
		event.preventDefault(); // Prevent browser standard scroll / zoom
		
		const oldZoom = state.applicationState.zoom;
		
		if (event.ctrlKey) {
			// Zoom in / out
			const zoomFactor = 1.1;
			let newZoom = oldZoom;
			
			if (event.deltaY < 0) {
				newZoom = Math.min(oldZoom * zoomFactor, 20.0); // max 2000%
			} else {
				newZoom = Math.max(oldZoom / zoomFactor, 0.1);  // min 10%
			}

			// Zoom towards mouse cursor position
			const mouseX = event.offsetX;
			const mouseY = event.offsetY;
			
			const worldX = (mouseX - state.applicationState.pan.x) / oldZoom;
			const worldY = (mouseY - state.applicationState.pan.y) / oldZoom;
			
			state.applicationState.zoom = newZoom;
			state.applicationState.pan.x = mouseX - worldX * newZoom;
			state.applicationState.pan.y = mouseY - worldY * newZoom;

			const zoomIndicator = document.getElementById("zoom-value");
			if (zoomIndicator) {
				zoomIndicator.textContent = `${Math.round(newZoom * 100)}%`;
			}

			hydrate();
		} else {
			// Pan canvas on scroll
			state.applicationState.pan.x -= event.deltaX;
			state.applicationState.pan.y -= event.deltaY;
			hydrate();
		}
	}, { passive: false });
}
