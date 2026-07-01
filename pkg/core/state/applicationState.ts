import { CElement as Element, StartAndEndPoint, Actionable } from "../types";

export default class ApplicationState {
	public elementStates = new Map(); // Should hold Path2D,fill,border,radius for Now
	public movingElements: Element.type[] = [];

	private __selectedAction: Actionable;
	private __selectedEle: Element.type | null;
	private __hoveredEle: Element.type | null;
	private __selectingElements: boolean;
	private __lastDraggingObject: StartAndEndPoint;

	private __globalOrder: number;

	constructor() {
		this.__selectedAction = "RECT";
		this.__selectedEle = null;
		this.__hoveredEle = null;
		this.__selectingElements = false;
		this.__globalOrder = 0;
	}

	public get selectedAction() { return this.__selectedAction; }
	public set selectedAction(a: Actionable) { this.__selectedAction = a; }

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
}

