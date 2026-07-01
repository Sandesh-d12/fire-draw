import GlobalState from "./state"
import ApplicationState from "./state/applicationState"
import MouseState from "./state/mousestate"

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
			stroke: string,
			order: number
		}
	}
}

//State
export interface GlobalStateReturn {
	mouseState: MouseState,
	applicationState: ApplicationState
}

