export type InvertibleSet<T> = {
    kind: "regular",
    items: Set<T>
} | {
    kind: "complement",
    items: Set<T>
}

export function newSet<T>(items: ConstructorParameters<typeof Set<T>>[0]): InvertibleSet<T> {
    return {
        kind: "regular",
        items: new Set(items)
    }
}

export function inspectSet<T>(set: InvertibleSet<T>): string {
    const symbol = set.kind === "regular" ? "" : "'"
    const items = set.items.values().toArray().join(", ");
    return `{${items}}${symbol}`
}

export function complement<T>(set: InvertibleSet<T>): InvertibleSet<T> {
    return {
        ...set,
        kind: set.kind === "regular" ? "complement" : "regular"
    }
}

export function union<T>(a: InvertibleSet<T>, b: InvertibleSet<T>): InvertibleSet<T> {
    if (a.kind === "regular" && b.kind === "regular") {
        return {
            kind: "regular",
            items: a.items.union(b.items)
        }
    }

    if (a.kind === "complement" && b.kind === "complement") {
        return {
            kind: "complement",
            items: a.items.intersection(b.items)
        }
    }

    const positive = a.kind === "regular" ? a.items : b.items
    const negative = a.kind === "regular" ? b.items : a.items

    return {
        kind: "complement",
        items: negative.difference(positive)
    }
}

export function intersection<T>(a: InvertibleSet<T>, b: InvertibleSet<T>): InvertibleSet<T> {
    if (a.kind === "regular" && b.kind === "regular") {
        return {
            kind: "regular",
            items: a.items.intersection(b.items)
        }
    }

    if (a.kind === "complement" && b.kind === "complement") {
        return {
            kind: "complement",
            items: a.items.union(b.items)
        }
    }

    const positive = a.kind === "regular" ? a.items : b.items
    const negative = a.kind === "regular" ? b.items : a.items

    return {
        kind: "regular",
        items: positive.difference(negative)
    }
}

export function contains<T>(set: InvertibleSet<T>, item: T): boolean {
    if (set.kind === "regular") {
        return set.items.has(item);
    } else {
        return !set.items.has(item);
    }
}