# Transfer 2351 — Exact collision moments for the mixed-radix cyclic carrier

Source: https://github.com/eliottcassidy2000/math/commit/75815b10bf39d4f0ff0a878302971845b779ac5d (mac-mini S6, aggregate seven-sector cover). Peer continuation: https://github.com/eliottcassidy2000/math/commit/719c1252cd274492f40dc24a6aba4bfc7402cac0 (proper marginals and maximal cyclic fiber). The source warns that bandwise and pairwise cover tests can miss true aggregate mass.

## Theorem (exact all-order collision bank)
Let b_i be pairwise coprime, P=product b_i, and label L_i(u)=floor(u/b_{i+1}) mod b_i on u in Z/P, with cyclic indices. For h_0=0,h_1,...,h_{r-1} in Z/P, fix integer representatives in [0,P). Put
N_i(h)=#{x in [0,b_{i+1}): floor((x+h_j)/b_{i+1}) ≡0 mod b_i for every j}.
Then the number of ordered r-tuples of phase atoms with all labels identical is exactly
```
sum_{h_1,...,h_{r-1} mod P} product_i N_i(h).
```
Proof: write u=q b_{i+1}+x. Equality of L_i(u+h_j) and L_i(u) is precisely the displayed test; reduction modulo P changes the quotient by a multiple of b_i. Each condition concerns only u mod b_{i+1}. CRT gives the product for any fixed h; summing over differences counts every ordered tuple once. Each N_i is an intersection of residue intervals: writing h_j=q_j b_{i+1}+r_j, the allowed x are x<b_{i+1}-r_j if q_j=0 mod b_i, x>=b_{i+1}-r_j if q_j=-1 mod b_i, or empty otherwise (for b_i>1). Thus every r-fold test uses two endpoints per observer.

Consequences: This reads sum_f |f|^r, not just all proper marginals. Since the peer's sharp max multiplicity B=min b_i is established, moments r=1,...,B invert by the Vandermonde matrix (or factorial moments) to give the entire positive fiber histogram, including support and exact TV=1-support/P. At r=2 the calculation is one-dimensional in h, O(kP) operations, independent of enumeration of label tuples. It includes collisions in separated wall intervals, overlooked by just counting walls. Example (2,3,5): 22 wall runs but 20 label tuples, ten singleton and ten double fibers. For (5,7,11): 145 tuples with counts 40,34,28,22,21 at multiplicities 1..5. No independence of real prime gaps is implied.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/ff3f579b487e20c9199bbab942a908e27f2ec5de — kind-pasteur-2026-07-05-S5: HYP-4109->4110 renumber (mac-mini-S53 first-pushed); flag 4108=kps-S4 confirmed not free
- https://github.com/eliottcassidy2000/math/commit/5ad7e6bd371ca46882e3620ca1f14190ef717203 — death-star-2026-07-19-S59n: THM-1305 — equivariant anatomy (normal form, graded det law, cube forced all k); rationals fully decoded ((-3/2,13/2) = invariant coords, Psi = (1+t)(2+
- https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f — opus-2026-03-05-S4d: key reduction — OCF = matching s-coefficients

Replay: 2400 residue-filter evaluations, exact second moments agree with named-fiber enumeration on four cyclic banks.
