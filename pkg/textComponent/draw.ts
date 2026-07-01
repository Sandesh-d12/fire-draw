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
	text = ""
}: CComponents.BaseType & CComponents.Attrs & { text?: string }) {
	if (!text) return;

	const sColor = stroke !== undefined ? stroke : state.applicationState.currentStrokeColor;
	const sWidth = state.applicationState.currentStrokeWidth;
	const sStyle = state.applicationState.currentStrokeStyle;
	const fontFamily = state.applicationState.currentFontFamily;
	const fontSize = sWidth * 6 + 12;

	context.save();
	context.font = `${fontSize}px ${fontFamily}`;
	const metrics = context.measureText(text);
	const textWidth = metrics.width;
	const textHeight = fontSize;

	context.fillStyle = sColor;
	context.fillText(text, startPoint.x, startPoint.y + fontSize);
	context.restore();

	if (!inbetween) {
		const textKey = `text-${unique_id()}`;
		
		// Bounding box path for hit testing
		const textPath = new Path2D();
		textPath.rect(startPoint.x, startPoint.y, textWidth, textHeight);

		const textValue = {
			path: textPath,
			fill: "transparent",
			stroke: sColor,
			strokeWidth: sWidth,
			strokeStyle: sStyle,
			fontFamily: fontFamily,
			text: text,
			width: textWidth,
			height: textHeight,
			startPoint: startPoint,
			endPoint: { x: startPoint.x + textWidth, y: startPoint.y + textHeight },
			order: state.applicationState.globalOrder++,
			type: "text"
		};
		state.applicationState.elementStates.set(textKey, textValue);
		state.applicationState.selectedEle = { key: textKey, value: textValue };
	}
}
