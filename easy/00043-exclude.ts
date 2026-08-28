// Exclude - challenge #43: https://tsch.js.org/43

type MyExclude<T, K> = T extends K ? never : T
