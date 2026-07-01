console.log("Hello");
import { ACTIONITEMS, STROKELINEWIDTH, DEFAULTS } from "./constants";
import { canvas, ctx, parent } from "./canvas";
import { unique_id } from "./utils";
import { ELEMENT } from "./types/element";
import { Point } from "./types/d";

let __selectedAction = ACTIONITEMS.RECT;
let __lastStartingPoint: Point = { x: 499, y: 25 };
let __lastEndingPoint: Point = { x: 502, y: 36 };
let __elementStates = new Map(); // Should hold Path2D,fill,border,radius for Now
let __selectedEle: ELEMENT.type;
let __hoveredEle: ELEMENT.type;
let __selectedEmptyCanvas: boolean = false;
let __dragging: boolean = false;
let __lastDraggableEndingPoint: Point = { x: 0, y: 0 };
let __lastDraggableClickTime = null;
let __globalOrder: number = 0;

let __lastNearClickedPoint: Point = { x: 0, y: 0 };
let __lastDraggingObject: { start: Point, end: Point } = undefined;
let __movingElements: ELEMENT.type[] = [];
let __selectingElements: boolean = false;

// Actions outside canvas that make changes in canvas
//
function onClickMoveButton() {
  __selectedAction = ACTIONITEMS.MOVE;
}
function onClickRectButton() {
  __selectedAction = ACTIONITEMS.RECT;
}

function takeSnapShot() {
  ctx.save();
}
function restoreSnapShot() {
  ctx.restore();
}
function rehydrateSome(listOfSelectedKeys, fn) {
  // TODO: redo this to get the two grouping;
  // possible through the groudping of hashmap, sinve elementStates is hashMap
  takeSnapShot();
  fn();
  __elementStates.forEach((value, key) => {
    if (listOfSelectedKeys.includes(key)) {
      const ele = value;
      ctx.fillStyle = ele.fill;
      if (ele.stroke) {
        ctx.strokeStyle = ele.stroke;
        ctx.stroke(ele.path);
      }
      ctx.fill(ele.path);
    }
  });
  restoreSnapShot();
  __elementStates.forEach((value, key) => {
    if (!listOfSelectedKeys.includes(key)) {
      const ele = value;
      ctx.fillStyle = ele.fill;
      if (ele.stroke) {
        ctx.strokeStyle = ele.stroke;
        ctx.stroke(ele.path);
      }
      ctx.fill(ele.path);
    }
  });
}

function rehydrate() {
  __elementStates.forEach((value, key) => {
    const ele = value;
    ctx.fillStyle = ele.fill;
    if (ele.stroke) {
      ctx.strokeStyle = ele.stroke;
      ctx.stroke(ele.path);
    }
    ctx.fill(ele.path);
    //   const isPointInPath = ctx.isPointInPath(
    //     ele.path,
    //     event.offsetX,
    //     event.offsetY,
    //   );
    //   if (isPointInPath) {
    //     console.log("test", ele.fill);
    //   }
    //   if (!__dragging) {
    //     ctx.fillStyle = isPointInPath ? "yellow" : ele.fill;
    //     ctx.strokeStyle = isPointInPath ? "black" : "gray";

    //     // Draw circle
    //     // ctx.clearRect(0, 0, canvas.width, canvas.height);
    //     ctx.stroke(ele.path);
    //     ctx.fill(ele.path);
    //   }
  });


}

function clearSelectedRect(rect) {
  const s_ele = rect ?? __selectedEle;
  if (s_ele) {
    const s_startPoint = s_ele.value.startPoint;
    const s_endPoint = s_ele.value.endPoint;

    console.log("CLEARING", s_ele);
    //  getting the left top x and y coordinates from the two points, drawn at any given angle
    //  always remember the canvas in browser starts with 0,0 from left top
    const l_x = s_startPoint.x <= s_endPoint.x ? s_startPoint.x : s_endPoint.x;
    const l_y = s_startPoint.y <= s_endPoint.y ? s_startPoint.y : s_endPoint.y;

    ctx.clearRect(
      l_x - STROKELINEWIDTH,
      l_y - STROKELINEWIDTH,
      Math.abs(s_ele.value.width) + 2 * STROKELINEWIDTH,
      Math.abs(s_ele.value.height) + 2 * STROKELINEWIDTH,
    );
  }
}

/**
   Items
   - rectangle
**/
const drawRectangle = (
  context,
  startPoint,
  endPoint,
  fill = DEFAULTS.color.fill,
  stroke,
  inbetween, //temporary
) => {
  const newRectangle = new Path2D();

  ctx.fillStyle = fill;
  ctx.lineWidth = STROKELINEWIDTH;
  if (stroke) {
    ctx.strokeStyle = stroke;
  }

  let width = Math.abs(endPoint.x - startPoint.x);
  let height = Math.abs(endPoint.y - startPoint.y);

  const isXSmaller = startPoint.x < endPoint.x;
  const isYSmaller = startPoint.y < endPoint.y

  const leftTopPointOfRect: Point = {
    x: isXSmaller ? startPoint.x : endPoint.x,
    y: isYSmaller ? startPoint.y : endPoint.y,
  }

  const rightBottomPointOfRect: Point = {
    x: leftTopPointOfRect.x + width,
    y: leftTopPointOfRect.y + height
  }


  let tempStart = leftTopPointOfRect;

  newRectangle.rect(tempStart.x, tempStart.y, width, height);
  ctx.fill(newRectangle);
  ctx.fill("evenodd");

  if (stroke) {
    ctx.stroke(newRectangle);
  }
  if (!inbetween) {
    const rectKey = `rect-${unique_id()}`;
    const rectValue = {
      path: newRectangle,
      fill: fill,
      width: width,
      height: height,
      startPoint: tempStart,
      endPoint: rightBottomPointOfRect,
      stroke: stroke,
      order: __globalOrder++,
    };
    __elementStates.set(rectKey, rectValue);
    __selectedEle = { key: rectKey, value: rectValue };
  }
};


//*
// realtime value
setInterval(() => {
  ctx.clearRect(0, 0, 150, 100);
  ctx.font = "16px serif";
  ctx.strokeText(JSON.stringify(__selectedEle?.key), 10, 50);
  ctx.font = "16px serif";
  ctx.strokeText(JSON.stringify(__hoveredEle?.key), 10, 80);
}, 100)
//*//

// Event listeners
/**
 *  Mouse Events
 *  - mousedown / mouseup
 *  - mouseover / mouseout
 *  - mousemove
 *  - click
 *  - dbclick
 */

//drawRectangle(ctx, __lastStartingPoint, __lastEndingPoint);
//drawRectangle(ctx, { x: 100, y: 20 }, { x: 104, y: 60 });
canvas.addEventListener("mousedown", function(event) {
  __lastStartingPoint = { x: event.clientX, y: event.clientY };
  __lastDraggableEndingPoint = __lastStartingPoint;
  __lastDraggableClickTime = new Date().getTime();
  // __dragging = true;
  // console.log("down jlla");
});

canvas.addEventListener("mouseup", function(event) {
  __dragging = false;
  __lastDraggableClickTime = null;

  __lastEndingPoint = { x: event.clientX, y: event.clientY };

  // resetting the object for next  use
  __lastDraggingObject = undefined;

  // resettting the moving elements
  __movingElements = [];
  // __hoveredEle = undefined;

  // resetting the freee selection  on mouse move
  __selectingElements = false;
  if (__selectedAction === ACTIONITEMS.RECT) {
    drawRectangle(ctx, __lastStartingPoint, __lastEndingPoint);
  }
  if (__selectedAction === ACTIONITEMS.MOVE && !__dragging) {
    // clear the last drawn rectangle
    ctx.clearRect(
      __lastStartingPoint.x,
      __lastStartingPoint.y,
      __lastDraggableEndingPoint.x - __lastStartingPoint.x,
      __lastDraggableEndingPoint.y - __lastStartingPoint.y,
    );
    rehydrate();
  }
});

canvas!.addEventListener("click", (event) => {
  console.log("CLIKING", event.offsetX, event.offsetY);

  __lastNearClickedPoint = { x: event.offsetX, y: event.offsetY };
  let clickedInside = false;
  for (let i = __elementStates.size - 1; i >= 0; i--) {
    const [key, value] = [...__elementStates.entries()][i];
    // for (let [key, value] of __elementStates.entries()) {
    const isPointInPath = ctx.isPointInPath(
      value.path,
      event.offsetX,
      event.offsetY,
    );
    // const reversedKeys = Array.from(__elementStates.keys()).reverse();

    if (isPointInPath && __selectedAction === ACTIONITEMS.MOVE && !__dragging) {
      // if (__selectedEle) {
      //   // if something is already selected Early clear the selection border on that one first
      //   clearSelectedRect(); //cleared the rect
      //   rehydrate(); // now recreating it
      // }
      __selectedEle = { key: key, value: value };
      // console.log(__selectedEle);

      // This is the base offset which is supposed to add to the new offset
      // __lastDraggingObject = {
      //   start: { x: Math.abs(__lastNearClickedPoint.x - __selectedEle.value.startPoint.x), y: Math.abs(__lastNearClickedPoint.y - __selectedEle.value.startPoint.y) },
      //   end: { x: Math.abs(__lastNearClickedPoint.x - __selectedEle.value.endPoint.x), y: Math.abs(__lastNearClickedPoint.y - __selectedEle.value.endPoint.y) }
      // }
      // ctx.clearRect(
      //   __hoveredEle.value.startPoint.x,
      //   __hoveredEle.value.startPoint.y,
      //   __hoveredEle.value.width,
      //   __hoveredEle.value.height,
      // );
      //drawRectangle(
      //  ctx,
      //  __hoveredEle.value.startPoint,
      //  __hoveredEle.value.endPoint,
      //  __hoveredEle.value.fill,
      //  DEFAULTS.selectedColor.stroke,
      //  true,
      //);
      clickedInside = true;
      break;
    }
  }
  if (!clickedInside) {
    __selectedEmptyCanvas = true;
    clearSelectedRect();
    __selectedEle = null;
    rehydrate();
  }
});

canvas.addEventListener("mousemove", (event) => {

  if (
    __lastDraggableClickTime &&
    new Date().getTime() - __lastDraggableClickTime > 50
  ) {
    __dragging = true;
  }


  if (__movingElements.length === 0) {

    __hoveredEle = null;
    __elementStates.forEach((ele, key) => {
      const isPointInPath = ctx.isPointInPath(
        ele.path,
        event.offsetX,
        event.offsetY,
      );
      if (isPointInPath && !__selectingElements) {
        // __selectedEle = { key: key, value: ele }
        if (__hoveredEle === null) {
          __hoveredEle = { key: key, value: ele };
        } else if (__hoveredEle !== null && __hoveredEle.value.order < ele.order) {
          __hoveredEle = { key: key, value: ele };
        }
      }
      if (!__dragging) {
        ctx.fillStyle = isPointInPath ? "#00ff0020" : ele.fill;
        ctx.strokeStyle = isPointInPath ? "black" : "gray";

        // Draw circle
        // ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.stroke(ele.path);
        ctx.fill(ele.path);
      }
    });

    if (__dragging && __hoveredEle && __movingElements.length === 0 && !__selectingElements) {
      // This is the base offset which is supposed to add to the new offset
      __movingElements = [__hoveredEle];
      __lastDraggingObject = {
        start: { x: Math.abs(event.offsetX - __hoveredEle.value.startPoint.x), y: Math.abs(event.offsetY - __hoveredEle.value.startPoint.y) },
        end: { x: Math.abs(event.offsetX - __hoveredEle.value.endPoint.x), y: Math.abs(event.offsetY - __hoveredEle.value.endPoint.y) }
      }
    }
  }


  if (__selectedAction === ACTIONITEMS.RECT && __dragging) {
    //clearRect
    const endingPoint = { x: event.offsetX, y: event.offsetY };
    const tempWidth = __lastDraggableEndingPoint.x - __lastStartingPoint.x;
    const tempHeight = __lastDraggableEndingPoint.y - __lastStartingPoint.y;
    ctx.clearRect(
      __lastStartingPoint.x,
      __lastStartingPoint.y,
      tempWidth,
      tempHeight,
    );
    drawRectangle(
      ctx,
      __lastStartingPoint,
      endingPoint,
      "#0000ff30",
      null,
      true,
    );
    rehydrate();
    __lastDraggableEndingPoint = endingPoint;
  }


  if (__selectedAction === ACTIONITEMS.MOVE && __hoveredEle && __dragging && !__selectingElements) {
    const { key, value } = __hoveredEle;
    // TODO: need to add writing scenario
    const newStartingPoint: Point = { x: event.offsetX - __lastDraggingObject.start.x, y: event.offsetY - __lastDraggingObject.start.y };
    const newEndingPoint: Point = { x: event.offsetX + __lastDraggingObject.end.x, y: event.offsetY + __lastDraggingObject.end.y };

    // PinPointing the location of the mouse in the selected rectf
    const newPath = new Path2D();
    newPath.rect(newStartingPoint.x, newStartingPoint.y, value.width, value.height);
    const existingElement = { ...__elementStates.get(key) };
    existingElement.path = newPath;
    existingElement.startPoint = newStartingPoint;
    existingElement.endPoint = newEndingPoint;
    __elementStates.delete(key);
    __elementStates.set(key, existingElement);
    __hoveredEle = { key: key, value: existingElement };
    ctx.clearRect(
      value.startPoint.x - STROKELINEWIDTH,
      value.startPoint.y - STROKELINEWIDTH,
      Math.abs(value.width) + 2 * STROKELINEWIDTH,
      Math.abs(value.height) + 2 * STROKELINEWIDTH,
    );
    rehydrate();
    __lastDraggableEndingPoint = { x: event.offsetX, y: event.offsetX };


    //rehydrateSome([key], () => {
    //  ctx.translate(
    //    -pin_pointed_width_from_top_left_x,
    //    -pin_pointed_height_from_top_left_y,
    //  );
    //});
  }

  if (__selectedAction === ACTIONITEMS.MOVE && (!__selectedEle || !__hoveredEle) && __dragging && __movingElements.length === 0) {
    //clearRect

    const endingPoint = { x: event.offsetX, y: event.offsetY };
    const tempWidth = __lastDraggableEndingPoint.x - __lastStartingPoint.x;
    const tempHeight = __lastDraggableEndingPoint.y - __lastStartingPoint.y;
    ctx.clearRect(
      __lastStartingPoint.x,
      __lastStartingPoint.y,
      tempWidth,
      tempHeight,
    );
    console.log("Finally Drawing!!!!!")
    drawRectangle(
      ctx,
      __lastStartingPoint,
      endingPoint,
      "#0000ff40",
      null,
      true,
    );
    __selectingElements = true;
    rehydrate();
    __lastDraggableEndingPoint = endingPoint;
  }
  // if (__dragging) {
  //   __dragging = true;
  // }
});

/**
 *  Key board listeners
 * */
window.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "d": {
      if (__selectedEle?.value) {
        console.log("Deleting something", JSON.stringify(__selectedEle));
        __elementStates.delete(__selectedEle?.key);

        console.log("FULL SET", __elementStates);
        clearSelectedRect();
        rehydrate();
        console.log("FULL SET", __elementStates);
      }

      break;
    }
    case "r": {
      __selectedAction = ACTIONITEMS.RECT;
      break;
    }
    case "v": {
      __selectedAction = ACTIONITEMS.MOVE;
      break;
    }
  }
});
