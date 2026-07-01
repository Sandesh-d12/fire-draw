import GlobalState from "../state"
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

//State
export interface GlobalStateReturn {
	mouseState: MouseState,
	applicationState: ApplicationState
}

// Components
export namespace CComponents {
	export type Attrs = {
		fill?: string,
		stroke?: string
	}

	export type BaseType = {
		context: CanvasRenderingContext2D,
		state: GlobalStateReturn,
		startPoint: Point,
		midPoints?: Point[],
		endPoint: Point,
		inbetween?: boolean
	}

	export type CreationLogicReturnType = {
		path: Path2D,
		leftTopMostPoint: StartAndEndPoint,
		rightBottomMostPoint: StartAndEndPoint,
	}
}

export type BasePlugin = {
	type: "component",
	name: string,
	draw?: (p: CComponents.BaseType & CComponents.Attrs) => void,
	pathCreationLogic?: (p: StartAndEndPoint) => CComponents.CreationLogicReturnType,
	lifecycle: CListeners.Methods
}

//Listerner
//
export namespace CListeners {

	export type Methods = {
		onMove?: (p: BaseListenerArgs) => void,
		onClick?: (p: BaseListenerArgs) => void,
		onMouseDrag?: (p: BaseListenerArgs) => void,
		onMouseUp?: (p: BaseListenerArgs) => void,
		onMouseDown?: (p: BaseListenerArgs) => void,
		onKeyDown?: (p: BaseListenerArgs) => void,
	}

	export type BaseListenerArgs = {
		state: GlobalStateReturn,
		context: CanvasRenderingContext2D,
		event: MouseEvent | KeyboardEvent,
		hydrate: () => void,
	} & Pick<BasePlugin, 'draw'>

	export interface RootListernerArgs extends Omit<BaseListenerArgs, 'event' | 'draw'> {
		canvas: HTMLCanvasElement,
		childs: BasePlugin[],
		clearSelection: () => void
	}

}



