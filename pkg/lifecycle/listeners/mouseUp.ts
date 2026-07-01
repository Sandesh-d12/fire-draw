import { CListeners } from "../types";

export default function({ canvas, context: ctx, state: s, childs, hydrate }: CListeners.RootListernerArgs) {
	canvas.addEventListener("mouseup", function(event: MouseEvent) {
		const pan = s.applicationState.pan;
		const zoom = s.applicationState.zoom;
		
		// World coordinates (un-transformed)
		const posX = (event.offsetX - pan.x) / zoom;
		const posY = (event.offsetY - pan.y) / zoom;

		const wasDragging = s.mouseState.dragging;
		s.mouseState.dragging = false;
		s.mouseState.lastDraggableClickTime = null;
		s.mouseState.lastEndingPoint = { x: posX, y: posY };

		// Handle panning cursor reset
		const isSpacePressed = (window as any).spacePressed === true;
		const isPanTool = s.applicationState.selectedAction === "PAN";
		if (isPanTool || isSpacePressed) {
			canvas.style.cursor = "grab";
		}

		// Create translated event proxy to send to plugins
		const translatedEvent = new Proxy(event, {
			get(target, prop) {
				if (prop === "offsetX") return posX;
				if (prop === "offsetY") return posY;
				if (prop === "clientX") return posX;
				if (prop === "clientY") return posY;
				const val = (target as any)[prop];
				if (typeof val === "function") {
					return val.bind(target);
				}
				return val;
			}
		});

		// Trigger active component's onMouseUp
		childs.forEach(f => {
			if (s.applicationState.selectedAction === f.name.toUpperCase()) {
				f.lifecycle.onMouseUp?.({ context: ctx, state: s, event: translatedEvent, draw: f.draw, hydrate });
			}
		});

		// Save state snapshot for Undo/Redo if we moved or drew something
		const isDrawingTool = ["RECT", "CIRCLE", "LINE", "ARROW", "PENCIL"].includes(s.applicationState.selectedAction);
		if ((isDrawingTool && wasDragging) || (s.applicationState.selectedAction === "MOVE" && wasDragging && s.applicationState.movingElements.length > 0)) {
			s.applicationState.pushHistory();
		}

		s.applicationState.lastDraggingObject = undefined;
		s.applicationState.movingElements = [];
		s.applicationState.selectingElements = false;

		// Clear transient previews
		hydrate();
	});
}
