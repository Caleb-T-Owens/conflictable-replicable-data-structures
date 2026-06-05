type InvertibleSet<T> = {
    kind: "regular",
    items: Set<T>
} | {
    kind: "complement",
    items: Set<T>
}

function complement<T>(set: InvertibleSet<T>): InvertibleSet<T> {
    return {
        ...set,
        kind: set.kind === "regular" ? "complement" : "regular"
    }
}