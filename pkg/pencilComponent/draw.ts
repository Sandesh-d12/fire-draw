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
	points = []
}: CComponents.BaseType & CComponents.Attrs & { points?: Point[] }) {
	if (points.length === 0) return;

	const newPencilPath = new Path2D();
	const sColor = stroke !== undefined ? stroke : state.applicationState.currentStrokeColor;
	const sWidth = state.applicationState.currentStrokeWidth;
	const sStyle = state.applicationState.currentStrokeStyle;

	context.save();
	context.strokeStyle = sColor;
	context.lineWidth = sWidth;
	context.lineCap = "round";
	context.lineJoin = "round";

	// Stroke line dash style
	if (sStyle === "dashed") {
		context.setLineDash([8, 6]);
	} else if (sStyle === "dotted") {
		context.setLineDash([2, 4]);
	} else {
		context.setLineDash([]);
	}

	newPencilPath.moveTo(points[0].x, points[0].y);
	for (let i = 1; i < points.length; i++) {
		newPencilPath.lineTo(points[i].x, points[i].y);
	}

	if (sColor) {
		context.stroke(newPencilPath);
	}
	context.restore();

	if (!inbetween) {
		// Calculate bounding box for the pencil stroke
		let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
		points.forEach(pt => {
			if (pt.x < minX) minX = pt.x;
			if (pt.y < minY) minY = pt.y;
			if (pt.x > maxX) maxX = pt.x;
			if (pt.y > maxY) maxY = pt.y;
		});

		const pencilKey = `pencil-${unique_id()}`;
		const pencilValue = {
			path: newPencilPath,
			fill: "transparent",
			stroke: sColor,
			strokeWidth: sWidth,
			strokeStyle: sStyle,
			width: maxX - minX,
			height: maxY - minY,
			startPoint: { x: minX, y: minY },
			endPoint: { x: maxX, y: maxY },
			points: points,
			order: state.applicationState.globalOrder++,
			type: "pencil"
		};
		state.applicationState.elementStates.set(pencilKey, pencilValue);
		state.applicationState.selectedEle = { key: pencilKey, value: pencilValue };
	}
}
