# Transfer 1182 — the three distinct local radii of the tournament metagraph

Source [Opus S188](https://github.com/eliottcassidy2000/math/commit/aa2f9c875b609183ef46be068688acd2c18b5d6a). The archive correctly distinguishes total arc orbits from distinct neighbors, but confuses degree divided by the number of arc coordinates with ordinary graph density. Even if E~V binom(n,2)/2, ordinary density is at most binom(n,2)/(V−1), tending to zero. The corrected local geometric assertion is much stronger than degree saturation, and has three different exact radii.

Let Q be the labeled tournament cube, d_H its Hamming metric, π its orbit projection under vertex relabeling (or under vertex relabeling plus converse). The quotient metric is d([U],[V])=min_g d_H(U,gV): a cube walk projects, and every shortest quotient walk lifts stepwise from a chosen initial label. Define D(T)=min_{g≠1} d_H(T,gT).

## I. Three deterministic radii

If the minimum D is attained by a transposition and D=2m+1≥5, then the largest radii r for the following properties of the full labeled Hamming ball B(T,r) are exactly:
- injective vertex projection: m=(D−1)/2;
- isomorphism onto the induced subgraph of the corresponding quotient ball: m−1;
- preservation of **all ambient pair distances**: floor(D/4).

The three comparisons use the *whole* quotient metric; an induced isomorphism is not necessarily an ambient isometry.

Proof: for a collision between U,V in the ball, with U=gV and g≠1, D≤2r. For an extra quotient edge, D≤2r+1. For an ambient shortening, d_H(U,gV)≥D−2r while d_H(U,V)≤2r. This proves the sufficient ranges.

For sharpness let σ be a minimizing transposition. The support of T xor σT consists of the transposed central edge e and m two-edge σ-orbits; write this support as W. On a cube geodesic from T to σT choose its middle edge. Its two vertices project to a collision within radius m+1 after applying σ to the farther one; no tournament is σ-fixed because the central edge reverses.

For the induced-subgraph bound take A⊂W of size m, excluding e, with both sites of the first two-edge orbit, neither of the second, and one site of each remaining orbit. Put U=T xor A and V=σ(U xor {e}). Both are at distance m from T. They differ in four literal arcs but are adjacent in the quotient. They cannot project to the same vertex by the already established injectivity at radius m.

For ambient metric let r=floor(D/4)+1. Choose r sites A and r sites B from disjoint collections of two-edge orbits (possible because 2 ceil(r/2)≤m for m≥2). Set U=T xor A and V=T xor B. Their literal distance is 2r, but d_H(U,σV)=D−2r<2r. This proves all three exact maximal radii. The integer allocation was replayed for all m=2,...,10000 (9,999 cases).

## II. Typical full class, not just typical marked pair

For a uniform independently oriented tournament,
```
D(T) = n − (2+o_P(1)) sqrt(n log n)
```
and a transposition attains the minimum with probability tending to one. This holds both with and without converse in the group. Consequently the typical local injection radius is n/2−(1+o_P(1))sqrt(n log n), the induced radius is exactly one less, and the ambient-isometry radius is n/4−(1/2+o_P(1))sqrt(n log n).

Proof of the transposition bank: for fixed (a,b), its displacement is 1+2X with X~Bin(n−2,1/2). The 1 is the central arc, each other vertex contributes either zero or two reversed incident arcs. The probability of displacement at most n−c sqrt(n log n) is n^(−c²/2+o(1)); this follows by Stirling at the binomial endpoint and summing the moderate-deviation tail (the tail contains Θ(sqrt(n/log n)) terms of comparable mass). A union bound over binom(n,2) pairs excludes c>2. For c<2 the expected number N of qualifying pairs tends to infinity. The pair events are asymptotically multiplicatively independent, uniformly in distinct pairs: for disjoint pairs condition on all their four cross-arcs and their central edges, leaving two independent binomial sums of n−4 terms. For pairs sharing a vertex, condition on the internal triple, and at each outside vertex the two disagreement bits are independent uniform bits (compare each of two independent bits against the common third). This leaves independent binomial sums of n−3 terms. All conditioning shifts the thresholds and number of trials by at most O(1). In this moderate-deviation regime, removing O(1) trials or shifting by O(1) multiplies the tail by 1+o(1), as the ratio of adjacent probabilities in the contributing tail is 1+O(sqrt(log n/n)) and its effective width diverges. Thus E[N(N−1)]=(1+o(1))(EN)^2, giving N>0 with high probability by the second moment.

Exclude all other permutations at once. If σ moves k≥3 vertices, the number L of unordered pairs not setwise fixed is at least
`k(n−k)+binom(k,2)−floor(k/2) ≥ k(n/2−1)`.
Also L≥(3−o(1))n for k=3,4, and L≥(5/2−o(1))n for k≥5. Its displacement has expectation at least L/2 (every nonfixed pair compares two independent edge bits; any fixed-pair contribution is deterministic). Only L independent bits affect its nonconstant part and replacing any one changes the sum by at most 2. Bounded differences gives P(displacement≤n)≤exp(−(L/2−n)^2/(2L))≤exp(−c0 L) with an absolute c0>0 for large n. Summing n^k exp(−c0 k(n/2−1)) over k≥3 is o(1). For converse followed by σ, expectation is at least binom(n,2)/2−n/4 (only transposed vertex pairs can be deterministically matched; fixed vertices instead force disagreement). The same bounded-difference estimate on all binom(n,2) bits gives probability exp(−Ω(n²)) for distance≤n, uniformly over the n! permutations. Therefore no twisted permutation competes. Together these prove the claim.

Passing from uniform labeled tournaments to uniform ordinary or converse-merged classes does not change high-probability assertions here. In Burnside weighting let a(T) be the chosen group's stabilizer size. Uniform class sampling is the label measure biased by a(T), pushed to classes. The sum of nonidentity fixing probabilities is o(1) by the preceding bounds (for transpositions use P(D=0)=0), so E a(T)=1+o(1) and the two laws differ in total variation by o(1). This proof does not assume that sparse nontrivial stabilizers have comparable sizes.

## III. The entire typical chart can also stay strong

Distance to a non-strong labeled tournament is the minimum over nontrivial cuts of the smaller of the two directed cross-edge counts: nonstrong implies an all-forward SCC cut and conversely an all-forward cut destroys strong connectivity. A cut with a smaller side of size k has Bin(k(n−k),1/2) cross count. For k≥2 a union bound with the binomial Chernoff bound shows all such cuts need more than n/2 edits with high probability (k(n−k)≥2(n−2), and the exponential bound dominates n^k). For singleton cuts a union bound shows each direction requires at least n/2−0.9 sqrt(n log n) edits with high probability, since 2n exp(−2(0.9²+o(1))log n)→0. This radius exceeds the injection radius of II. Thus a typical center has its whole injective ball in strong boards, even in the converse-merged quotient. The strong induced-subgraph metric agrees with the local ambient-isometry statement on its smaller range: an actual shortest labeled path between vertices of B(T,r) can be chosen within B(T,r), first undoing their noncommon flips and then adding the others.

This establishes an isometric labeled cube *ball*, not a whole free-coordinate subcube of order binom(n−O(log n),2). The latter needs the separate anchor construction. No global Hamilton extremal or open conjecture follows.

Archive lenses:
- [S201 Schreier/moduli comparison](https://github.com/eliottcassidy2000/math/commit/f96cca4733de3f6775545effd32804a40350f9dc) suggests the quotient map, but a local chart is not a global density.
- [S243 edge orbit versus near automorphism](https://github.com/eliottcassidy2000/math/commit/e828e155366f53bd5aa2c817ff08ed9d57c5ac9b) identifies the central edge transport; its claimed factorial count itself needs correction, whereas the present argument uses literal displacement.
- [S307 higher Krawtchouk coordinates](https://github.com/eliottcassidy2000/math/commit/300d9e95537457f7c752582a76e918bf7348f60d) reads distance shells; the three radii say when those shells are no longer a valid global coordinate.
- [Riemann's strong anchored subcube](https://github.com/eliottcassidy2000/each-problem/commit/60c906602fb60d4efbb0aca1d924bea84f351ee8) supplies a complementary explicit large free-coordinate construction; no anchors are needed for the typical small-radius metric theorem.

Next: the binomial two-contact extreme may have a Poisson window, but overlapping higher collections of pairs (especially cycles) have dependent disagreements. A second moment is enough for the sharp leading constant, not for that limiting law.
