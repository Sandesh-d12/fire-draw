import ApplicationState from "./state/applicationState";
import MouseState from "./state/mousestate";
import { GlobalStateReturn } from "./types";

export default class GlobalState {
	static __stateInstance: GlobalState;
	private __mouseState: MouseState;
	private __applicationState: ApplicationState;

	private constructor() { }

	public static get stateInstance(): GlobalState {
		if (!this.__stateInstance) {
			return new GlobalState();
		}
		return this.__stateInstance;
	}

	public init(): GlobalStateReturn {
		// solve the instance problem
		this.__mouseState = new MouseState();
		this.__applicationState = new ApplicationState();

		return {
			mouseState: this.__mouseState,
			applicationState: this.__applicationState
		}
	}

}

