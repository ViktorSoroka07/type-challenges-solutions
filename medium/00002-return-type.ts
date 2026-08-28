// Return Type - challenge #2: https://tsch.js.org/2

type MyReturnType<T> = T extends (...args: any[]) => (infer U) ? U : never;
