// Parameters - challenge #3312: https://tsch.js.org/3312

type MyParameters<T extends (...args: any[]) => any> = T extends (...args: (infer U)) => any ? U : never
