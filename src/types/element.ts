import { Point } from "./d"

export namespace ELEMENT {
  export type type = {
    key: string,
    value: {
      path: any,
      fill: string,
      width: number,
      height: number,
      startPoint: Point,
      endPoint: Point,
      stroke: string,
      order: number
    }
  }
}
