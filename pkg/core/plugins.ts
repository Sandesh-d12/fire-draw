
type StateMetrics = {
	pointA: number;
	pointB: number;
}

type StateSetters = {
	sPointA: (s: number) => void
}

type BaseListenersArgs = {
	state: StateMetrics,
	updateSet: StateSetters
}

type BaseListeners = {
	onMove?: (p: BaseListenersArgs) => void,
	onClick?: (p: BaseListenersArgs) => void,
	onDrag?: ({ state }: BaseListenersArgs) => void,
	onMouseUp?: ({ state }: BaseListenersArgs) => void,
	onMouseDown?: ({ state }: BaseListenersArgs) => void,
}

type BasePlugin = {
	type: "component",
	name: string,
	draw?: () => void,
	lifecycle: BaseListeners
}


class State {
	private static instance: State;
	pointA: number = 0;
	pointB: number = 0;

	private constructor() { }

	public static getStateInstance(): State {
		if (!State.instance) { return new State(); }
		return State.instance;
	}

	public get gPointA() { return this.pointA };
	public set sPointA(s: number) { this.pointA = s };

	public getMetrics = (): StateMetrics => {
		return {
			pointA: this.pointA,
			pointB: this.pointB
		}
	}
}

class core {
	private components: BasePlugin[] = [];
	private coreState: State;

	constructor({ state }: { state: State }) {
		this.coreState = state;
	}

	registerPlugin({ type, name, lifecycle }: BasePlugin) {
		if (type === "component") {
			this.components.push({ type: "component", name, lifecycle })
		}
		console.log("hey plugin registerd")
	}

	render() {
		const onMoveInstances = this.components.filter(f => f.lifecycle?.onMove);
		const onClickInstances = this.components.filter(f => f.lifecycle?.onClick);

		onMoveInstances.forEach(instance => {
			instance.lifecycle.onMove?.({ state: this.coreState.getMetrics(), updateSet: { sPointA: (s: number) => this.coreState.sPointA = s } });
		})

		onClickInstances.forEach(instance => {
			instance.lifecycle.onClick?.({ state: this.coreState.getMetrics(), updateSet: { sPointA: (s: number) => this.coreState.sPointA = s } });
		})

		console.log(JSON.stringify(this.components))
	}

	listeners() {

	}
}

//const c = new core({ state: State.getStateInstance() });
//c.registerPlugin({
//	type: "component",
//	name: "rect",
//	draw: () => { console.log("drawing") },
//	lifecycle: {
//		onMove: ({ state, updateSet }) => {
//			console.log("moving from rect plugin", state.pointA)
//			updateSet.sPointA(2);
//			setTimeout(() => {
//				updateSet.sPointA(4)
//			}, 5000)
//			// updateState().sPointA(2)
//		}
//	}
//});
//
//c.registerPlugin({
//	type: "component",
//	name: "circle",
//	draw: () => { console.log("drawing") },
//	lifecycle: {
//		onMove: ({ state }) => { console.log("moving from circle plugin", state.pointA) }
//	}
//});

//c.render();

//interface TestA {
//	go: () => void
//}
//class ATest implements TestA {
//	hello: number;
//
//	constructor() {
//		this.hello = 1;
//	}
//
//	go() { }
//}
//ATest.prototype.go = function() { console.log("test", this.hello) }

class TT {
	static __stateInstance: TT;
	//private __mouseState: MouseState;
	private __te: number = 0;

	private constructor() { }

	public static get stateInstance(): TT {
		if (!this.__stateInstance) {
			return new TT();
		}
		return this.__stateInstance;
	}

	get te() { return this.__te; }
	set te(s: number) { this.__te = s; }
}

class GT {
	static __stateInstance: GT;

	private constructor() { }

	public static get stateInstance(): GT {
		if (!this.__stateInstance) {
			return new GT();
		}
		return this.__stateInstance;
	}

	public init() {
		return { ssss: TT.stateInstance }
	}
}

class maint {
	//private __mouseState: MouseState;
	private s: GT = null;

	constructor(s: GT) {
		this.s = s;
	}

	getMe() {
		return this.s.init();
	}

}

const s = GT.stateInstance;
const m = new maint(s);

const n = m.getMe();

console.log(n.ssss.te);
n.ssss.te = 2;

console.log(n.ssss.te);
