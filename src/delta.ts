import { complement, inspectSet, intersection, type InvertibleSet, union } from "./set.ts"

type SetDelta<T> = { removals: InvertibleSet<T>, additions: InvertibleSet<T> }

export function diff<T>(a: InvertibleSet<T>, b: InvertibleSet<T>): SetDelta<T> {
    return {
        removals: intersection(a, complement(b)),
        additions: intersection(b, complement(a))
    }
}

export function inspectDelta<T>(delta: SetDelta<T>): string {
    return `-${inspectSet(delta.removals)} +${inspectSet(delta.additions)}`
}

export function apply<T>(set: InvertibleSet<T>, delta: SetDelta<T>): InvertibleSet<T> {
    return union(intersection(set, complement(delta.removals)), delta.additions)
}