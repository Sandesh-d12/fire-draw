var State = /** @class */ (function () {
    function State() {
        var _this = this;
        this.pointA = 0;
        this.pointB = 0;
        this.getMetrics = function () {
            return {
                pointA: _this.pointA,
                pointB: _this.pointB
            };
        };
    }
    State.getStateInstance = function () {
        if (!State.instance) {
            return new State();
        }
        return State.instance;
    };
    Object.defineProperty(State.prototype, "gPointA", {
        get: function () { return this.pointA; },
        enumerable: false,
        configurable: true
    });
    ;
    Object.defineProperty(State.prototype, "sPointA", {
        set: function (s) { this.pointA = s; },
        enumerable: false,
        configurable: true
    });
    ;
    return State;
}());
var core = /** @class */ (function () {
    function core(_a) {
        var state = _a.state;
        this.components = [];
        this.coreState = state;
    }
    core.prototype.registerPlugin = function (_a) {
        var type = _a.type, name = _a.name, lifecycle = _a.lifecycle;
        if (type === "component") {
            this.components.push({ type: "component", name: name, lifecycle: lifecycle });
        }
        console.log("hey plugin registerd");
    };
    core.prototype.render = function () {
        var _this = this;
        var onMoveInstances = this.components.filter(function (f) { var _a; return (_a = f.lifecycle) === null || _a === void 0 ? void 0 : _a.onMove; });
        var onClickInstances = this.components.filter(function (f) { var _a; return (_a = f.lifecycle) === null || _a === void 0 ? void 0 : _a.onClick; });
        onMoveInstances.forEach(function (instance) {
            var _a, _b;
            (_b = (_a = instance.lifecycle).onMove) === null || _b === void 0 ? void 0 : _b.call(_a, { state: _this.coreState.getMetrics(), updateSet: { sPointA: function (s) { return _this.coreState.sPointA = s; } } });
        });
        onClickInstances.forEach(function (instance) {
            var _a, _b;
            (_b = (_a = instance.lifecycle).onClick) === null || _b === void 0 ? void 0 : _b.call(_a, { state: _this.coreState.getMetrics(), updateSet: { sPointA: function (s) { return _this.coreState.sPointA = s; } } });
        });
        console.log(JSON.stringify(this.components));
    };
    core.prototype.listeners = function () {
    };
    return core;
}());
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
var TT = /** @class */ (function () {
    function TT() {
        //private __mouseState: MouseState;
        this.__te = 0;
    }
    Object.defineProperty(TT, "stateInstance", {
        get: function () {
            if (!this.__stateInstance) {
                return new TT();
            }
            return this.__stateInstance;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(TT.prototype, "te", {
        get: function () { return this.__te; },
        set: function (s) { this.__te = s; },
        enumerable: false,
        configurable: true
    });
    return TT;
}());
var GT = /** @class */ (function () {
    function GT() {
    }
    Object.defineProperty(GT, "stateInstance", {
        get: function () {
            if (!this.__stateInstance) {
                return new GT();
            }
            return this.__stateInstance;
        },
        enumerable: false,
        configurable: true
    });
    GT.prototype.init = function () {
        return { ssss: TT.stateInstance };
    };
    return GT;
}());
var maint = /** @class */ (function () {
    function maint(s) {
        //private __mouseState: MouseState;
        this.s = null;
        this.s = s;
    }
    maint.prototype.getMe = function () {
        return this.s.init();
    };
    return maint;
}());
var s = GT.stateInstance;
var m = new maint(s);
var n = m.getMe();
console.log(n.ssss.te);
n.ssss.te = 2;
console.log(n.ssss.te);
