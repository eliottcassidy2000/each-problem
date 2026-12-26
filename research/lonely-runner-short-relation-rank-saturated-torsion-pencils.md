# The short-relation ceiling forces a diagonal break or a prime pencil

The [13-speed short-relation theorem](https://github.com/eliottcassidy2000/each-problem/commit/07d13dbb26f1381753612675b4b6f6a309370cbd) gives short rank r≥5 when M(V)=max_t min_i||v_i t||≤1/13. Its frequency transfer also yields two exact structural constraints, with no stronger Fourier cutoff.

Let R be the rational span of the integral relations a·V=0 with |a_i|≤62,350, let Λ=R∩Z^13 be its saturation, and let K be the connected comparison torus, the image of R^⊥ mod Z^13. By the same positive Fejér-power test, K has **no** point of minimum coordinate clearance ≥1/12. That part of the proof transfers any such point, independently of how it was found and independently of r. Character equations defining K are precisely those of Λ.

## Balanced relations alone cannot span the short bank

The ideal of coefficient sums {Σ_i a_i : a∈Λ} is all of Z. Indeed if it is gZ for g≥2, the diagonal contains the order-g grid inside K; the point with diagonal coordinate floor(g/2)/g has clearance at least 1/3. If the ideal is zero the whole diagonal is in K, with clearance 1/2. Both contradict the same Fourier transfer.

In particular **some short relation is unbalanced**, and no basis of the short relation space can consist of balanced four-term moves. When r=5, this rules out five independent balanced moves. It does not rule out five balanced moves at larger r, nor assert that a coefficient-sum-one row itself has the original short bound (only its membership in the saturated lattice is asserted).

## The prime torsion alternative and its equality case

For every prime q≤11, the q-torsion subgroup K[q] identifies with the linear code U= (Λ mod q)^⊥ in F_q^13, of dimension 13−r because Λ is saturated. If U has a word with every coordinate nonzero, the corresponding point of K has clearance ≥1/q≥1/11, impossible. Therefore:

- If r≤q−2, some coordinate vanishes identically on U. Equivalently e_i lies in Λ mod q for some i. This is stronger than observing q|v_i: the surviving saturated relations force that coordinate divisibility.
- If r=q−1 and no coordinate is identically zero, after choosing 13−r independent coordinate projections as free variables, the other q−1 zero sets are exactly
```
x_a = u x_b   (u ∈ F_q^*),
```
on one pair of free variables. Including the two free coordinate forms, the q+1 directions form a full projective pencil. This equality claim is for odd q.

Proof: restrict the free variables to the nonzero grid. A nonzero dependent linear form has at most one zero in any fiber of a variable with nonzero coefficient. Its bad fraction is ≤1/(q−1). Covering forces at least q−1 dependent forms unless one is identically zero. At equality all bad sets are disjoint and each attains the fraction. A one-term form never vanishes. A form with at least three terms cannot attain the fraction: after isolating one variable, one can make its remaining at least two nonzero terms sum to zero, so that fiber has no allowed root. A zero sum of any number m≥2 of nonzero field elements exists for odd q, using opposite pairs and for odd m the triple (1,1,−2). Thus all forms are two-term. Two different coordinate pairs give intersecting bad sets, since the two ratio equations form a forest and can be satisfied together with all coordinates nonzero. Therefore all pairs coincide and every nonzero ratio is used exactly once.

For q=7 this says rank five forces a named zero slot, while rank six requires that slot or an eight-direction pencil. For q=11, ranks up to nine force a slot; rank ten requires a slot or the 12-direction pencil. At q=2 the only part used is the nonzero-word obstruction (also implied by the diagonal statement). The pencil is an equality classification for the *finite-field test*, not a construction of a physical low-clearance runner board.

Three archive comparisons: [Vandermonde carry calibration](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) keeps the saturated prime-layer information rather than trusting a short generating list; the [private wheel owners](https://github.com/eliottcassidy2000/math/commit/ed019a27bf7a6ab722d3e876eab4c928a7f2eb7e) motivate identifying each indispensable removed ratio; the [reciprocal-triplet boundary](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) suggests testing the equality case of a sum budget, here the exact bad-fraction budget one. Neither balanced-relation density nor Lonely Runner is proved.
