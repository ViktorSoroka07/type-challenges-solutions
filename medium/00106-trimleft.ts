// Trimleft - challenge #106: https://tsch.js.org/106

type TrimLeft<S extends string> = S extends `${WhiteSpace}${infer Rest}` ? TrimLeft<Rest> : S
