// If - challenge #268: https://tsch.js.org/268

type If<C extends boolean, T, F> = C extends true ? T : C extends false ? F : C
