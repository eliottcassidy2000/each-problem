# Periodic Rule 30: exact image deficit and the spacing transfer

Continue the [marked agreement theorem](https://github.com/eliottcassidy2000/each-problem/commit/7c7a117fb28b0addffbd3e5eb83e6d95d6a3daa7) on a ring of length n≥3. Let H_j be the number of targets with exactly j periodic preimages, and let T be the matrix with rows (1,0,2), (1,0,0), (0,1,0). Set L_n=tr(T^n), B_n=(L_n+1)/2, and ε_n=1 if 3 divides n and 0 otherwise. Then
```
H_0 = B_n − ε_n
H_1 = 2^n − 2B_n + 3ε_n
H_2 = B_n − 3ε_n
H_3 = ε_n.
```
There are no larger fibers. In particular the fraction of missing targets is asymptotic to (λ/2)^n/2, where λ≈1.69562 is the positive root of λ³=λ²+2.

**Fiber geometry.** For fixed output bit z, a right-to-left sweep sends the state (b,c) to (z XOR (b OR c), b). Distinct periodic preimages must give distinct states at every position, since a shared state would force agreement around the ring. The transition is never injective on all four states: 10 and 11 coalesce. A triple before a zero must therefore contain 00,01 and one of 10,11. Its image is {00,10,11}; this cannot remain a triple at the next backward step, whatever that output bit is. Thus only the all-one word can have three preimages. For output one, 00→10→01→00 and 11→01, so the three phases close exactly when 3 divides n. The analogous all-one result on the bi-infinite line appears in the [Wolfram Institute catalogue](https://github.com/WolframInstitute/Rule30PrizeKit/blob/main/equivalents/CATALOG.md).

**Count.** The marked agreement theorem counts one pair with empty E and 2^(|E|−1) for each nonempty cyclic spacing-three E. The cooldown automaton T has states ready, one zero owed, two zeros owed. Choosing a marked site contributes 2 and moves ready→two zeros owed; each zero pays down the obligation. Its trace counts all named cyclic masks with weight 2^|E|, including the unique unmarked mask. Thus B_n counts unordered colliding pairs. Now H_2+3H_3=B_n, and equality of source and target sizes gives H_0=H_2+2H_3. This yields the displayed formulas. The transfer is primitive (its directed graph is connected and has a loop), so its positive eigenvalue strictly dominates the other two.

Exhaustive grouping of all binary inputs for each n=3,…,18 agrees. For example at n=18 the histogram is (6708,248729,6706,1). The result concerns spatial periodic boundaries, not the time sequence in a Rule 30 prize question.
