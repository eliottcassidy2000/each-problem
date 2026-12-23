# S6037 — factorial floor, orbit-priced width budget

Source: [factorial floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_factorial_floor_20261118/README.md). The archive proves active transitive twin widths are at most L=floor(log2(X−1)) for Hamilton count H≤X; inactive widths may be replaced by one. Here is a strict refinement of its labeled quotient capacity, valid for all cores, even nonrigid ones.

## Theorem

Let C(d,L) count isomorphism classes of d-vertex tournaments with a named integer width in [1,L] at each vertex. Uniformly in L≥1,

C(d,L) = (2^{d(d−1)/2} L^d/d!)(1+O(d³ 2^{−d+1})).

Indeed Burnside over S_d. A fixing permutation must have all cycles odd: if it has an even cycle, its half-power reverses an antipodal pair, contradicting orientation. If the permutation moves k≥3 vertices then precisely binom(d−k,2) unordered pairs are fixed individually; every other pair orbit is odd of size at least three. Thus relative to identity its fixed-orientation count is at most 2^{−(2/3)(k(d−k)+binom(k,2))} ≤ 2^{−k(d−1)/3}. Its fixed-width assignments are L^{#cycles} ≤ L^d. At most d^k permutations move k names. Sum the geometric tail for k≥3, with ratio d·2^{−(d−1)/3}, to prove the stated uniform estimate. The identity gives the lower bound.

A quotient with widths produces a single H independent of labeling. Hence the number N_d(X) of counts ≤X represented by quotients of order at most d is at most Σ_{s≤d}C(s,L). For d→∞ the sum is (1+o(1))C(d,L): the ratio of identity terms at consecutive orders is s/(2^{s−1} L); uniform Burnside control bounds the whole earlier tail. This estimate counts possible presentations, not distinct H.

Write x=log2 X, and fix ε>0. For

d ≤ floor(√(2x) − ½ log2 x + 1 − log2 e − ε),

almost all odd targets ≤X require a larger core. In fact log2 N_d(X) ≤ x − ε√(2x)+O((log x)^2). To see this, Stirling gives log2 C = d²/2 + d(log2 L−log2 d+log2 e−1/2) − (1/2)log2(2πd)+o(1). Substitute d=√(2x)−½log2 x +1−log2 e−ε; log2 L=log2 x+O(1/x), log2 d=½log2 x+½+O(log x/√x). The d terms cancel exactly except −ε√(2x). Monotonicity takes care of rounding and smaller d. This is a second-order lower bound on the compressible core for a density-one set of odd integers, not proof that any target is missing from the unrestricted Chan–Pak spectrum. The upper-side threshold for presentations is equally sharp to constant order, but collisions of Hamilton counts can be enormous, so no matching representability claim follows.

## Cross-index

* Arithmetic braids II floor reciprocity: keep the exception register before taking the floor.
* Session25 named boundary signatures: falling factorials remove equality-class labels only when the action is accounted for.
* Tournament future boundary weighted carrier: width budget counts physical chains and their legal permutations.
* Weil's [Opus S1](https://github.com/eliottcassidy2000/each-problem/commit/40f6c395ada641061ad4135b291af5c9b3e77e2a) distinguishes orbit-weighted flip geometry from simple quotient geometry. Here orbit weighting likewise changes the second-order capacity threshold. His averaging over relabelings is parallel to this Burnside correction; neither enables a physical selector.
