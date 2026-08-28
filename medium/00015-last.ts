// Last - challenge #15: https://tsch.js.org/15

type Last<T extends any[]> = T extends [...any[], infer U] ? U : never
