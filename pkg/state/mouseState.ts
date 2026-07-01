import { Point } from "./types";

export default class MouseState {
	static __mouseStateInstance: MouseState;

	private __lastStartingPoint: Point = { x: 499, y: 25 };
	private __lastEndingPoint: Point = { x: 499, y: 25 };
	private __dragging: boolean = false;
	private __lastDraggableEndingPoint: Point = { x: 0, y: 0 };
	private __lastDraggableClickTime: number = 0;
	private __lastNearClickedPoint: Point = { x: 0, y: 0 };
	private __scrollPoint: Point = { x: 0, y: 0 };

	private constructor() { }

	public static get mouseStateInstance(): MouseState {
		if (!this.__mouseStateInstance) {
			return new MouseState();
		}
		return this.__mouseStateInstance;
	}

	public get lastStartingPoint() { return this.__lastStartingPoint; }
	public set lastStartingPoint(p: Point) { this.__lastStartingPoint = p; }

	public get lastEndingPoint() { return this.__lastEndingPoint; }
	public set lastEndingPoint(p: Point) { this.__lastEndingPoint = p; }

	public get dragging() { return this.__dragging; }
	public set dragging(p: boolean) { this.__dragging = p; }

	public get lastDraggableEndingPoint() { return this.__lastDraggableEndingPoint; }
	public set lastDraggableEndingPoint(p: Point) { this.__lastDraggableEndingPoint = p; }

	public get lastDraggableClickTime() { return this.__lastDraggableClickTime; }
	public set lastDraggableClickTime(p: Point) { this.__lastDraggableClickTime = p; }

	public get lastNearClickedPoint() { return this.__lastNearClickedPoint; }
	public set lastNearClickedPoint(p: Point) { this.__lastNearClickedPoint = p; }

	public get scrollPoint() { return this.__scrollPoint; }
	public set scrollPoint(p: Point) { this.__scrollPoint = p; }
}

