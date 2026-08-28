// First - challenge #14: https://tsch.js.org/14

type First<T extends any[]> = T extends [infer U, ...any[]] ? U : never
