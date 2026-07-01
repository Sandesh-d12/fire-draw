import { CListeners } from "./types";
import onClickListener from "./listeners/click";
import onMouseUpListener from "./listeners/mouseUp";
import onMoveListener from "./listeners/mouseMove";
import onMouseDownListener from "./listeners/mouseDown";
import onKeyDownListener from "./listeners/keydown";
import onMouseDrag from "./listeners/mouseDrag";
import onScroll from "./listeners/scroll";

interface LifeCycleMethods {
	onMove: (p: CListeners.RootListernerArgs) => void,
	onClick: (p: CListeners.RootListernerArgs) => void,
	onMouseDrag: (p: CListeners.RootListernerArgs) => void,
	onMouseUp: (p: CListeners.RootListernerArgs) => void,
	onMouseDown: (p: CListeners.RootListernerArgs) => void,
	onKeyDown: (p: CListeners.RootListernerArgs) => void,
	onScroll: (p: CListeners.RootListernerArgs) => void,
}

export default class LifeCycle implements LifeCycleMethods {

	constructor() { }
	onClick(p) { }
	onMouseUp(p) { }
	onMove(p) { }
	onMouseDrag(p) { }
	onMouseDown(p) { }
	onKeyDown(p) { }
	onScroll(p) { }
}

LifeCycle.prototype.onClick = onClickListener;
LifeCycle.prototype.onMouseUp = onMouseUpListener;
LifeCycle.prototype.onMove = onMoveListener;
LifeCycle.prototype.onMouseDown = onMouseDownListener;
LifeCycle.prototype.onKeyDown = onKeyDownListener;
LifeCycle.prototype.onMouseDrag = onMouseDrag;
LifeCycle.prototype.onScroll = onScroll;
