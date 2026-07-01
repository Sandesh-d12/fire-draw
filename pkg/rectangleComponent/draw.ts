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
	const newRectangle = new Path2D();
	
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

	const isXSmaller = startPoint.x < endPoint.x;
	const isYSmaller = startPoint.y < endPoint.y;

	const leftTopPointOfRect: Point = {
		x: isXSmaller ? startPoint.x : endPoint.x,
		y: isYSmaller ? startPoint.y : endPoint.y,
	};

	const rightBottomPointOfRect: Point = {
		x: leftTopPointOfRect.x + width,
		y: leftTopPointOfRect.y + height
	};

	let tempStart = leftTopPointOfRect;

	newRectangle.rect(tempStart.x, tempStart.y, width, height);

	if (fColor && fColor !== "transparent") {
		context.fill(newRectangle);
	}
	
	if (sColor) {
		context.stroke(newRectangle);
	}
	context.restore();

	if (!inbetween) {
		const rectKey = `rect-${unique_id()}`;
		const rectValue = {
			path: newRectangle,
			fill: fColor,
			stroke: sColor,
			strokeWidth: sWidth,
			strokeStyle: sStyle,
			width: width,
			height: height,
			startPoint: tempStart,
			endPoint: rightBottomPointOfRect,
			order: state.applicationState.globalOrder++,
			type: "rect"
		};
		state.applicationState.elementStates.set(rectKey, rectValue);
		state.applicationState.selectedEle = { key: rectKey, value: rectValue };
	}
}
