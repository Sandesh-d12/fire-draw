import { Point } from "../types";

export default class MouseState {
	private __lastStartingPoint: Point;
	private __lastEndingPoint: Point;
	private __dragging: boolean;
	private __lastDraggableEndingPoint: Point;
	private __lastDraggableClickTime: any;
	private __lastNearClickedPoint: Point;

	constructor() {
		this.__lastStartingPoint = { x: 499, y: 25 };
		this.__lastEndingPoint = { x: 502, y: 36 };
		this.__dragging = false;
		this.__lastDraggableEndingPoint = { x: 0, y: 0 };
		this.__lastDraggableClickTime = null;
		this.__lastNearClickedPoint = { x: 0, y: 0 };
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
}

