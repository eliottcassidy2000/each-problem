# An exterior exchange cap independent of the physical window length

Let A⊆[0,N−1] be 3-AP-free and H>=1, and let Δ=r_3(N+H)−|A|. Delete any named D⊆A of size d. In the outer half of the right extension,

    J=[N+ceil((H−1)/2), N+H−1],

let B_D be all points which individually can be added to A\D without a progression. Put m=|B_D| and s=d+Δ. Then simultaneously

    m ≤ s(s+1)/2,
    (31/128) r_3(m) ≤ s                                      (r_3(0)=0).

The second inequality, combined with the standard Behrend lower bound, gives m≤s exp(O(sqrt(log(s+2)))); unlike the known ambient-window averaging estimate, neither bound grows with H at a fixed repair budget. This applies to every actual plateau extremizer (Δ=0), and more generally every near-extremal parent. It is a constraint on the inexpensive-release population, not a lower bound for its existence.

## Exact geometry of the permissible population

For x<y in J the only possible old vertex in a progression using x,y is 2x−y, and by the left endpoint of J it is at least N. Thus any 3-AP-free B⊆B_D can be inserted *all at once*. There are no new three-term progressions using just one point from B by definition, and none using two new points by the inequality. Maximality of r_3(N+H) gives α_3(B_D)≤s, where α_3 denotes the largest AP-free subset of the indicated set, not of its enclosing interval.

In any finite ordered set, scan in increasing order and keep each point unless it is the last element of a progression with two already kept points. Each failure is owned by at least one earlier kept pair, and a pair has just one larger completion. If at most s points can be kept, there are at most binom(s,2) failures, proving the first bound. In particular s=1 allows at most one release, and at s=2 a released set of three must itself be an AP.

## Random affine circle read intrinsic to the cardinality

Here is a scale-free lower bound on α_3(Q) for any m-point set Q of distinct integers. The exact formula below also makes sense when Q has astronomical diameter.

Choose an ordinary AP-free set of r_3(q) marks in {0,...,q−1}. At mark a select the interval [a/(2q),a/(2q)+1/(4q)) on the circle; write ℓ=1/(4q). Independently choose θ,φ uniform on the circle and send each z∈Q to θz+φ. Its image is uniform; the images of any distinct two points are independent Haar, since the corresponding integer 2×2 matrix has nonzero determinant and maps the torus onto itself.

Keep every point whose image lies in a selected interval. Any retained progression must have all three images in the same interval: the circle progression imposes a relation of the three mark indices mod 2q, since the error in subtracting twice the center has magnitude <2ℓ=1/(2q). The relation does not wrap because marks lie in a half-circle; their ordinary AP-freeness then forces all three equal. For a fixed original progression, the first two images are independent and its third is twice the second minus the first. On any one interval, the first two phases giving a third phase still in the interval have area exactly ℓ²/2: after subtracting the interval origin, for each x∈[0,ℓ) the admissible y-interval is [x/2,(x+ℓ)/2). Nonwrapping is automatic inside these short intervals. Deleting at most one vertex per surviving progression now gives

    α_3(Q) ≥ r_3(q) [ m/(4q) − AP_3(Q)/(32q²) ].

Here AP_3(Q) counts unordered increasing three-term progressions once. Each center in position i has at most min(i,m−1−i) such progressions, so AP_3(Q)≤floor((m−1)²/4). Take q=m to obtain α_3(Q)≥(31/128) r_3(m). This argument imports interval r_3 at the *cardinality* scale, not the width of the physical release window.

For example if D is uniform among d-subsets of A, and Z_x(d) is the exact probability that D covers the blocker graph of x, then

    sum_(x∈J) Z_x(d) ≤ min{ s(s+1)/2, max{m≥0:r_3(m)≤128s/31} }.

This follows by averaging the deterministic bound and applies to the exact path/square reliability probabilities from the [exchange lemma](https://github.com/eliottcassidy2000/each-problem/commit/cecb0b9b040f55e8f92f8621d43c3e1c128c3514). It does not imply that a useful proportion of candidate sites have cheap covers. The signed means and the fixed-length asymptotic remain open.

## Three archive lenses

* [Hasse circle circuits](https://github.com/eliottcassidy2000/math/commit/75e4813721bb11b4b207947d4ffd13acacef758b) isolate a small circular collision as the only remaining obstruction in a rank range; here one selected interval is the only possible defect after projecting the literal progression.
* [Behrend-scale clone amplification](https://github.com/eliottcassidy2000/math/commit/64d2b803869232fd547721de454625a7fc213e0e) balances carry width and layer size; here shrinking the carrier to the actual number of released sites is what makes that scale useful.
* [Observer-cut orbit ledger](https://github.com/eliottcassidy2000/math/commit/9f9b3676bda26dc25cffd5bdec8fb8daafe3d4eb) distinguishes a projected carrier from its preimage; an unresolved same-cell collision is explicitly charged instead of being declared absent.
