import { BasePlugin } from "../lifecycle/types";

export default function(): BasePlugin {
	let deletedAnything = false;

	const eraseAt = (context: CanvasRenderingContext2D, state: any, x: number, y: number) => {
		let erased = false;
		state.applicationState.elementStates.forEach((val: any, key: string) => {
			// Test hit in world coordinates (which x and y are)
			const isHit = context.isPointInPath(val.path, x, y);
			if (isHit) {
				state.applicationState.elementStates.delete(key);
				erased = true;
				deletedAnything = true;
			}
		});
		return erased;
	};

	return {
		type: "component",
		name: "eraser",
		lifecycle: {
			onMouseDown: ({ context, state, event, hydrate }) => {
				deletedAnything = false;
				const ev = event as MouseEvent;
				const erased = eraseAt(context, state, ev.offsetX, ev.offsetY);
				if (erased) {
					hydrate();
				}
			},
			onMouseDrag: ({ context, state, event, hydrate }) => {
				const ev = event as MouseEvent;
				const erased = eraseAt(context, state, ev.offsetX, ev.offsetY);
				if (erased) {
					hydrate();
				}
			},
			onMouseUp: ({ state, hydrate }) => {
				if (deletedAnything) {
					state.applicationState.pushHistory(); // Capture deletion in history
					state.applicationState.selectedEle = null;
					hydrate();
				}
			},
			onKeyDown: ({ event, state }) => {
				if (event.key === "e" || event.key === "E") {
					state.applicationState.selectedAction = "ERASER";
				}
			}
		}
	}
}
