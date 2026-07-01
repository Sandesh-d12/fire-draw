import { CListeners } from "../types";

export default function({ canvas, context, state, childs, hydrate }: CListeners.RootListernerArgs) {
	canvas.addEventListener("mousedown", function(event: MouseEvent) {
		const pan = state.applicationState.pan;
		const zoom = state.applicationState.zoom;
		const posX = (event.offsetX - pan.x) / zoom;
		const posY = (event.offsetY - pan.y) / zoom;

		state.mouseState.lastStartingPoint = { x: posX, y: posY };
		state.mouseState.lastDraggableEndingPoint = { x: posX, y: posY };
		state.mouseState.lastDraggableClickTime = new Date().getTime();

		childs.forEach(f => {
			if (f.name.toUpperCase() === state.applicationState.selectedAction) {
				f.lifecycle.onMouseDown?.({ context, state, event, hydrate });
			}
		});
	});
}
