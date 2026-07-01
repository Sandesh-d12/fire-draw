import { BasePlugin } from "../lifecycle/types";
import drawFunc from './draw';

export default function(): BasePlugin {
	return {
		type: "component",
		name: "arrow",
		draw: drawFunc,
		lifecycle: {
			onClick: ({ state, event }) => {
				console.log("Clcked from arrow", event.offsetX);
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
				console.log("Mouse Down from arrow");
			},
			onKeyDown: ({ event, state }) => {
				if (event.key === "a" || event.key === "A") {
					state.applicationState.selectedAction = "ARROW";
				}
			},
			onMouseDrag: ({ context, state, event, draw, hydrate }) => {
				let ev = event as MouseEvent;
				const endingPoint = { x: ev.offsetX, y: ev.offsetY };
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
