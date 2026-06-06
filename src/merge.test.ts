import test from "node:test";
import { complement, newSet } from "./set.ts";
import { merge } from "./merge.ts";

test("merge", (t) => {
    t.test("A = B = C, then M = A", (t) => {
        const a = newSet(["a"]);
        t.assert.deepEqual(merge(a, a, a), a)

        const b = complement(newSet(["a"]));
        t.assert.deepEqual(merge(b, b, b), b)
    })

    t.test("A = B and A != C, then M = C", (t) => {
        t.test("C adds an item", (t) => {
            const a = newSet(["a"])
            const b = a
            const c = newSet(["a", "b"])
            t.assert.deepEqual(merge(b, a, c), c)
        })

        t.test("C removes an item", (t) => {
            const a = newSet(["a"])
            const b = a
            const c = newSet([])
            t.assert.deepEqual(merge(b, a, c), c)
        })

        t.test("C replaces an item", (t) => {
            const a = newSet(["a"])
            const b = a
            const c = newSet(["c"])
            t.assert.deepEqual(merge(b, a, c), c)
        })
    })

    t.test("B = C, then M = C", (t) => {
        t.test("B and C add an item", (t) => {
            const a = newSet(["a"])
            const b = newSet(["a", "b"])
            const c = b
            t.assert.deepEqual(merge(b, a, c), c)
        })

        t.test("B and C removes an item", (t) => {
            const a = newSet(["a"])
            const b = newSet([])
            const c = b
            t.assert.deepEqual(merge(b, a, c), c)
        })

        t.test("B and C replaces an item", (t) => {
            const a = newSet(["a"])
            const b = newSet(["b"])
            const c = b
            t.assert.deepEqual(merge(b, a, c), c)
        })
    })

    t.test("A != B != C", (t) => {
        t.test("B adds an item, C adds an item", (t) => {
            const a = newSet(["a"])
            const b = newSet(["a", "b"])
            const c = newSet(["a", "c"])
            t.assert.deepEqual(merge(b, a, c), newSet(["a", "b", "c"]))
        })

        t.test("B adds an item, C removes an item", (t) => {
            const a = newSet(["a"])
            const b = newSet(["a", "b"])
            const c = newSet([])
            t.assert.deepEqual(merge(b, a, c), newSet(["b"]))
        })

        t.test("B adds an item, C replaces item that B also adds", (t) => {
            const a = newSet(["a"])
            const b = newSet(["a", "b"])
            const c = newSet(["b"])
            t.assert.deepEqual(merge(b, a, c), newSet(["b"]))
        })

        t.test("B and C each remove an item from the set", (t) => {
            const a = newSet(["a", "b"])
            const b = newSet(["a"])
            const c = newSet(["b"])
            t.assert.deepEqual(merge(b, a, c), newSet([]))
        })

        t.test("B and C both replace an item from the set", (t) => {
            const a = newSet(["a"])
            const b = newSet(["b"])
            const c = newSet(["c"])
            t.assert.deepEqual(merge(b, a, c), newSet(["b", "c"]))
        })
    })
})