import { CListeners, Point } from "../types";

export default function({ canvas, context: ctx, state, childs, hydrate }: CListeners.RootListernerArgs) {

	canvas!.addEventListener("mousemove", (event) => {
		const pan = state.applicationState.pan;
		const zoom = state.applicationState.zoom;
		
		// World coordinates (un-transformed)
		const posX = (event.offsetX - pan.x) / zoom;
		const posY = (event.offsetY - pan.y) / zoom;

		// Handle panning (skip drawing drag)
		const isSpacePressed = (window as any).spacePressed === true;
		const isMiddleClick = event.buttons === 4;
		const isPanTool = state.applicationState.selectedAction === "PAN";
		if (isPanTool || isMiddleClick || isSpacePressed) {
			return;
		}

		if (state.mouseState.dragging) {
			if (state.applicationState.movingElements.length === 0) {
				if (state.applicationState.hoveredEle && !state.applicationState.selectingElements) {
					// Start moving the hovered element
					state.applicationState.movingElements = [state.applicationState.hoveredEle];
					state.applicationState.lastDraggingObject = {
						start: { 
							x: posX - state.applicationState.hoveredEle.value.startPoint.x, 
							y: posY - state.applicationState.hoveredEle.value.startPoint.y 
						},
						end: { 
							x: state.applicationState.hoveredEle.value.endPoint.x - posX, 
							y: state.applicationState.hoveredEle.value.endPoint.y - posY 
						}
					};
				}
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

			// Trigger plugins drag actions
			childs.forEach(f => {
				if (f.name.toUpperCase() === state.applicationState.selectedAction && state.mouseState.dragging) {
					f.lifecycle.onMouseDrag?.({ context: ctx, state, event: translatedEvent, draw: f.draw, hydrate });
				}
			});

			// Standard element moving logic
			if (state.applicationState.selectedAction === "MOVE" && state.applicationState.hoveredEle && !state.applicationState.selectingElements) {
				let h_key = state.applicationState.hoveredEle.key;
				let h_value = state.applicationState.hoveredEle.value;

				const newStartingPoint: Point = { 
					x: posX - state.applicationState.lastDraggingObject.start.x, 
					y: posY - state.applicationState.lastDraggingObject.start.y 
				};
				const newEndingPoint: Point = { 
					x: posX + state.applicationState.lastDraggingObject.end.x, 
					y: posY + state.applicationState.lastDraggingObject.end.y 
				};

				let newPath;
				let tempFallback = new Path2D();
				tempFallback.rect(newStartingPoint.x, newStartingPoint.y, h_value.width, h_value.height);

				childs.forEach(f => {
					if (f.name === h_key.split('-')[0].trim()) {
						const newLogic = f.pathCreationLogic?.({ start: newStartingPoint, end: newEndingPoint });
						newPath = newLogic?.path ?? tempFallback;
					}
				});
				newPath = newPath ?? tempFallback;

				let existingElement = { ...state.applicationState.elementStates.get(h_key) };
				existingElement.path = newPath;
				existingElement.startPoint = newStartingPoint;
				existingElement.endPoint = newEndingPoint;

				state.applicationState.elementStates.set(h_key, existingElement);
				state.applicationState.hoveredEle = { key: h_key, value: existingElement };
				state.applicationState.selectedEle = { key: h_key, value: existingElement };

				hydrate();
				state.mouseState.lastDraggableEndingPoint = { x: posX, y: posY };
			}

			// Selecting multiple elements bounding box drag preview
			if (state.applicationState.selectedAction === "MOVE" && (!state.applicationState.selectedEle || !state.applicationState.hoveredEle) && state.applicationState.movingElements.length === 0) {
				const endingPoint = { x: posX, y: posY };
				
				// Draw temporary rectangle to show selection area
				childs.forEach(f => {
					if (f.name.toUpperCase() === "RECT") { // Draw standard rect as selection box
						f.draw?.({ 
							context: ctx, 
							state, 
							startPoint: state.mouseState.lastStartingPoint, 
							endPoint: endingPoint, 
							fill: "rgba(26, 115, 232, 0.1)", 
							stroke: "#1a73e8",
							inbetween: true 
						});
					}
				});
				
				state.applicationState.selectingElements = true;
				hydrate();
				state.mouseState.lastDraggableEndingPoint = endingPoint;
			}
		}
	});
}
