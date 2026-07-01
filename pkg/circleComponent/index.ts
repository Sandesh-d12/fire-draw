import { BasePlugin } from "../lifecycle/types";
import drawFunc, { pathCreation } from './draw';


export default function(): BasePlugin {
	return {
		type: "component",
		name: "circle",
		draw: drawFunc,
		pathCreationLogic: pathCreation,
		lifecycle: {
			onClick: ({ state, event }) => {
				console.log("Clcked from rectangle", event.offsetX);
			},
			onMouseUp: ({ context, state, draw }) => {
				console.log("Drawing final")
				requestAnimationFrame(() => draw?.(
					{
						context: context,
						state: state,
						startPoint: state.mouseState.lastStartingPoint,
						endPoint: state.mouseState.lastEndingPoint,
						inbetween: false
					}));
			},
			onMouseDown: ({ event }) => {
				console.log("Mouse Down from rect", event.offsetX);
			},
			onKeyDown: ({ event, state }) => {
				if (event.key === "o") {
					state.applicationState.selectedAction = "CIRCLE";
				}
			},
			onMouseDrag: ({ context, state, event, draw, hydrate }) => {
				// console.log("Moving", event.offsetX);
				let ev = event as MouseEvent;
				const endingPoint = { x: ev.offsetX, y: ev.offsetY };
				const tempWidth = state.mouseState.lastDraggableEndingPoint.x - state.mouseState.lastStartingPoint.x;
				const tempHeight = state.mouseState.lastDraggableEndingPoint.y - state.mouseState.lastStartingPoint.y;
				//context.clearRect(
				//	state.mouseState.lastStartingPoint.x,
				//	state.mouseState.lastStartingPoint.y,
				//	tempWidth,
				//	tempHeight,
				//);
				hydrate();
				requestAnimationFrame(() => draw?.({
					context: context,
					state: state,
					startPoint: state.mouseState.lastStartingPoint,
					endPoint: endingPoint,
					fill: state.applicationState.currentFillColor,
					stroke: state.applicationState.currentStrokeColor,
					inbetween: true,
				}));
				state.mouseState.lastDraggableEndingPoint = endingPoint;
			},
		}
	}
}

