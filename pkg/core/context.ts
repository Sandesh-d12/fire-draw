import GlobalState from "../state";
import type { GlobalStateReturn } from "../state/types";
import LifeCycle from "../lifecycle";
import type { BasePlugin } from "../lifecycle/types"; interface CoreContextInit {
	canvas: HTMLCanvasElement,
	context: CanvasRenderingContext2D
	state: GlobalStateReturn
}

export default class CoreContext {
	static _instance: CoreContext;
	private canvas: HTMLCanvasElement;
	private context: CanvasRenderingContext2D;

	private components: BasePlugin[] = [];
	private innerState: GlobalStateReturn;
	private lifecycle: LifeCycle;

	private actions: string[] = ["MOVE"];

	private CANVAS_ID = "canvas";
	private CANVAS_PLANE = "2d";

	// private constructor() { };

	//	public static get instance(): CoreContext {
	//		if (!this._instance) {
	//			return new CoreContext();
	//		}
	//		return this._instance;
	//	}

	constructor(document: Document, state: GlobalState, listeners: LifeCycle) {
		this.canvas = document.getElementById(this.CANVAS_ID) as HTMLCanvasElement;
		if (!this.canvas) {
			console.log("Could not get canvas");
		}
		this.setDimensions({});
		this.context = this.canvas!.getContext(this.CANVAS_PLANE) as CanvasRenderingContext2D;
		this.innerState = state.init();
		console.warn("state updated", this.innerState);
		this.lifecycle = listeners;

		// Make canvas responsive
		window.addEventListener("resize", () => {
			this.setDimensions({});
			this.rehydrate();
		});
	}

	getResources(): CoreContextInit {
		return {
			canvas: this.canvas,
			context: this.context,
			state: this.innerState,
		}
	}

	private setDimensions({ width, height }: { width?: number, height?: number }) {
		const parent = this.canvas!.parentElement;
		this.canvas.width = parent ? parent.offsetWidth : window.innerWidth;
		this.canvas.height = parent ? parent.offsetHeight : window.innerHeight;
	}

	registerPlugin({ type, name, lifecycle, draw, pathCreationLogic }: BasePlugin) {
		if (type === "component") {
			this.components.push({ type: "component", name, lifecycle, draw, pathCreationLogic });
			this.actions.push(name.toUpperCase().trim());
		}
	}

	public rehydrate() {
		requestAnimationFrame(() => {
			this.context.save();
			// Clear canvas
			this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);

			// Apply Pan & Zoom
			const pan = this.innerState.applicationState.pan;
			const zoom = this.innerState.applicationState.zoom;
			this.context.translate(pan.x, pan.y);
			this.context.scale(zoom, zoom);

			// Draw elements
			this.innerState.applicationState.elementStates.forEach((val, key) => {
				this.context.save();

				// Configure styles
				this.context.lineWidth = val.strokeWidth || 2;
				this.context.strokeStyle = val.stroke || "#1e1e1e";
				this.context.fillStyle = val.fill || "transparent";

				// Stroke style (dashed/dotted/solid)
				if (val.strokeStyle === "dashed") {
					this.context.setLineDash([8, 6]);
				} else if (val.strokeStyle === "dotted") {
					this.context.setLineDash([2, 4]);
				} else {
					this.context.setLineDash([]);
				}

				if (val.type === "text") {
					// Draw custom text element
					const fontSize = val.strokeWidth * 6 + 12; // Scale font size based on stroke width selections
					const fontFamily = val.fontFamily || "sans-serif";
					this.context.font = `${fontSize}px ${fontFamily}`;
					this.context.fillStyle = val.stroke; // Use stroke color for text
					this.context.fillText(val.text || "", val.startPoint.x, val.startPoint.y + fontSize);
				} else {
					// Fill element if not transparent
					if (val.fill && val.fill !== "transparent") {
						this.context.fill(val.path);
					}
					// Stroke border
					if (val.stroke) {
						this.context.stroke(val.path);
					}
				}

				this.context.restore();
			});

			// Draw Selection Bounding Box if an element is selected
			const selectedEle = this.innerState.applicationState.selectedEle;
			if (selectedEle && this.innerState.applicationState.selectedAction === "MOVE") {
				const val = selectedEle.value;
				const x1 = val.startPoint.x;
				const y1 = val.startPoint.y;
				const x2 = val.endPoint.x;
				const y2 = val.endPoint.y;

				const minX = Math.min(x1, x2);
				const minY = Math.min(y1, y2);
				const maxX = Math.max(x1, x2);
				const maxY = Math.max(y1, y2);
				const padding = 6;

				this.context.save();
				this.context.strokeStyle = "#1a73e8";
				this.context.lineWidth = 1;
				this.context.setLineDash([4, 4]);
				this.context.strokeRect(
					minX - padding,
					minY - padding,
					(maxX - minX) + padding * 2,
					(maxY - minY) + padding * 2
				);

				// Draw corners resize handles
				this.context.fillStyle = "#ffffff";
				this.context.strokeStyle = "#1a73e8";
				this.context.lineWidth = 1.5;
				this.context.setLineDash([]);
				const handleSize = 6;
				const corners = [
					{ x: minX - padding, y: minY - padding },
					{ x: maxX + padding, y: minY - padding },
					{ x: minX - padding, y: maxY + padding },
					{ x: maxX + padding, y: maxY + padding }
				];
				corners.forEach(c => {
					this.context.fillRect(c.x - handleSize/2, c.y - handleSize/2, handleSize, handleSize);
					this.context.strokeRect(c.x - handleSize/2, c.y - handleSize/2, handleSize, handleSize);
				});
				this.context.restore();
			}

			this.context.restore();
		});
	}

	private clearSelectedRect(rect) {
		// Clearing canvas is handled in rehydrate, so we can delegate to rehydrate
		this.rehydrate();
	}

	public start() {
		const argsForLifecycle = {
			canvas: this?.canvas,
			context: this?.context,
			state: this?.innerState,
			hydrate: this.rehydrate.bind(this),
			clearSelection: this.clearSelectedRect.bind(this)
		}
		const onClickInstances = this.components.filter(f => f.lifecycle?.onClick);
		this.lifecycle.onClick({ ...argsForLifecycle, childs: onClickInstances });

		const onMouseUpInstance = this.components.filter(f => f.lifecycle?.onMouseUp);
		this.lifecycle.onMouseUp({ ...argsForLifecycle, childs: onMouseUpInstance });

		const onMoveInstance = this.components.filter(f => f.lifecycle?.onMove);
		this.lifecycle.onMove({ ...argsForLifecycle, childs: onMoveInstance });

		const onMouseDownInstance = this.components.filter(f => f.lifecycle?.onMouseDown);
		this.lifecycle.onMouseDown({ ...argsForLifecycle, childs: onMouseDownInstance });

		const onMouseDragInstance = this.components.filter(f => f.lifecycle?.onMouseDrag);
		this.lifecycle.onMouseDrag({ ...argsForLifecycle, childs: onMouseDragInstance });

		const onKeyDownInstance = this.components.filter(f => f.lifecycle?.onKeyDown);
		this.lifecycle.onKeyDown({ ...argsForLifecycle, childs: onKeyDownInstance });

		this.lifecycle.onScroll({ ...argsForLifecycle })
		requestAnimationFrame(this?.rehydrate.bind(this));

	}
}
