// Omit - challenge #3: https://tsch.js.org/3

type MyOmit<T, K extends keyof T> = {
  [Prop in keyof T as Prop extends K ? never : Prop]: T[Prop]
}
