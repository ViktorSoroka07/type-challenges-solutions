// Tuple Length - challenge #18: https://tsch.js.org/18

type Length<T extends readonly any[]> = T['length']
