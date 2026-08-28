// Readonly - challenge #7: https://tsch.js.org/7

type MyReadonly<T> = {
  readonly [Prop in keyof T]: T[Prop]
}
