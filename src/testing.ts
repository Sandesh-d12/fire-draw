console.log("teshello");

interface SAMPLE<T> {
  method: "GET" | "DELETE",
  fname: string,
  args: string[],
}

type TEAM = {
  id: string
}

const spl: SAMPLE<any>[] = [
  {
    method: "GET",
    fname: "getMeItem",
    args: ["a", "b"],
  }
]


const builder = (apis: SAMPLE<any>[]) => {

  return apis.map(api => {

    const coreFn = () => {
      console.log(this?.payload)
    };
    const payload = { ...api.args };
    const updatedFn = coreFn.bind(payload)

    return updatedFn
  })
}

const l = builder(spl);

console.log(l[0]("hello"));
