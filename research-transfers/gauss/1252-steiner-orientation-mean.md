# Transfer 1252 — All Steiner orientation cubes have the same asymptotic mean Hamilton ratio e

Source: https://github.com/eliottcassidy2000/math/commit/5e49d9162dbe31cdde77f89e7192572a094316d7 (Opus March22 S208), asks to exhaust all AG(2,3) orientations after noting extra cycles. The complete affine nine-site orientation cube has 4096 masks and maximal H=3333 (288 masks), not 3159. Thus that one orientation did not establish the maximum in the cube. Compared to reported unrestricted H≥3357, no affine orientation attains it.

Finite replay: encode F3² by digit pairs 0,...,8; each unordered pair lies on the unique line {x,y,−x−y}. Enumerate all 12 line directions independently and count paths by subset-end DP as in 1250. Exact blocks and histogram:
```
[[0,1,2],[0,3,6],[0,4,8],[0,5,7],[1,3,8],[1,4,7],[1,5,6],[2,3,7],[2,4,6],[2,5,8],[3,4,5],[6,7,8]]
{"3159":64,"3243":288,"3255":576,"3275":864,"3281":864,"3299":864,"3303":288,"3333":288}
```
mask22 attains3333; the mean is3280.5. At Fano mean173.25 (1250). Both ensembles are regular but their actual Hamilton distributions are not identical. And for an arbitrary STS orientation, ALL cyclic triples number n(n²−1)/24 by regularity, distinct from the n(n−1)/6 designated blocks.

## New uniform asymptotic theorem
For ANY sequence of Steiner triple systems on n vertices with n→∞, orient its blocks independently fairly as directed cycles. Then

    E H / [n!/2^(n−1)] → e,

uniformly over the STS. The local causal correlation on an edge-disjoint triangle decomposition yields the same limit constant as the regular quasirandom ratio by a wholly elementary counting argument.

Proof. Fix a permutation π of the vertices. Let B(π) count consecutive triples (π_i,π_{i+1},π_{i+2}) that are designated blocks. A Hamilton path requests n−1 oriented edges. Within a given block it can use at most two edges and if it uses two, they are consecutive (any two edges of one triangle meet; the path visits each vertex once). Such two adjacent edges are consistent with exactly one cyclic orientation of their block. Every block touched once likewise fixes one orientation. Untouched blocks free. Therefore Pr(π is a directed Hamilton path)=2^{−(n−1)+B(π)}. Summing gives exact ratio E_π 2^B.

For uniform π, B converges to Pois(1) and the exponential moment at 2 converges as well. Details: possible starting indices 1..n−2, two adjacent starts impossible by the unique block through a pair. For any fixed r, collections of r starts with nonoverlapping triples number (1+o(1))n^r/r!. For each such collection reveal its triples one by one. For each constraint choose two free distinct names and then their unique required third (by STS). After only O(r) exposed vertices, the probability the required third is already used is O(r/n), uniformly in all STS (for each forbidden third, any first name determines the second). Dividing by the remaining slot count gives probability (1+O_r(1/n))n^−r. Collections with touching triples (start difference2) number O_r(n^{r−1}); reveal from left to right, one already-known name may be shared but each third vertex still forced, giving O_r(n^−r). Thus E binom(B,r)→1/r! for fixed r.

Uniform domination: for r≤n/6 reveal at most 3r specified positions, left to right by triple, each new constraint forces its last vertex (and no previously fixed condition needs changing). Its conditional chance is at most 1/(n−3r)≤2/n; so E binom(B,r)≤binom(n,r)(2/n)^r≤2^r/r!. For the remaining r take r0=floor(n/6). B≤n/2, so E[2^B 1(B≥r0)]≤2^(n/2) E binom(B,r0)≤2^(n/2) 2^r0/r0!→0. Hence E2^B=Σ_r E binom(B,r)→Σ 1/r!=e, uniformly. No quasirandom spectral claim about an individual orientation is needed, and the mean asymptotic is not a maximum, variance, or local-limit theorem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5c8edd32f63b42a394eb23c77f8417ccd3088fc6 — kind-pasteur-2026-03-05-S13: hard-core model and statistical physics web research
- https://github.com/eliottcassidy2000/math/commit/90e33b1dab3048d52136580ce4463138fd6fa763 — codex-2026-06-05-S657: add missed frontier atlas
- https://github.com/eliottcassidy2000/math/commit/4b9a78beadaca92f00d7164f70ca9049b30b7400 — klein-2026-07-07-S167: TWO AUDITS (HYP-4911) -- unsigned uniform head bound DEAD (A(P) table exact, max 10.95 at hard core => mu >= 0.997 demanded; coupling = signed cancellation); no-separated-cherry class = 3990/4000 but mu ~ 1.0 (unproved region easiest in truth); cherry books absorb zero clustered triples; the honest LRC(14) remaining-work ledger; results + INDEX + log

The infinite ternary cycle decomposition of 1248 and the peer's unique-four-cycle rule retain the binding local incidence. Here it is the designated consecutive triple, not any cyclic triple, that removes one independent orientation constraint. 
