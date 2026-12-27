# Pass 1097 — Hamilton-weighted Burnside has a negative leading symmetry correction

Source [Kind-Pasteur March 22 S20bp](https://github.com/eliottcassidy2000/math/commit/9a2633098bfa25aa755f08aaf2d49b5a16d1af49), manifest index 833/raw 834. The source correctly identifies that counting 2^pair-orbits for all permutations gives unlabeled graphs, not tournaments; it incorrectly suspects a larger group. The group is still S_n. The action on binary arc bits includes signs and is not the unsigned permutation of unordered pairs.

For a permutation σ, an ordinary fixed tournament exists iff every vertex-cycle length is odd. An even vertex cycle swaps the endpoints of its diameter pair after half a turn and so cannot preserve its orientation; odd cycle lengths have no such reversal. When admissible, Fix(σ)=2^o where o=Σ floor(l_i/2)+Σ_(i<j) gcd(l_i,l_j). For an anti-automorphism σ with σ(T)=T^op, admissibility instead requires at most one fixed vertex and all remaining cycles of length 2 mod4. Indeed the diameter orbit has half-length l/2 and reverses its endpoints, requiring an odd alternating length. Within odd cycles of length>1 there is an odd orbit without a swap, and between two fixed vertices the pair is fixed without a swap; both are inadmissible. Cross orbits involving an even cycle have even length and no endpoint reversal. Each admissible unordered orbit still has one free bit. Ordinary Burnside therefore gives 1,1,2,4,12,56,456 at n=1,..,7, with no extra group. Self-converse classes are counted by the anti fixed sum divided by n!: the global converse itself has no literal fixed labeled tournament for n≥2. The skew-linear arc-coordinate representation is ∧² of the natural permutation representation, whereas the unsigned pair representation has a different character.

The [archived ordinary asymptotic](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/hardy-crypto-note-131-a000568-asymptotic-marked-burnside-correction.md) already proves the raw count and a total-variation expansion for bounded marked laws. The new result reads the **unbounded Hamilton weight** explicitly and gives its signed leading correction.

## 1. One cyclic module, all orders

For uniform labeled tournaments let μ_n=n!/2^(n−1) be the expected Hamilton-path count, by counting the n! ordered paths. Fix a permutation with one odd cycle of length l≥3 and F=n−l fixed vertices. Conditional on being fixed by it, the cyclic l-module has a uniformly chosen circulant tournament; arcs from every external vertex to the entire module agree; all remaining arc-orbit bits are independent fair bits.

Let P_r denote the average number of ordered path covers of the internal l-site circulant by r nonempty directed paths, i.e. an ordered permutation of its sites split into r directed runs. With binomial coefficients zero when the gap budget is infeasible, the exact conditional mean is
```
E[H | l-cycle] = F! Σ_(r=1..l) P_r binom(F−r+2,r) 2^(−F−r+1).
```
Proof: every Hamilton path has r maximal runs of module vertices. Between consecutive runs there must be at least two external vertices: a single external vertex would need opposite directions to the same module, impossible. The two outer gaps can be empty. The placements of the ordered external vertices in these r+1 gaps number binom(F−2(r−1)+r,r), and their order has F! choices. For every legal arrangement all external path edges use distinct independent orientation bits; their number is n−1−(l−r)=F+r−1. Multiply by the internal path-cover count and average. This is an actual run budget, not an invariant character fit.

In particular l=3 has P=(3,6,6). Simplifying gives, for n≥4,
```
R3(n) := E[H|3-cycle]/μ_n = 1−(n−3)(n−4)/binom(n,3).
```
At n=3 the ratio is 2. Thus the dominant nonrigid class is *less* Hamilton-rich on average for every n≥5. For l=5 the run bank is exactly (15,90,210,240,120) in every one of the four allowed internal orientations. This gives an exact R5(n) for all n≥5 via the same formula.

## 2. The 3+3 Burnside rung has a two-index ledger

For two disjoint 3-cycles in σ, the six marked sites need not be two independent modules: the three cross-arc orbits carry a shared rotation register. There are exactly 32 internal orientations fixed by σ (one direction bit per triple, three cross bits).

For each ordered path-cover of these six sites, put r for its number of runs and L for the minimum external gap budget. Between consecutive runs whose boundary marked vertices belong to the SAME σ-cycle, the gap must have size ≥2; for different cycles ≥1 suffices. Each allowed external path uses distinct orbit bits, including the case of a single external vertex with different-sided cycle marks. Let B_(r,L) be the expected number of internal path covers of this type over the 32 orientations. Direct enumeration of the 720 permutations and 32 cut masks on each of 32 orientations gives:
```
r=1: L0:36
r=2: L1:189, L2:99
r=3: L2:369, L3:504, L4:135
r=4: L3:414, L4:792, L5:576, L6:90
r=5: L4:252, L5:576, L6:648, L7:288, L8:36
r=6: L5:72, L6:144, L7:288, L8:144, L9:72.
```
Then for F=n−6 the exact expectation is F! Σ B_(r,L) binom(F−L+r,r)2^(−F−r+1). This is R33(n) after division by μ_n. The derivation is the preceding gap proof with individual same-cycle marks retained. It generalizes to any fixed support: enumerate its finite orbit-constrained orientations and ordered run covers, recording r and the minimum gap budget L according to whether adjacent marked run endpoints are in the same σ-cycle. No bounded-support polynomial extrapolation is needed.

## 3. Weighted A000568 asymptotic

Write A_n for the number of ordinary unlabeled tournament classes, and let U_n be the average H over those classes, each class counted once. For each permitted σ let w_σ=2^(−loss(σ)), loss being the deficit of pair-orbit freedoms relative to E=binom(n,2). Weighted Burnside (sum H over each orbit equals orbit size times its common H) gives
```
U_n/μ_n = [Σσ w_σ R_σ]/[Σσ w_σ].
```
The relevant aggregate weights from the prior ordinary Burnside calculation are
```
w3=2 binom(n,3) 2^(−2n+4)
w33=40 binom(n,6) 2^(−4n+14)
w5=24 binom(n,5) 2^(−4n+12).
```
Control the unbounded observable rather than using total variation blindly: if σ moves s vertices, every specified Hamilton path contains at least n−1−2s fixed-to-fixed edges; they use distinct independent bits. Hence R_σ≤2^(2s) (also valid when the lower bound on fixed-fixed edges is negative). For bounded s this costs only a constant; for unbounded s it multiplies the support estimate in Hardy's marked Burnside proof by 4^s, still summable. Explicitly the loss is at least s(n−1)/3, so for s≥21 the large-support contribution is at most Σ_(s≥21)(4n·2^(−(n−1)/3))^s=O(n^21 2^(−7n)), negligible compared with the bounded-support defect-six term O(n^9 2^(−6n)). For s≤20 use the exact loss d n−O(1) with d even; defect6 has support≤9. The same estimate without 4^s applies to the denominator. Therefore
```
U_n/μ_n =
 [1+w3 R3(n)+w33 R33(n)+w5 R5(n)+O(n^9 2^(−6n))]
 /
 [1+w3+w33+w5+O(n^9 2^(−6n))].
```
The first nontrivial correction simplifies to
```
U_n/μ_n = 1−2(n−3)(n−4)·2^(−2n+4) + O(n^6 2^(−4n)).
```
Thus uniform unlabelled sampling **reduces** the mean Hamilton count by this relative amount, eventually strictly. The n³ orbit-tilt weight cancels to n² for this specific observable, because the two-defect cyclic module's relative Hamilton deficit is Θ(1/n). This connects A000568 to the named path run structure; it is not obtained merely by knowing A000568 or H invariance.

## Exact finite check

For a single fixed 3-cycle enumerate all fixed orientations n=3..8 (counts 2,4,16,128,2048,65536; totals 67,734). Compute H using subset DP on each full board. The conditional means are respectively 3,3,6,15.75,51.75,202.5; all agree with the exact R3. For l=5 enumerate its four internal orientations ×120 permutations ×16 cut masks to recover P_r. For 3+3 enumerate the independent 5-bit internal table ×720 permutations ×32 cut masks, accumulating by (r,L). Independently enumerate whole fixed boards for l=5 at n=5..8 (4,8,32,256 boards) and for 3+3 at n=6..8 (32,128,1024). Direct DP means (15,15,45,146.25) and (36,83.25,266.625) agree. No asymptotic simulation used.

Three archive lenses:
- [Marked Burnside spectral correction](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/hardy-crypto-note-131-a000568-asymptotic-marked-burnside-correction.md): the rigorous orbit-weight ladder and support deficit.
- [Pinned-reader Poisson orbit tilt](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/05-knowledge/results/a000568_pinned_reader_rigidity_poisson_and_orbit_tilt_20261211.md): rare rotations are named cyclic modules rather than generic size-bias noise.
- [Tournament orbit entropy and module census](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/euclid-crypto033-tournament-orbit-entropy-module-census.md): distinguishes a conditional local module from a uniform unlabelled law.

Peer's four- and five-input literal run banks use ordered path covers to certify exact physical gap two; here the gap bank governs a different, probabilistic question. Next: derive the Hamilton-weighted correction to the self-converse fraction, where the dominant reversing involution has a much larger support and the bounded-support expansion cannot be reused blindly. No global A000568 closed-form without partition arithmetic, nor Chan–Pak proof.
