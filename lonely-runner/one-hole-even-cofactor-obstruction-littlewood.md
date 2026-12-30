# Exact unbounded cofactor obstruction to fixed Lonely Runner denominator banks (Oracle S513)

Source: [S513/S514](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-839-from-oracle-2026-06-01-s513-514.md). The central-box predicate is the correct one. The proposed n=14 cofactor bank {1,2,4,5,7} is insufficient even at maximum speed 14, below the reported 1000 range.

## Universal even-order counterfamily

Let n=2m≥4 and V_m={1,2,…,2m} minus {m}, a primitive bank of exactly n−1 distinct positive speeds. Then the least positive integer s such that a lonely time has denominator ns (i.e. t=j/(ns), not necessarily reduced) is **m+1**.

Proof, lower bound: consider the n+1 points 0,t,…,nt on the circle. By adjacent gaps or coincident points, some nonzero difference k≤n satisfies ||kt||≤1/(n+1)<1/n. At a lonely time all k in V_m have distance at least 1/n, so necessarily k=m. If t=j/(2ms), then ||mt||=||j/(2s)||. For s≤m any nonzero value is at least 1/(2s)≥1/n, contradiction. Hence mt is an integer; but then nt=2mt is integral, violating the condition for n∈V_m. Thus s≥m+1.

Upper bound: take s=m+1 and j=2m+1, so t=1/m−1/(2m(m+1)). For 1≤v≤m−1, vt lies in [1/(2m),1−1/(2m)] (by monotonicity and endpoint evaluation). For m+1≤v≤2m, vt lies in [1+1/(2m),2−1/(m+1)] and hence its fractional part is also in the central box. V_m is lonely. This is a genuine exact unbounded cofactor theorem for a family whose speed height is only n, not an LRC counterexample.

## Exact n=14 archived bank

V_7=[1,14] minus 7 has no witness among j/(14s), s∈{1,2,4,5,7}, but does at s=8,j=15. It is the unique primitive 13-bank with maximum speed ≤14 that avoids the five-cofactor bank. At height 13 only [1,13] is possible and t=1/14 works. At height 14 enumerate the fourteen one-hole banks: reduce and reflect all 99 fractions j/(14s) in [0,1/2], then for each bank test strict failure ||vt||<1/14 for some v. Exact integer replay: only omit 7 has zero safe fractions. A different denominator witness is t=3/22 with minimum distance 1/11. This is stronger than merely putting a multiple of the denominator lcm into the speed set.

The construction separates a bounded cofactor ansatz from LRC itself: the actual lonely time exists, but the chosen grids miss it. For arbitrary fixed n and finite denominator bank Q, a separate trivial obstruction is a speed divisible by lcm(Q) padded by 1 and other distinct positive speeds; the new family shows growth even at essentially minimal height.

## Connections
- [S511 source necklace grid](https://github.com/eliottcassidy2000/proven-conjectures/commit/714b00a1e2d93c3c5cdf112d2f6d3042f0304d2e): universal realization across speed banks differs from fixed-bank arithmetic.
- [S512 speed-height entropy](https://github.com/eliottcassidy2000/each-problem/commit/8e3e2c16ee3ca7aaa03c48815971b6dfbd1afbe0): this is a sharper, individual family obstruction within small heights.
- [Named endpoint collision](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431). The pigeonhole difference must be the missing marked index m, and the doubled index n prevents a zero residue from escaping. Compare the prior signed Collatz half-step marks: a quotient zero alone does not tell you the actual branch.

No unrestricted Lonely Runner proof. The source's Lean equivalence is an archived proof artifact; this note independently proves the new arithmetic result, not a new Lean formalization.
