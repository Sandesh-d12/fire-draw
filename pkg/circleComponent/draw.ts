import { CComponents, Point } from "../lifecycle/types";
import { StartAndEndPoint } from "../state/types";

export function unique_id() {
	let r_number = Math.floor(Math.random() * 100000 + 1);
	let r_letter = Math.floor(Math.random() * 25 + 64);
	return `${r_number}_${r_letter}`;
}

export function pathCreation({ start, end }: StartAndEndPoint): CComponents.CreationLogicReturnType {
	const newCircle = new Path2D();
	let width = Math.abs(end.x - start.x);
	let height = Math.abs(end.y - start.y);

	const isXSmaller = start.x < end.x;
	const isYSmaller = start.y < end.y;

	const leftTopPointOfRect: Point = {
		x: isXSmaller ? start.x : end.x,
		y: isYSmaller ? start.y : end.y,
	};

	const rightBottomPointOfRect: Point = {
		x: leftTopPointOfRect.x + width,
		y: leftTopPointOfRect.y + height
	};

	let centerPointX = leftTopPointOfRect.x + width / 2;
	let centerPointY = leftTopPointOfRect.y + height / 2;

	newCircle.ellipse(centerPointX, centerPointY, Math.abs(width / 2), Math.abs(height / 2), 0, 0, 2 * Math.PI, false);
	return {
		path: newCircle,
		leftTopMostPoint: leftTopPointOfRect as any,
		rightBottomMostPoint: rightBottomPointOfRect as any
	};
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
	const newCircle = new Path2D();
	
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

	let centerPointX = leftTopPointOfRect.x + width / 2;
	let centerPointY = leftTopPointOfRect.y + height / 2;

	newCircle.ellipse(centerPointX, centerPointY, Math.abs(width / 2), Math.abs(height / 2), 0, 0, 2 * Math.PI, false);

	if (fColor && fColor !== "transparent") {
		context.fill(newCircle);
	}
	
	if (sColor) {
		context.stroke(newCircle);
	}
	context.restore();

	if (!inbetween) {
		const rectKey = `circle-${unique_id()}`;
		const rectValue = {
			path: newCircle,
			fill: fColor,
			stroke: sColor,
			strokeWidth: sWidth,
			strokeStyle: sStyle,
			width: width,
			height: height,
			startPoint: leftTopPointOfRect,
			endPoint: rightBottomPointOfRect,
			order: state.applicationState.globalOrder++,
			type: "circle"
		};
		state.applicationState.elementStates.set(rectKey, rectValue);
		state.applicationState.selectedEle = { key: rectKey, value: rectValue };
	}
}
