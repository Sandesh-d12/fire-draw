import { CListeners } from "../types";

export default function({ canvas, context, state, childs, clearSelection, hydrate }: CListeners.RootListernerArgs) {
	
	// Track Spacebar press for panning
	window.addEventListener("keydown", function(event: KeyboardEvent) {
		// Ignore shortcuts if typing in input or text editor
		if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA" || document.activeElement?.id === "text-editor") {
			return;
		}

		if (event.code === "Space") {
			(window as any).spacePressed = true;
			canvas.style.cursor = state.mouseState.dragging ? "grabbing" : "grab";
			event.preventDefault();
		}

		// Delete / Backspace keys to delete selected element
		if (event.key === "Delete" || event.key === "Backspace" || event.key === "d" || event.key === "D") {
			const selected = state.applicationState.selectedEle;
			if (selected) {
				state.applicationState.elementStates.delete(selected.key);
				state.applicationState.selectedEle = null;
				state.applicationState.pushHistory(); // Capture deletion in history
				clearSelection();
				hydrate();
			}
		}

		// Undo/Redo shortcuts
		if (event.ctrlKey && (event.key === "z" || event.key === "Z")) {
			event.preventDefault();
			state.applicationState.undo();
			hydrate();
		}
		if (event.ctrlKey && (event.key === "y" || event.key === "Y")) {
			event.preventDefault();
			state.applicationState.redo();
			hydrate();
		}

		// Tool shortcuts
		let toolBtnId = "";
		switch (event.key.toLowerCase()) {
			case "h":
				toolBtnId = "tool-pan";
				break;
			case "v":
				toolBtnId = "tool-move";
				break;
			case "r":
				toolBtnId = "tool-rect";
				break;
			case "o":
				toolBtnId = "tool-circle";
				break;
			case "a":
				toolBtnId = "tool-arrow";
				break;
			case "l":
				toolBtnId = "tool-line";
				break;
			case "p":
				toolBtnId = "tool-pencil";
				break;
			case "t":
				toolBtnId = "tool-text";
				break;
			case "e":
				toolBtnId = "tool-eraser";
				break;
		}

		if (toolBtnId) {
			const btn = document.getElementById(toolBtnId);
			if (btn) btn.click(); // Trigger click to update state & active styles
		}

		childs.forEach(f => {
			f.lifecycle.onKeyDown?.({ state, event });
		});
	});

	window.addEventListener("keyup", function(event: KeyboardEvent) {
		if (event.code === "Space") {
			(window as any).spacePressed = false;
			if (state.applicationState.selectedAction === "MOVE") {
				canvas.style.cursor = "default";
			} else if (state.applicationState.selectedAction === "PAN") {
				canvas.style.cursor = "grab";
			} else {
				canvas.style.cursor = "crosshair";
			}
		}
	});
}
