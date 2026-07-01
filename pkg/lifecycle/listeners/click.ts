import { CListeners } from "../types";

export default function({ canvas, context: ctx, state, childs, hydrate, clearSelection }: CListeners.RootListernerArgs) {
	canvas!.addEventListener("click", (ev: MouseEvent) => {
		const pan = state.applicationState.pan;
		const zoom = state.applicationState.zoom;
		
		// World coordinates (un-transformed)
		const posX = (ev.offsetX - pan.x) / zoom;
		const posY = (ev.offsetY - pan.y) / zoom;

		state.mouseState.lastNearClickedPoint = { x: posX, y: posY };

		let clickedInside = false;
		
		// Search from top layer to bottom
		for (let i = state.applicationState.elementStates.size - 1; i >= 0; i--) {
			const [key, value] = [...state.applicationState.elementStates.entries()][i];
			
			// Test hit in world space coordinates
			const isPointInPath = ctx.isPointInPath(
				value.path,
				posX,
				posY,
			);

			if (isPointInPath && state.applicationState.selectedAction === "MOVE" && !state.mouseState.dragging) {
				state.applicationState.selectedEle = { key: key, value: value };
				clickedInside = true;
				break;
			}
		}

		// Trigger active component click action
		const translatedEvent = new Proxy(ev, {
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

		childs.forEach(f => {
			if (f.name.toUpperCase() === state.applicationState.selectedAction) {
				f.lifecycle.onClick?.({ state, event: translatedEvent });
			}
		});

		if (!clickedInside && state.applicationState.selectedAction === "MOVE") {
			clearSelection();
			state.applicationState.selectedEle = null;
			hydrate();
		}
	});
}
