import { BasePlugin } from "../lifecycle/types";
import drawFunc from './draw';


export default function(): BasePlugin {
	return {
		type: "component",
		name: "rect",
		draw: drawFunc,
		lifecycle: {
			onClick: ({ state, event }) => {
				console.log("Clcked from rectangle", event.offsetX);
			},
			onMouseUp: ({ context, state, draw }) => {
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
				if (event.key === "r") {
					state.applicationState.selectedAction = "RECT";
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
				// hydrate();
				state.mouseState.lastDraggableEndingPoint = endingPoint;
			},
		}
	}
}

