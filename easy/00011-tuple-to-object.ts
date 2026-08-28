// Tuple To Object - challenge #11: https://tsch.js.org/11

type TupleToObject<T extends readonly (string | number | symbol)[]> = {
  [Prop in T[number]]: Prop
}
