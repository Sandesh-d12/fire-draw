import { BasePlugin } from "../lifecycle/types";
import drawFunc from './draw';

export default function(): BasePlugin {
	return {
		type: "component",
		name: "text",
		draw: drawFunc,
		lifecycle: {
			onClick: ({ state, event, hydrate }) => {
				const ev = event as MouseEvent;
				
				// Don't spawn multiple text editors
				if (document.getElementById("text-editor")) return;
				
				const parent = document.getElementById("app-container");
				if (!parent) return;

				const textarea = document.createElement("textarea");
				textarea.id = "text-editor";
				
				// Set style matching current selections
				textarea.style.position = "absolute";
				textarea.style.left = `${ev.offsetX * state.applicationState.zoom + state.applicationState.pan.x}px`;
				textarea.style.top = `${ev.offsetY * state.applicationState.zoom + state.applicationState.pan.y}px`;
				
				const fontSize = state.applicationState.currentStrokeWidth * 6 + 12;
				textarea.style.fontSize = `${fontSize * state.applicationState.zoom}px`;
				textarea.style.fontFamily = state.applicationState.currentFontFamily;
				textarea.style.color = state.applicationState.currentStrokeColor;
				
				parent.appendChild(textarea);
				setTimeout(() => textarea.focus(), 50);

				let isSaved = false;
				const saveText = () => {
					if (isSaved) return;
					isSaved = true;
					const val = textarea.value.trim();
					if (val) {
						// Draw to canvas world coordinates
						drawFunc({
							context: textarea.parentElement?.querySelector("canvas")?.getContext("2d") as any,
							state: state,
							startPoint: { x: ev.offsetX, y: ev.offsetY },
							endPoint: { x: ev.offsetX, y: ev.offsetY },
							inbetween: false,
							text: val
						});
						state.applicationState.pushHistory(); // Save to undo stack
						hydrate();
					}
					textarea.remove();
				};

				textarea.addEventListener("blur", saveText);
				textarea.addEventListener("keydown", (keyEvent) => {
					if (keyEvent.key === "Escape") {
						isSaved = true;
						textarea.remove();
					}
					if (keyEvent.key === "Enter" && !keyEvent.shiftKey) {
						keyEvent.preventDefault();
						saveText();
					}
				});
			},
			onKeyDown: ({ event, state }) => {
				if (event.key === "t" || event.key === "T") {
					state.applicationState.selectedAction = "TEXT";
				}
			}
		}
	}
}
