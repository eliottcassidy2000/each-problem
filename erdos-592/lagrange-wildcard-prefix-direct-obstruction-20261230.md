# A direct proof of the infinite wildcard-end common obstruction

The previous [wildcard founder census](https://github.com/eliottcassidy2000/each-problem/commit/e831896099ba38a4ad318a189e452a1fbe91170c) and [peer's unbounded literal tail automaton](https://github.com/eliottcassidy2000/each-problem/commit/186329cc9d97f869a72cba9365a6be70dfef0507) found a robust binary-height failure. Here is a short noncomputational proof of the impossibility, already allowing every pair independently chosen low tail length.

Suppose four named actors 0,1,2,3 first appear in ascending order. Every pair a<b has runs beginning with:

    a(?) b(1) a(2) b(1) a(1),

followed by any number of low runs of height 1 and optionally one final wildcard run. Height 2 means that at least one occurrence in the run is high. This is exactly the relaxation of the peer's common tape ?1211(11)^k?.

**Claim.** There is no such four-actor word.

1. Actor j=1,2 each has a high occurrence, since it owns the third run on pair (j,3). On a pair i<j, any high occurrence of the larger actor j must belong to the final wildcard run: all of its earlier runs have height 1. Consequently every occurrence of i is strictly before any high occurrence of j. In particular every 0 precedes the first high 1, and every 0 or 1 precedes the first high 2.

2. Choose a high occurrence h0 of actor 0 in the third run on pair (0,3). It occurs after the first 3 and thus after the first 2. On pair (0,2) it must also belong to the third run. It cannot be in the first now, or in a low run, or in a final wildcard run: a high occurrence of 2 exists strictly after all 0s by step 1, which would leave that final 0-run. Therefore for each b=2,3 the pair (0,b) must have a following fourth, low b-run, and a following fifth, low 0-run. Both 2 and 3 occur in the interval (h0,last0).

3. Let h1 be the first high occurrence of actor 1. Step 1 gives h1>last0, hence h1>first3 and h1>first2. On pairs (1,2) and (1,3), the first high occurrence of 1 must therefore belong to the third run: the first wildcard run ended before it, and the third run is required to contain a high occurrence of 1 before any later possible high. Their fourth and fifth runs force both 2 and 3 to occur in (h1,last1).

4. These two disjoint ordered intervals lie strictly after first3 and strictly before first high2, by step 1. The pair (2,3) has exactly two runs in this whole segment (endpoints included): the first low run of 3, then the third (high) run of 2. Indeed the first high2 is after last1>first3, so it cannot be in the initial wildcard run, and the required third run must contain the first high2. But each of the two disjoint intervals from steps 2–3 contains both 2 and 3. Their concatenated restricted word must have at least three runs: each interval contributes two and at most one can merge at the interface. Contradiction.

The proof only used the five fixed prefix runs and the fact that no later high run can be left. It neither assumes equal padding length nor restricts the two free maxima. It is independent of any exhaustive calculation, and has no reliance on the ordinal reduction.

Every triple realizes the common even-padded tapes by the peer's literal top-two padding construction. The four-way obstruction also transfers to every r>=4 by restricting to four actors. Thus the earlier 781-state relaxation is explained by a direct two-interval witness in the pair 23.

## Archive connections

- [Named path core](https://github.com/eliottcassidy2000/each-problem/commit/e9bc0cf4c62a61bc44194bc677b478e51f03109c): a shared endpoint is a genuine structural constraint, not independent path counts.
- [Physical four-site clone obstruction](https://github.com/eliottcassidy2000/math/commit/b3cf1954a8ac00d7088390d642447d30e10ca517): locally consistent triples can miss a four-way condition. Here the condition is a literal ordering of high events.
- [Clean-cut repair kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0): padding away from the active named core leaves the decisive discrepancy intact.
- [All-order marked inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/37d2053dff357de76e1c29bc5491c8eb5ec07354/abstract-concepts/gilbreath-four-vertex-all-width-contact-inverse.md): exact event origin must survive dropping irrelevant history.

This is a finite scheduling obstruction; no proof of a new ordinal partition relation.