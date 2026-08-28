// Pop - challenge #16: https://tsch.js.org/16

type Pop<T extends any[]> = T extends [...infer Rest, infer _Last] ? Rest : T
