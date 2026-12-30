# Joint converse/complement fixation: signed arc orbits and the ordinary stabilizer

Follow the [four marginal cycle sectors](https://github.com/eliottcassidy2000/proven-conjectures/commit/ae9dcebf762292b2800da5f847e33ca443cc3145). Let X be binary labeled digraphs with a specified loop convention, G=S_n, R converse and K complement. Write J for the number of G-orbits of X fixed individually by R and K (not the number of orbits of their joint action). For each subgroup H≤G put
```
c(H)=Σ_{L≤H} μ(L,H)/|L|,
```
where μ is Möbius inversion on the subgroup lattice. Then the exact joint count is
```
J = (1/|G|) Σ_(σ,τ∈G) Σ_(H≤G) c(H) · |Fix(H, σR, τK)|.
```
Every fixed-set term uses only signed union-find on the ordered arcs. Ordinary generators of H identify arc bits with sign 0. The σR generator identifies a bit with its relabeled reverse, sign 0. The τK generator identifies the relabeled bit with its complement, sign 1. An inconsistent signed cycle gives zero; otherwise the contribution is 2^(number of arc components), with two choices for each component. For looped graphs use the same equations on loop bits. There is no commutation requirement on the two lifts: imposing one would miss genuine classes.

Proof: for a labeled object x with ordinary stabilizer A, each eligible twist has exactly |A| lifts, or none if its class is not fixed. The coefficient sum over H≤A is 1/|A| by inversion. Thus every labeled member of a joint-fixed orbit contributes |A|²/|A|=|A|; its orbit has size |G|/|A|, and division by |G| counts it once. The signed bit equations prove the fixed-set term, including for a nonsplit action. This is an exact all-order algorithm using the joint action, not a cycle-type-only closed form nor a proposed asymptotically fast computation.

## Concrete replay without enumerating the subgroup lattice

Enumerate conjugacy types of a complementing permutation (all cycles even, at most one singleton for loopless). For one representative of each type, an ordered arc orbit must be even and has the two alternating assignments. Deduplicate the resulting graphs by their ordinary labeled orbits. A class contributes precisely when reverse is among those relabelings as well. Separately test whether it has commuting involutive lifts of both twist generators (allow the identity relabeling). That is exactly whether the marked stabilizer extension admits a Klein-four section. Results:
```
loopless n       1  2  3  4   5   6
joint-fixed      1  1  2  4  12  20
split lifts      1  1  2  2   8  12
looped n         1  2  3  4   5   6
joint-fixed      0  0  0  4   0   0
split lifts      0  0  0  0   0   0
```
The n≤6 loopless replay scanned 33,056 alternating masks at n=6, among which the ordinary self-complementary count is 720 as in the marginal table. Looped n=6 follows without a scan from the zero reverse-complement marginal: a class fixed by both must be fixed by their product. The bidirected four-vertex path is a small nonsplit example: it is literally converse invariant and is isomorphic to its complement, but no complementing involution exists (it would have a 2-cycle whose unordered pair is fixed, demanding that its edge equal its complement).

Three archive comparisons: [Paley cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) motivates retaining actual generated orbits rather than one marginal; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) suggests explicitly naming the information lost by separate probes; [normalized flipped-board cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) distinguishes a genuine common lift from two unrelated change-of-frame witnesses.
