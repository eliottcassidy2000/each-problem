# Interleaved staircase: exact score decoder, moment collisions and modular aliasing

Chronological transfer 1502, oracle 2026-05-16 S1, [pinned historical source](https://github.com/eliottcassidy2000/math/commit/1038f495ca33ed0db1723e4d891c3cbdbbc130fd). The source had a correct score-injectivity conclusion but the proposed unique partition into pair sums is not justified. This gives a literal all-order inverse, sharp score transport and exact coarsening criteria. No general Hamilton-value claim.

For k≥2, let a_p∈{0,1}, 0≤p<k, be the interleaved matching orientations. Write score polynomial S_a(z)=Σ_v z^{outdeg(v)} and A_a(z)=Σ_p a_p z^{k−1−p}. The two degrees are 2k−2−p+a_p and k−p−a_p. Consequently
```
S_a(z)−S_b(z)=(z−1)(z^{k−1}−1)(A_a(z)−A_b(z)).
```
This is an identity in Z[z] before passage to a field. Division by the monic factor recovers the entire bit word from unordered scores and the fixed all-zero chart. It is injective over every field, including characteristic two. The two vanishing factors mean the sum and number of scores never change.

**Exact score transport.** Put δ_p=a_p−b_p, h=Σ|δ_p|. For sorted score lists the ℓ¹ distance is the sum of absolute differences of the upper cumulative histogram at integer thresholds. For threshold j, the difference is δ_p at j=2k−2−p and −δ_p at j=k−1−p. The two ranges meet at j=k−1 only, where it is δ_{k−1}−δ_0. Thus the distance is
```
2h−|δ_{k−1}|−|δ_0|+|δ_{k−1}−δ_0|
=2h−2·1[δ_0=δ_{k−1}≠0].
```
There is no need to pair the degrees. The only transport shortcut is a shared change at the two boundary bits.

**Moment theorem.** Over Q, equality of score power sums through order s≥2 is equivalent to order ≥s+1 vanishing of S_a−S_b at 1 (falling factorial powers give a triangular basis), hence order ≥s−1 vanishing of A_a−A_b at 1. Equivalently the supports of the two bit masks have equal index power sums of powers 0,…,s−2. Cancel common support. By Newton identities, if each remaining support has ≤s−2 elements then it is identical; any collision therefore costs at least 2(s−1) differing bits. Prouhet's product Π_{j=0}^{s−2}(1−z^{2^j}) supplies a collision on 2^{s−1} consecutive indices, by its exact vanishing order. This is a constructive bridge to Rule 90 over F₂, but the signed integer identity is needed to recover power moments, not just parity. In particular the second moment fixes the number of reversed pairs, equivalently all directed-triangle counts: every reversed matching arc creates precisely k−1 distinct triangles and no triangle contains two reversed edges.

Exact minimal k for collision of power sums through s=2,3,4,5,6 respectively: 2,4,7,12,16. Example opposing index sets: {1}/{0}; {0,3}/{1,2}; {1,2,6}/{0,4,5}; {0,4,7,11}/{1,2,9,10}; {1,2,8,9,10,15}/{0,5,6,7,13,14}. Enumerate all masks at each k ascending and hash tuples (Σp^j a_p)_{0≤j≤s−2}; the first duplicate is the certificate of a collision. All 32764 masks at k=2,…,14 also had distinct score histograms. This is finite replay supporting, not replacing, the exact polynomial proof.

**Modular version.** If only scores modulo m are retained, the same identity holds in Q[z]/(z^m−1). Let folded bit-difference vector D=A_a−A_b mod z^m−1. The exact kernel of multiplying D by (z−1)(z^{k−1}−1) consists of vectors invariant under cyclic shift by k−1, because over C the Fourier eigenvalues vanish precisely at frequencies satisfying ζ^{k−1}=1. Its dimension is gcd(m,k−1). Hence over Q one loses precisely the residue classes of this periodicity, not arbitrary high-score/low-score pairing. When m divides k−1, every mask has the same modular score histogram. When gcd=1, the folded difference must be constant; a separately measured bit weight rules out this last direction. In positive characteristic dividing m, repeated cyclotomic zeros can create extra kernel; the original polynomial identity still holds, but the Q Fourier argument does not transfer to that case.

## Transfer lenses
* [Physical matching visibility](https://github.com/eliottcassidy2000/math/commit/d8c1d84ea33233871274efae60ec66bc92afba00): retaining named partial matching observations changes the first visible degree. Here the degree of a missing signed score moment is exactly the zero multiplicity.
* [Weil displacement bit](https://github.com/eliottcassidy2000/math/commit/a80efe60eb3c993e7a24a4815e2d81dcd915c702): a projective/congruence profile can forget a genuine signed lift; the folded periodic component is the explicit lost register here.
* [Ferrers ordered deletion guards](https://github.com/eliottcassidy2000/math/commit/1232127b30cf8626665f257aa3e3cf8dd59c4f7f): ordered cut sums are stronger than a single extremal value; here the cumulative histogram charges the boundary coincidence once.
* [Peer trace-adaptive cubic interpolation](https://github.com/eliottcassidy2000/each-problem/commit/9418585d7f0d8981ff7d87618867d1a3ba3c2175) kills leading coefficients using marked trace moment vanishing. Our explicit Prouhet masks show the reverse problem: moment vanishings alone can hide a genuine physical change. This is not a counterexample to cubic interpolation; the cubic gradient constraints give extra geometry.
