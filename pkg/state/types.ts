import ApplicationState from "./applicationState";
import MouseState from "./mouseState";

//State
export interface GlobalStateReturn {
	mouseState: MouseState,
	applicationState: ApplicationState
}

export type Point = {
	x: number,
	y: number
}

export type StartAndEndPoint = {
	start: Point,
	end: Point
}

export type Actionable = "MOVE" | string;

export namespace CElement {
	export type type = {
		key: string,
		value: {
			path: any,
			fill: string,
			width: number,
			height: number,
			startPoint: Point,
			endPoint: Point,
			midPoints?: Point[],
			stroke: string,
			strokeWidth: number,
			strokeStyle: "solid" | "dashed" | "dotted",
			order: number,
			type: string,
			text?: string,
			points?: Point[]
		}
	}
}






