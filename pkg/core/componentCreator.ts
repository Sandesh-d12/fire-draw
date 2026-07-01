import ApplicationState from "./state/applicationState";
import MouseState from "./state/mousestate";

interface ComponentDefaultProps {
	context: CanvasRenderingContext2D,
	canvas: HTMLCanvasElement,
	state: {
		mouseState: MouseState,
		applicationState: ApplicationState
	}
}

interface ComponentArgs extends ComponentDefaultProps {
	lifecycle: {
		onMouseMove: () => void
		onMouseClick: () => void
	}
}

class ComponentCreate {
	private props: ComponentDefaultProps;

	constructor() { }

	public build(props: ComponentDefaultProps) {
		this.props = props;
	}

	public init(fn: (p: ComponentArgs) => void) { fn(this.props) }
}

//const rect = new ComponentCreate();
//rect.init(
//	({ canvas, context, mouseState, applicationState }) => {
//	}
//)


