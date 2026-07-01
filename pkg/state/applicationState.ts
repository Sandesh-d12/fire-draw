import { CElement as Element, StartAndEndPoint, Actionable } from "./types";

export default class ApplicationState {
	static __applicationStateInstance: ApplicationState;

	public elementStates = new Map(); // Should hold Path2D,fill,border,radius for Now
	public movingElements: Element.type[] = [];

	private __selectedAction: Actionable = "RECT";
	private __selectedEle: Element.type | null = null;
	private __hoveredEle: Element.type | null = null;
	private __selectingElements: boolean = false;
	private __editingElement: Element.type | null = null;
	private __lastDraggingObject: StartAndEndPoint = undefined;
	private __transientState: boolean = true;

	private __globalOrder: number = 0;

	// Canvas Styles
	public currentStrokeColor: string = "#1e1e1e";
	public currentFillColor: string = "transparent";
	public currentStrokeWidth: number = 2;
	public currentStrokeStyle: "solid" | "dashed" | "dotted" = "solid";
	public currentFontSize: number = 20;
	public currentFontFamily: string = "sans-serif";

	// Zoom and Pan
	public zoom: number = 1.0;
	public pan: { x: number; y: number } = { x: 0, y: 0 };

	// Undo / Redo stacks (holding JSON representation of elementStates Map)
	public undoStack: string[] = [];
	public redoStack: string[] = [];

	private constructor() { }

	public static get applicationStateInstance(): ApplicationState {
		if (!this.__applicationStateInstance) {
			return new ApplicationState();
		}
		return this.__applicationStateInstance;
	}

	public get selectedAction() { return this.__selectedAction; }
	public set selectedAction(a: Actionable) { this.__selectedAction = a; this.__transientState = true; }

	public get selectedEle() { return this.__selectedEle; }
	public set selectedEle(a: Element.type | null) { this.__selectedEle = a; }

	public get hoveredEle() { return this.__hoveredEle; }
	public set hoveredEle(a: Element.type | null) { this.__hoveredEle = a; }

	public get selectingElements() { return this.__selectingElements; }
	public set selectingElements(a: boolean) { this.__selectingElements = a; }

	public get lastDraggingObject() { return this.__lastDraggingObject; }
	public set lastDraggingObject(a: StartAndEndPoint) { this.__lastDraggingObject = a; }

	public get globalOrder() { return this.__globalOrder; }
	public set globalOrder(a: number) { this.__globalOrder = a; }

	public get editingElement() { return this.__editingElement; }
	public set editingElement(a: Element.type | null) { this.__editingElement = a; }

	public get transientState() { return this.__transientState; }
	public set transientState(a: boolean) { this.__transientState = a; }

	// History Management
	public pushHistory() {
		const serialized = JSON.stringify(Array.from(this.elementStates.entries()).map(([key, val]) => {
			const cleanVal = { ...val };
			delete cleanVal.path; // Remove Path2D for serialization
			return [key, cleanVal];
		}));
		this.undoStack.push(serialized);
		this.redoStack = []; // Clear redo stack on new action
	}

	public undo() {
		if (this.undoStack.length === 0) return;
		const current = JSON.stringify(Array.from(this.elementStates.entries()).map(([key, val]) => {
			const cleanVal = { ...val };
			delete cleanVal.path;
			return [key, cleanVal];
		}));
		this.redoStack.push(current);

		const previous = this.undoStack.pop()!;
		this.loadSerializedState(previous);
	}

	public redo() {
		if (this.redoStack.length === 0) return;
		const current = JSON.stringify(Array.from(this.elementStates.entries()).map(([key, val]) => {
			const cleanVal = { ...val };
			delete cleanVal.path;
			return [key, cleanVal];
		}));
		this.undoStack.push(current);

		const next = this.redoStack.pop()!;
		this.loadSerializedState(next);
	}

	private loadSerializedState(serialized: string) {
		const parsed = JSON.parse(serialized) as [string, any][];
		this.elementStates.clear();
		parsed.forEach(([key, val]) => {
			const path = this.createPathForShape(val.type, val.startPoint, val.endPoint, val.midPoints, val.points);
			this.elementStates.set(key, { ...val, path });
		});
		this.selectedEle = null;
		this.hoveredEle = null;
	}

	public createPathForShape(type: string, start: any, end: any, midPoints: any[] = [], points: any[] = []): Path2D {
		const path = new Path2D();
		if (type === "rect") {
			const width = Math.abs(end.x - start.x);
			const height = Math.abs(end.y - start.y);
			const x = Math.min(start.x, end.x);
			const y = Math.min(start.y, end.y);
			path.rect(x, y, width, height);
		} else if (type === "circle") {
			const width = Math.abs(end.x - start.x);
			const height = Math.abs(end.y - start.y);
			const centerPointX = Math.min(start.x, end.x) + width / 2;
			const centerPointY = Math.min(start.y, end.y) + height / 2;
			path.ellipse(centerPointX, centerPointY, width / 2, height / 2, 0, 0, 2 * Math.PI);
		} else if (type === "line" || type === "arrow") {
			path.moveTo(start.x, start.y);
			if (midPoints) {
				midPoints.forEach((pt: any) => path.lineTo(pt.x, pt.y));
			}
			path.lineTo(end.x, end.y);
		} else if (type === "pencil") {
			if (points && points.length > 0) {
				path.moveTo(points[0].x, points[0].y);
				for (let i = 1; i < points.length; i++) {
					path.lineTo(points[i].x, points[i].y);
				}
			}
		} else if (type === "text") {
			const width = Math.abs(end.x - start.x);
			const height = Math.abs(end.y - start.y);
			path.rect(start.x, start.y, width || 100, height || 30);
		}
		return path;
	}
}

