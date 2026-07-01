import { ACTIONITEMS } from "./constants";

class Globals {
  private __selectedAction = ACTIONITEMS.MOVE;
  private __lastStartingPoint = { x: 499, y: 25 };
  private __lastEndingPoint = { x: 502, y: 36 };
  private __elementStates = new Map(); // Should hold Path2D,fill,border,radius for Now
  private __selectedEle;
  private __selectedEmptyCanvas = false;
  private __dragging = false;
  private __lastDraggableEndingPoint = { x: 0, y: 0 };
  private __lastDraggableClickTime = null;
  private __globalOrder = 0;

  constructor() { }
}

const n = new Globals();
export default n; 
