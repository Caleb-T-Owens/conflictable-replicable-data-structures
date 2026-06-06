import { apply, diff } from "./delta.ts";
import { type InvertibleSet } from "./set.ts";

export function merge<T>(
    a: InvertibleSet<T>,
    base: InvertibleSet<T>,
    b: InvertibleSet<T>
): InvertibleSet<T> {
    return apply(a, diff(base, b))
}
