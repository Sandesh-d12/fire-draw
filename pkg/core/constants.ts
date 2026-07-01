export const STROKELINEWIDTH = 1;
export const ACTIONITEMS: { RECT: string, MOVE: string } = {
	RECT: "rectangle",
	MOVE: "move",
};

export enum ACTIONABLE {
	RECT = "rectangle",
	MOVE = "move"
}

export const DEFAULTS = {
	color: {
		fill: "white",
		stroke: "black",
	},
	selectedColor: {
		stroke: "blue",
	},
};
