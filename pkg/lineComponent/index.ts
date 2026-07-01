import { BasePlugin } from "../lifecycle/types";
import drawFunc from './draw';

export default function(): BasePlugin {
	return {
		type: "component",
		name: "line",
		draw: drawFunc,
		lifecycle: {
			onClick: ({ state, event }) => {
				console.log("APP: Mouseclick", event.offsetX);
			},
			onMouseUp: ({ context, state, draw }) => {
				const startPoint = state.mouseState.lastNearClickedPoint;
				if (!state.applicationState.transientState) {
					const existingKey = state.applicationState?.editingElement?.key;
					const midPoints = [...existingKey?.midPoints ?? [], existingKey?.endPoint ?? []];
					requestAnimationFrame(() => draw?.(
						{
							context: context,
							state: state,
							startPoint: existingKey?.startPoint ?? startPoint,
							endPoint: state.mouseState.lastEndingPoint,
							midPoints: midPoints as any,
							fill: state.applicationState.currentFillColor,
							stroke: state.applicationState.currentStrokeColor,
							inbetween: false,
							updateKey: state.applicationState?.editingElement?.key ?? undefined
						}));
				}
				state.applicationState.transientState = false;
			},
			onMouseDown: ({ state, event }) => {
				console.log("APP: MouseDOWN Line");
			},
			onKeyDown: ({ event, state }) => {
				if (event.key === "l" || event.key === "L") {
					state.applicationState.selectedAction = "LINE";
				}
			},
			onMove: ({ context, state, event, draw, hydrate }) => {
				if (!state.applicationState.transientState) {
					let ev = event as MouseEvent;
					const endingPoint = { x: ev.offsetX, y: ev.offsetY };
					state.mouseState.lastDraggableEndingPoint = endingPoint;
					hydrate();
					requestAnimationFrame(() => draw?.({
						context: context,
						state: state,
						startPoint: state.mouseState.lastNearClickedPoint,
						midPoints: [],
						endPoint: endingPoint,
						fill: state.applicationState.currentFillColor,
						stroke: state.applicationState.currentStrokeColor,
						inbetween: true,
					}));
				}
			},
		}
	}
}
