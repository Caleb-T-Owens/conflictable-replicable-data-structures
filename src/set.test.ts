import test from "node:test"
import { newSet, inspectSet, complement, contains, union, intersection } from "./set.ts"

test("complement", (t) => {
    t.test("displays the complement when inspected", (t) => {
        t.assert.equal(inspectSet(complement(newSet(["a", "b"]))), "{a, b}'")
    })

    t.test("double compliment doesn't display complement when inspected", (t) => {
        t.assert.equal(inspectSet(complement(complement(newSet(["a", "b"])))), "{a, b}")
    })

    t.test("does not contain the listed items", (t) => {
        const set = complement(newSet(["a", "b"]))
        t.assert.equal(contains(set, "a"), false)
        t.assert.equal(contains(set, "b"), false)
        t.assert.equal(contains(set, "c"), true)
    })

    t.test("double compliment contains the listed items", (t) => {
        const set = complement(complement(newSet(["a", "b"])))
        t.assert.equal(contains(set, "a"), true)
        t.assert.equal(contains(set, "b"), true)
        t.assert.equal(contains(set, "c"), false)
    })
})

test("union", (t) => {
    t.test("both sets are regular", (t) => {
        const a = newSet(["a", "b"])
        const b = newSet(["b", "c"])
        const u = union(a, b)
        t.assert.equal(inspectSet(u), "{a, b, c}")
        t.assert.equal(contains(u, "a"), true)
        t.assert.equal(contains(u, "b"), true)
        t.assert.equal(contains(u, "c"), true)
        t.assert.equal(contains(u, "d"), false)
    })

    t.test("both sets are complements", (t) => {
        const a = complement(newSet(["a", "b"]))
        const b = complement(newSet(["b", "c"]))
        const u = union(a, b)
        t.assert.equal(inspectSet(u), "{b}'")
        t.assert.equal(contains(u, "a"), true)
        t.assert.equal(contains(u, "b"), false)
        t.assert.equal(contains(u, "c"), true)
        t.assert.equal(contains(u, "d"), true)
    })

    t.test("one set is a complement", (t) => {
        const a = newSet(["a", "b"])
        const b = complement(newSet(["b", "c"]))
        const u = union(a, b)
        t.assert.equal(inspectSet(u), "{c}'")
        t.assert.equal(contains(u, "a"), true)
        t.assert.equal(contains(u, "b"), true)
        t.assert.equal(contains(u, "c"), false)
        t.assert.equal(contains(u, "d"), true)
    })
})

test("intersection", (t) => {
    t.test("both sets are regular", (t) => {
        const a = newSet(["a", "b"])
        const b = newSet(["b", "c"])
        const u = intersection(a, b)
        t.assert.equal(inspectSet(u), "{b}")
        t.assert.equal(contains(u, "a"), false)
        t.assert.equal(contains(u, "b"), true)
        t.assert.equal(contains(u, "c"), false)
        t.assert.equal(contains(u, "d"), false)
    })

    t.test("both sets are complements", (t) => {
        const a = complement(newSet(["a", "b"]))
        const b = complement(newSet(["b", "c"]))
        const u = intersection(a, b)
        t.assert.equal(inspectSet(u), "{a, b, c}'")
        t.assert.equal(contains(u, "a"), false)
        t.assert.equal(contains(u, "b"), false)
        t.assert.equal(contains(u, "c"), false)
        t.assert.equal(contains(u, "d"), true)
    })

    t.test("one set is a complement", (t) => {
        const a = newSet(["a", "b"])
        const b = complement(newSet(["b", "c"]))
        const u = intersection(a, b)
        t.assert.equal(inspectSet(u), "{a}")
        t.assert.equal(contains(u, "a"), true)
        t.assert.equal(contains(u, "b"), false)
        t.assert.equal(contains(u, "c"), false)
        t.assert.equal(contains(u, "d"), false)
    })
})