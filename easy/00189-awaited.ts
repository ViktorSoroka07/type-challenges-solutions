// Awaited - challenge #189: https://tsch.js.org/189

type MyAwaited<T> = T extends { then: (onfulfilled: (arg: infer U) => any) => any } ? MyAwaited<U> : T
