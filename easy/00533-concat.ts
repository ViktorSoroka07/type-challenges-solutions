// Concat - challenge #533: https://tsch.js.org/533

type Concat<T extends readonly any[], U extends readonly any[]> = [...T, ...U]
