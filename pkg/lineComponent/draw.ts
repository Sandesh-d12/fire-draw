import { CComponents, Point } from "../lifecycle/types";

export function unique_id() {
	let r_number = Math.floor(Math.random() * 100000 + 1);
	let r_letter = Math.floor(Math.random() * 25 + 64);
	return `${r_number}_${r_letter}`;
}

export default function({
	context,
	state,
	startPoint,
	endPoint,
	fill,
	stroke,
	midPoints = [],
	inbetween, //temporary
	updateKey
}: CComponents.BaseType & CComponents.Attrs & { updateKey?: string }) {
	const newLine = new Path2D();
	
	const fColor = fill !== undefined ? fill : state.applicationState.currentFillColor;
	const sColor = stroke !== undefined ? stroke : state.applicationState.currentStrokeColor;
	const sWidth = state.applicationState.currentStrokeWidth;
	const sStyle = state.applicationState.currentStrokeStyle;

	context.save();
	context.fillStyle = fColor;
	context.strokeStyle = sColor;
	context.lineWidth = sWidth;

	// Stroke line dash style
	if (sStyle === "dashed") {
		context.setLineDash([8, 6]);
	} else if (sStyle === "dotted") {
		context.setLineDash([2, 4]);
	} else {
		context.setLineDash([]);
	}

	let width = Math.abs(endPoint.x - startPoint.x);
	let height = Math.abs(endPoint.y - startPoint.y);

	newLine.moveTo(startPoint.x, startPoint.y);
	if (midPoints) {
		midPoints.forEach(point => {
			newLine.lineTo(point.x, point.y);
		});
	}
	newLine.lineTo(endPoint.x, endPoint.y);

	if (sColor) {
		context.stroke(newLine);
	}
	context.restore();

	const key = updateKey ?? `line-${unique_id()}`;
	if (!inbetween) {
		const rectKey = key;
		const rectValue = {
			path: newLine,
			fill: fColor,
			stroke: sColor,
			strokeWidth: sWidth,
			strokeStyle: sStyle,
			width: width,
			height: height,
			startPoint: startPoint,
			endPoint: endPoint,
			midPoints: midPoints,
			order: state.applicationState.globalOrder++,
			type: "line"
		};
		state.applicationState.elementStates.set(rectKey, rectValue);
		state.applicationState.selectedEle = { key: rectKey, value: rectValue };
		state.applicationState.editingElement = { key: key, value: state.applicationState.elementStates.get(key) };
	}
}
