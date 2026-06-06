export type InvertibleSet<T> = {
    kind: "regular",
    items: Set<T>
} | {
    kind: "complement",
    items: Set<T>
}

