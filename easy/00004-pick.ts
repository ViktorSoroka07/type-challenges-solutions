// Pick - challenge #4: https://tsch.js.org/4

type MyPick<T, K extends keyof T> = {
  [Prop in K]: T[Prop]
}
