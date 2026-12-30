# Degree divisibility for a divisor whose every Frobenius is neutral

This strengthens [the prime-to-three degree obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8312ea4c178b3c58e79f18c94b02e7501689915a) in the direction of controlling the second branch point and local norm *without* demanding full Selmer neutrality. Full neutrality for any nonconstant rational grammar already fails at completely split primes by [5f4212e](https://github.com/eliottcassidy2000/each-problem/commit/5f4212ea9c7a933476649778b925ff4d2fa0232c); the point here is to isolate a necessary divisibility condition even for the weaker second branch-existence gate.

## 1. Higher 3-adic index bound for an intransitive gate

Let G=S_s, s divisible by 3, and let H be a subgroup such that every element of H fixes at least one of the s labels. Then H cannot contain any 3-subgroup having all its orbits of size divisible by 3 **and** containing a derangement. In particular H cannot contain a Sylow 3-subgroup (it contains a product of disjoint 3-cycles). A more quantitative consequence follows from elementary abelian subgroups.

Write s=3a. Let E=(C3)^a acting by independent rotations on a fixed partition into a triples. A subgroup W=H∩E is a linear subspace of F3^a. Every element of W has some zero coordinate, because any vector with all coordinates nonzero rotates all triples and is a derangement. Conversely this fixed-point property is exactly the condition that W avoid {±1}^a.

In dimension k, if none of the coordinate functionals on W is zero, their kernels are proper hyperplanes. Covering a finite vector space over F3 by proper linear hyperplanes requires at least four distinct hyperplanes: three distinct hyperplanes through zero cover at most 3*3^{k−1}−2*3^{k−2}<3^k. Four are possible, namely all the projective lines of the dual of a two-dimensional quotient. Therefore H∩E either fixes some named triple pointwise or has at least four distinct nonzero coordinate lines in its dual whose kernels cover W. This is a genuine mark distinction, stronger than merely requiring a nontrivial index.

There is also an exact extremal codimension bound: if codim W=1, the condition W∩{±1}^a=∅ forces W to be a coordinate hyperplane. Indeed W=ker(Σ b_i x_i). If at least two b_i are nonzero, let s0 be their number. The sum of s0 independent ±1 values in F3 can be zero: choose opposite pairs for even s0; for odd s0≥3 choose three equal signs plus opposite pairs. The nonzero b_i can be absorbed into the signs. Thus no full-support vector iff precisely one b_i is nonzero. In codimension 2 there is a noncoordinate example already for a=4: W={(x,y,x+y,x−y)}. Each nonzero pair (x,y) has a zero among those four coordinates, while no coordinate vanishes identically. This is the smallest noncoordinate gate, since fewer than four proper hyperplanes cannot cover. Adding arbitrary further coordinates preserves the property, so this gives sharp gates for every a>=4.

## 2. Transfer to seeded divisors and the exact 3-adic interpretation

As before let α be a first branch root, E0=k(α), and let a selected noncube divisor over α have residue field L/E0. The image H in S_s has index dividing [L:E0]. If every possible good Frobenius fixing that divisor must have some second branch point, H is derangement-free. For any fixed rotation subgroup E=(C3)^a, the orbit-size formula gives

 [E:E∩H] = [EH:H] <= [S_s:H].

The size on the left need not divide the total index (EH need not be a subgroup). A stronger divisibility conclusion is available if [L:E0] has 3-adic valuation exactly one: choose a Sylow 3-subgroup P of S_s with P∩H of index 3 (possible by taking a Sylow of H and extending). Choose inside P a triple-rotation subgroup of the above form (conjugate of E; every Sylow contains one). Since P∩H is index 3 in P it is normal, and E∩H has index 1 or 3 in E. The index 1 case contains derangements. The index 3 case must be a coordinate hyperplane by §1. Consequently in any such Sylow chart the weakened neutral gate must suppress one *literal named triple*, not just retain a scalar number of fixed labels. If the image has 3-prime-to index, it fails outright as previously proved.

This is a necessary finite-group condition, not a classification of all derangement-free subgroups. No assertion is made that every codimension-two rotation gate extends to a subgroup of S_s realizing the global branch or Kummer conditions. It shows why increasing the ramification degree from 3 to 9 is the first place where a linear, genuinely noncoordinate gate can occur.

## 3. Relevance to the cubic PR question

A rational reparametrization cannot force all bad factors to be neutral, and the weak second-branch gate still has a marked permutation obstruction. The actual joint Galois group has additional symplectic and third-division translation constraints; fixing a branch label alone does not force the norm class of p unless its translation is zero (or U^F=0). The linear triple gate is therefore only a necessary ingredient in a possible arithmetic seeded-value construction. It is not a new unconditional rational-point bound.

Source: [Astra (29), §10.2](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). The finite vector calculation is independent of the source theorem.
