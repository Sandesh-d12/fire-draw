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
	inbetween, //temporary
}: CComponents.BaseType & CComponents.Attrs) {
	const newArrow = new Path2D();
	
	const sColor = stroke !== undefined ? stroke : state.applicationState.currentStrokeColor;
	const sWidth = state.applicationState.currentStrokeWidth;
	const sStyle = state.applicationState.currentStrokeStyle;

	context.save();
	context.strokeStyle = sColor;
	context.lineWidth = sWidth;
	context.fillStyle = sColor;

	// Stroke line dash style
	if (sStyle === "dashed") {
		context.setLineDash([8, 6]);
	} else if (sStyle === "dotted") {
		context.setLineDash([2, 4]);
	} else {
		context.setLineDash([]);
	}

	// Main line
	newArrow.moveTo(startPoint.x, startPoint.y);
	newArrow.lineTo(endPoint.x, endPoint.y);

	// Calculate arrowhead coordinates
	const angle = Math.atan2(endPoint.y - startPoint.y, endPoint.x - startPoint.x);
	const arrowLength = 14 + sWidth;
	const arrowAngle = Math.PI / 6; // 30 degrees

	const x1 = endPoint.x - arrowLength * Math.cos(angle - arrowAngle);
	const y1 = endPoint.y - arrowLength * Math.sin(angle - arrowAngle);
	const x2 = endPoint.x - arrowLength * Math.cos(angle + arrowAngle);
	const y2 = endPoint.y - arrowLength * Math.sin(angle + arrowAngle);

	newArrow.moveTo(endPoint.x, endPoint.y);
	newArrow.lineTo(x1, y1);
	newArrow.moveTo(endPoint.x, endPoint.y);
	newArrow.lineTo(x2, y2);

	if (sColor) {
		context.stroke(newArrow);
	}
	context.restore();

	if (!inbetween) {
		const arrowKey = `arrow-${unique_id()}`;
		const arrowValue = {
			path: newArrow,
			fill: "transparent",
			stroke: sColor,
			strokeWidth: sWidth,
			strokeStyle: sStyle,
			width: Math.abs(endPoint.x - startPoint.x),
			height: Math.abs(endPoint.y - startPoint.y),
			startPoint: startPoint,
			endPoint: endPoint,
			order: state.applicationState.globalOrder++,
			type: "arrow"
		};
		state.applicationState.elementStates.set(arrowKey, arrowValue);
		state.applicationState.selectedEle = { key: arrowKey, value: arrowValue };
	}
}
