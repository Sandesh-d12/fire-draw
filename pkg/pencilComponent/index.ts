import { BasePlugin, Point } from "../lifecycle/types";
import drawFunc from './draw';

export default function(): BasePlugin {
	let currentPoints: Point[] = [];
	return {
		type: "component",
		name: "pencil",
		draw: drawFunc,
		lifecycle: {
			onMouseDown: ({ state, event }) => {
				let ev = event as MouseEvent;
				currentPoints = [{ x: ev.offsetX, y: ev.offsetY }];
			},
			onMouseDrag: ({ context, state, event, draw, hydrate }) => {
				let ev = event as MouseEvent;
				const currentPoint = { x: ev.offsetX, y: ev.offsetY };
				currentPoints.push(currentPoint);
				hydrate();
				requestAnimationFrame(() => (draw as any)?.({
					context: context,
					state: state,
					startPoint: state.mouseState.lastStartingPoint,
					endPoint: currentPoint,
					inbetween: true,
					points: currentPoints
				}));
			},
			onMouseUp: ({ context, state, draw }) => {
				if (currentPoints.length > 1) {
					requestAnimationFrame(() => (draw as any)?.({
						context: context,
						state: state,
						startPoint: state.mouseState.lastStartingPoint,
						endPoint: state.mouseState.lastEndingPoint,
						inbetween: false,
						points: currentPoints
					}));
				}
			},
			onKeyDown: ({ event, state }) => {
				if (event.key === "p" || event.key === "P") {
					state.applicationState.selectedAction = "PENCIL";
				}
			}
		}
	}
}
