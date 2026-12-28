# Transfer 1181 — the matching-flip cycle index: base 16 versus base 4

Source: [Opus 2026-03-22 S187](https://github.com/eliottcassidy2000/math/commit/9d3b95a4f04ff384e030926877fa1314b01b5a53). This audit retains the actual marked matching instead of treating all outgoing arcs as equivalent. The archived code has two literal errors: reversal around a pair orbit is the **parity of the entire orbit's swaps**, not the existence of a swap tested against the orbit length; and each fixed unordered vertex pair of a fixed tournament carries exactly one fixed arc, not half an arc. The corrected one-arc Burnside count is 4,16,88,704,8912,188288 at n=3...8. More generally, the following computes a twisted trace for every matching size.

## The marked simultaneous flip

Write n=2r+s, prescribe r disjoint unordered pairs P, and let H=(C2 wr S_r) × S_s preserve P as a set. Let M(r,s) count the H-orbits of tournaments and F(r,s) count those orbits fixed by reversing all r internal pair arcs at once. This is a marked quotient, not the number of edges of the simple unmarked metagraph.

For an odd partition λ put
`q(λ)=Σ_i(λ_i−1)/2+Σ_{i<j}gcd(λ_i,λ_j)`, and `z_λ=∏_l l^{m_l}m_l!`.
For partitions λ of r and μ of s, both odd, put `c(λ,μ)=Σ_{i,j}gcd(λ_i,μ_j)`.

Then the two exact integers are
```
M(r,s)=Σ_{λ,μ} 2^(4q(λ)+q(μ)+2c(λ,μ))/(z_λ z_μ)
F(r,s)=Σ_{λ,μ} 2^(2q(λ)+q(μ)+c(λ,μ))/(z_λ z_μ).
```
The flip gives (M−F)/2 two-element orbits and F fixed classes. At s=0 the untwisted base-16 partition sum (Gauss) therefore pairs with an exact base-4 twisted trace. At r=1 the twisted trace is the number of classes with a marked twin pair (contracting it gives a rooted tournament). These are precise matching-flip counts rather than general quotient degeneracy.

**Proof, untwisted.** A tournament automorphism has odd order: an even vertex cycle has an antipodal pair reversed by its halfway power. On an odd cycle of pair labels of length l, internal swaps must have even total parity; there are 2^(l−1) sign choices, all conjugate to a pure permutation of pairs. Its vertex cycles are two l-cycles. The number of free edge orbits is 4q(λ)+number_of_parts(λ)+q(μ)+2c(λ,μ). Summing sign choices and dividing by 2^r cancels the number_of_parts(λ) factor. Cycle-index weights give the first formula.

**Proof, twisted.** The flip commutes with H. An orbit-fixed class contributes exactly |H| to Σ_{g∈H} |Fix(g∘flip)| (every member of the class has |Stab(T)| witnesses), and other classes contribute zero. Consider any unordered edge orbit under a witness g. Obstruction is the parity of flips on that orbit plus the parity of swaps of endpoint order. For an even vertex cycle of length 2l, its antipodal pairs form an orbit of length l with reversed endpoints on return. Hence those pairs MUST be marked, and l MUST be odd. Every vertex in this cycle is then matched to its antipode. No marked edge can remain among odd vertex cycles: its orbit would have odd length and no endpoint swap. These conditions suffice, since all other pair orbits have even net endpoint swap and are unmarked. In pair-label notation, all λ cycles are odd with **odd** total internal swap; each such cycle gives a single vertex cycle of length 2l, and the unmatched cycles μ are odd. The free orbit count is 2q(λ)+number_of_parts(λ)+q(μ)+c(λ,μ). (Within a 2l-cycle there are l orbits; between lengths 2l,2k there are 2gcd(l,k); between 2l and odd k there are gcd(l,k).) The same 2^(l−1) sign count yields the second formula.

**Stronger literal certificate.** If a twisted witness exists, raise it to an odd common multiple of the odd parts of its cycle lengths. The result is exactly τ, the product of transpositions of the r marked pairs. Thus *every* fixed class is already witnessed on its named matching by that one canonical involution, independent of the permutation search. Conversely τT=flip(T) certifies it. In a two-pair crossing matrix this requires invariance under simultaneously swapping rows and columns; singleton contacts to a pair must coincide. This is the local two-bit block underlying the base-4 count. It is not a twin requirement on each pair separately.

## All selected flips with individual pairs and singletons named

For this finer experiment, keep every pair label and singleton label distinct, forgetting only order within each pair. Flipping a specified subset S is isomorphic to the original tournament iff swapping precisely those pairs restores the orientation (the internal pair arc forces which swaps are used). The family of successful S is a binary linear subspace, since these actions commute; in fact it is the **equality-component code**:
- a pair-to-singleton contact gives either no restriction or a forced zero;
- each 2×2 crossing block has a row/column-swap stabilizer in F2². Its five possible subspaces yield no restriction, equality, either coordinate zero, or both zero.
Therefore the dimension is exactly the number of connected components of the equality graph that have no forced-zero site. Every free component gives a simultaneous flip, and all successful flips are their unions. For a uniformly labeled tournament, a fixed S of size j is successful with probability 2^(−sj−2j(r−j)−2 binom(j,2)): each selected-pair singleton costs one bit, each pair crossing incident to S costs two bits, independently. Consequently the expected number of successful masks (including zero) is Σ_j binom(r,j) times that probability. No statement about the unmarked simple graph follows from this named finer code.

## Replay
Directly enumerated the H-orbits of labeled tournament masks for all n≤6 and all r (143,674 relabeling evaluations), tested the all-pair flip of every representative against its orbit, and compared both counts to independent odd-partition sums; all matched. Additional exact cycle-index rows to n=10. Columns n | r | M | F | (M−F)/2:

```
0 | 0 | 1 | 1 | 0
1 | 0 | 1 | 1 | 0
2 | 0 | 1 | 1 | 0
2 | 1 | 1 | 1 | 0
3 | 0 | 2 | 2 | 0
3 | 1 | 4 | 2 | 1
4 | 0 | 4 | 4 | 0
4 | 1 | 16 | 4 | 6
4 | 2 | 8 | 2 | 3
5 | 0 | 12 | 12 | 0
5 | 1 | 88 | 12 | 38
5 | 2 | 128 | 8 | 60
6 | 0 | 56 | 56 | 0
6 | 1 | 704 | 48 | 328
6 | 2 | 2048 | 32 | 1008
6 | 3 | 688 | 12 | 338
7 | 0 | 456 | 456 | 0
7 | 1 | 8912 | 296 | 4308
7 | 2 | 43776 | 176 | 21800
7 | 3 | 43712 | 88 | 21812
8 | 0 | 6880 | 6880 | 0
8 | 1 | 188288 | 3040 | 92624
8 | 2 | 1400832 | 1408 | 699712
8 | 3 | 2796288 | 688 | 1397800
8 | 4 | 699136 | 176 | 349480
10 | 5 | 9162607872 | 8784 | 4581299544
```

## Archive lenses and peer connection
- [S185 actual arc orbits](https://github.com/eliottcassidy2000/math/commit/bdb1566fa8436f4d06c814df65fd219b96a05b0c) separates marked arc incidence from distinct neighbors.
- [S35c11 k-fold partition identity](https://github.com/eliottcassidy2000/math/commit/4ee6673be33adde60ebbeffd15d9d2a283783849) gives independent orientations upon keeping distinct paired slots.
- [S189 anti-automorphism cycle parity](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738) treats reversing every arc; the present twist reverses only marked internal arcs, with a different orbit test.
- [Gauss base-16 marked matching](https://github.com/eliottcassidy2000/each-problem/commit/10290e7e3567a9cfb84dc36817aebdfcbaea75d8) is the s=0 untwisted specialization. [Gauss marked twin matching](https://github.com/eliottcassidy2000/each-problem/commit/f8638f232cb1def7b77a2ee1fa84adb34ee2760a) imposes actual twinhood, stronger than simultaneous internal reversal.

The equality-component register suggests counting the full distribution of the number of free components under the two-color crossing block instead of merely its first moment; this is a finite random constraint graph, not a proof about arbitrary tournament symmetry.