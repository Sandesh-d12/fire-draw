import { CListeners } from "../types";

export default function({ canvas, context: ctx, state, childs, hydrate, clearSelection }: CListeners.RootListernerArgs) {

	canvas!.addEventListener("mousemove", (event) => {
		const pan = state.applicationState.pan;
		const zoom = state.applicationState.zoom;
		
		// World coordinates (un-transformed)
		const posX = (event.offsetX - pan.x) / zoom;
		const posY = (event.offsetY - pan.y) / zoom;

		// Check if we started dragging
		if (
			state.mouseState.lastDraggableClickTime &&
			new Date().getTime() - state.mouseState.lastDraggableClickTime as unknown as number > 50
		) {
			state.mouseState.dragging = true;
		}

		// Handle Panning (spacebar, middle click, or PAN tool active)
		const isSpacePressed = (window as any).spacePressed === true;
		const isMiddleClick = event.buttons === 4;
		const isPanTool = state.applicationState.selectedAction === "PAN";

		if (state.mouseState.dragging && (isPanTool || isMiddleClick || isSpacePressed)) {
			state.applicationState.pan.x += event.movementX;
			state.applicationState.pan.y += event.movementY;
			canvas.style.cursor = "grabbing";
			hydrate();
			return;
		}

		// Update cursor style
		if (isPanTool || isSpacePressed) {
			canvas.style.cursor = state.mouseState.dragging ? "grabbing" : "grab";
		} else if (state.applicationState.selectedAction === "MOVE") {
			if (state.applicationState.hoveredEle) {
				canvas.style.cursor = "pointer";
			} else {
				canvas.style.cursor = "default";
			}
		} else {
			canvas.style.cursor = "crosshair";
		}

		// Highlight hover target if moving and not creating/dragging
		if (state.applicationState.movingElements.length === 0) {
			state.applicationState.hoveredEle = null;
			
			// Find element under mouse
			state.applicationState.elementStates.forEach((ele, key) => {
				const isPointInPath = ctx.isPointInPath(
					ele.path,
					posX,
					posY,
				);
				if (isPointInPath && !state.applicationState.selectingElements) {
					if (state.applicationState.hoveredEle === null) {
						state.applicationState.hoveredEle = { key: key, value: ele };
					} else if (state.applicationState.hoveredEle !== null && state.applicationState.hoveredEle.value.order < ele.order) {
						state.applicationState.hoveredEle = { key: key, value: ele };
					}
				}
			});
		}

		// Create translated event proxy to send to plugins
		const translatedEvent = new Proxy(event, {
			get(target, prop) {
				if (prop === "offsetX") return posX;
				if (prop === "offsetY") return posY;
				if (prop === "clientX") return posX; // Keep clientX aligned with offset in canvas coordinate space
				if (prop === "clientY") return posY;
				const val = (target as any)[prop];
				if (typeof val === "function") {
					return val.bind(target);
				}
				return val;
			}
		});

		childs.forEach(f => {
			if (f.name.toUpperCase() === state.applicationState.selectedAction) {
				f.lifecycle.onMove?.({ context: ctx, state, event: translatedEvent, draw: f.draw, hydrate });
			}
		});
	});
}
