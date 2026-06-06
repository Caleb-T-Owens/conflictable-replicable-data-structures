import test from "node:test"
import { newSet } from "./set.ts"
import { apply, diff, inspectDelta } from "./delta.ts"

test("diff", (t) => {
    t.test("delta represents removals and additions", (t) => {
        const a = newSet(["a", "b"])
        const b = newSet(["b", "c"])
        const delta = diff(a, b)
        t.assert.deepEqual(inspectDelta(delta), "-{a} +{c}")
    })
})

test("apply", (t) => {
    t.test("delta A->B when applied to A results in B", (t) => {
        const a = newSet(["a", "b"])
        const b = newSet(["b", "c"])
        const delta = diff(a, b)
        t.assert.deepEqual(apply(a, delta), b)
    })
})