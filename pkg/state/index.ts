import ApplicationState from "./applicationState";
import MouseState from "./mouseState";
import { GlobalStateReturn } from "./types";

export default class GlobalState {
	static __stateInstance: GlobalState;

	private constructor() { }

	public static get stateInstance(): GlobalState {
		if (!this.__stateInstance) {
			return new GlobalState();
		}
		return this.__stateInstance;
	}

	public init(): GlobalStateReturn {
		return {
			mouseState: MouseState.mouseStateInstance,
			applicationState: ApplicationState.applicationStateInstance
		}
	}
}

