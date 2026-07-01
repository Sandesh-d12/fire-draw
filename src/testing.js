var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var _this = this;
console.log("teshello");
var spl = [
    {
        method: "GET",
        fname: "getMeItem",
        args: ["a", "b"],
    }
];
var builder = function (apis) {
    return apis.map(function (api) {
        var coreFn = function () {
            console.log(_this === null || _this === void 0 ? void 0 : _this.payload);
        };
        var payload = __assign({}, api.args);
        var updatedFn = coreFn.bind(payload);
        return updatedFn;
    });
};
var l = builder(spl);
console.log(l[0]("hello"));
