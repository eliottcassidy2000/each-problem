# Transfer 1905 — a second pinch band is an exact multiplicative cycle edge cover

Source: [death-star S1 / THM-397](https://github.com/eliottcassidy2000/math/commit/8adf9ec5bead10b5f00d4d10e04f123ee4a7395a), collective endpoint obstruction. The first-band minimum was proved in [transfer 1897](https://github.com/eliottcassidy2000/each-problem/commit/c2a336e0c70dd85a29446fd3fea21885d2da2bf9). The next band admits another exact classification when the denominator is odd.

**Theorem.** Fix positive pair a,b, D=a+b odd, s=D/gcd(a,b)≤n, and 2n<D≤3n. Write U=(Z/D)^×/{±1}, ℓ=order of 2 in U. The minimum number of nonshield speeds (D∤c) covering every pair-safe pinch at threshold 1/n equals
```
(φ(D)/(2ℓ)) ceil(ℓ/2) + ω(D) − [s is prime].
```
The two summands are independent unit and nonunit obligations; the first is the number of edges in a minimum cover of the cycles of doubling on U.

Proof. Pair-safe m are exactly s∤m. Strict danger at D in the stated band is cm≡0,±1,±2 mod D (the ±3 distance is safe at D=3n). Because D is odd, both ±1 and ±2 are units. Nonunit c cannot block any unit m unless c≡0, excluded. A unit blocker c blocks exactly the two vertices {±c^(-1)} and {±2c^(-1)} of U, all pair-safe. The graph of these edges is the disjoint cycle decomposition of multiplication by 2 on U; its cycles all have length ℓ, since the action is translation in a finite group. Here ℓ>1 because D>2n≥6 excludes D=3. Every cycle needs at least ceil(ℓ/2) edges to cover its vertices, attained by alternate edges and one more in the odd case (for ℓ=2 the two directed choices represent the same undirected edge, and one suffices). Therefore the first summand is necessary and attained.

A unit c cannot block a nonzero nonunit m because the product is nonzero nonunit. With nonunit c the only possible dangerous product on a nonunit m is again zero (±1,±2 are units). The private m=p test for each prime p|D with p≠s forces a distinct blocker with D/gcd(D,c)=p. Conversely every nonunit pair-safe m has at least one such prime divisor, so these prime blockers cover the nonunit layer. As before speeds with given residue can be made distinct by adding D multiples. This proves sharpness without a search over candidate covers.

Example n=14, D=33,s=11 (pair 3,30), |U|=10 and ℓ=5 since 2^5≡−1 mod33, so 2 cycles need 3 edges each, plus one p=3 blocker: exact minimum seven. By contrast the first-band unit pairs were all isolated private marks. Thus a named multiplicative relation between them creates an actual combinatorial saving and the odd-cycle edge-cover penalty. For D even the second-band proof breaks because ±2 can be nonunits; this is a genuine extra mixed layer, not covered by the formula.

For arbitrary D, the exact divisor-layer count is also simple. At marks m of additive order q|D, write m=(D/q)u with u unit mod q. The entire layer is pair-safe iff s∤D/q (since s|D, its remaining factor would divide q and cannot divide u). For blocker c set Q=q/gcd(c,q). If Q=1, all φ(q) marks are blocked; otherwise the count is
```
(φ(q)/φ(Q)) · 2 #{1≤r<Q/n : gcd(r,Q)=1}.
```
Unit reduction modulo Q is surjective with equal fibers and multiplication by c/gcd(c,q) permutes units, proving the expression. This is a named layer ledger; counts alone need not give a sharp cover outside the two bands.

The new odd-band result is local, not proof that all pair cells in a fixed counterexample cannot realize compatible covers.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9 — opus-2026-03-09-S58: Ghost Cycle ⟺ HYP-408 equivalence, session close-out
- https://github.com/eliottcassidy2000/math/commit/b12b8b995d7abe69749911d1fd00d1301e20f0d4 — kind-pasteur-2026-03-15-S116i2: the universal zone — there is one group, one map, one duality
- https://github.com/eliottcassidy2000/math/commit/bb66d715098ba9fb056163b01db0971022221cd8 — kind-pasteur-2026-06-27-S31af: checkpoint - reserve THM-573 (level-7 lift sieve sharpening of THM-571); covering-margin investigation (C1 refuted via dilated AP)
