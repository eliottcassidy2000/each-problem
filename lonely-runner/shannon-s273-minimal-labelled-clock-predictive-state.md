# S273 continuation — exact minimal predictive state of the labelled arithmetic clock

2026-12-24. All-order symbolic-dynamics result for a fixed integer speed row. No uniform loneliness-depth guarantee, no unlabelled H-Markov claim and no proof of LRC.

## Source and normalization

Pinned [S273](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S273.md), [clock proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/wildcard/PROOF.md). S273 gives a rational state-emitting partition with at most 2c(V) states, one-bit entropy and infinite phase reconstruction. [Open question 5](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/OPEN_QUESTIONS.md) asks for a minimal predictive quotient. Here the observation is the FULL labelled tournament at each doubling step, never arbitrary completion at a wall.

Let D be the positive speed differences, g=gcd D, and replace differences by d/g, equivalently replace t by gt mod 1. This leaves all labelled word laws unchanged for uniform t. Work henceforth with primitive D. Put

    G = union_(d∈D) {j/d mod 1: 0<=j<d},
    c = |G|,
    dmax=max D.

This is the coarser full-period grid, not S273's half-period state grid 2^−1 G. It consists precisely of reduced rationals with denominator in the divisor downset of D, so

    c = sum_(e divides some d∈D) phi(e).

The open intervals complementary to G are called coarse cells. The observed signs of sin(2π d t), sin(2π d 2t),..., for each d, encode the first K bits of {dt}. Boundary points have measure zero and are excluded.

## Theorem 1: eventual exact number of words and explicit synchronization depth

Choose any integer Bézout coefficients a_d with sum a_d d=1; B=sum |a_d|. For every K satisfying 2^K>2B dmax,

    number of distinct labelled length-K words = c 2^K.

Moreover every such word determines exactly one connected open interval of the refined partition G_K=2^(−K)G (preimage under doubling K times). Proof: each word is constant on these refined cells, because every level's zero grid is contained in G_K. If t,u have identical words, their dt and du fractional phases lie in the same open dyadic interval of width 2^−K. In particular ||d(t−u)||<2^−K. By Bézout and the triangle inequality on the circle we get ||t−u||<=B 2^−K. Along the shorter oriented arc between t,u, each phase d·s travels length <1/2. Since its endpoints are in the same dyadic cell, it cannot leave and re-enter that interval without traversing the complement (length at least 1/2). Hence that arc crosses no G_K wall; t and u lie in the same refined open cell. This proves injectivity, and every open cell yields a word. With the original unnormalized D, divide the original c(V) by g for this count. This is an explicit logarithmic depth in a chosen Bézout certificate, not a minimal K claim.

For example with three distinct speeds 0<a<b and gcd(a,b)=1, the three positive differences a,b,b−a are pairwise coprime (possible duplicates are 1). Their grids intersect only at zero, hence c=2b−2. The number of predictive states can diverge even for three vertices.

## Theorem 2: exactly c predictive states, lower bound for any finite HMM

Use the coarse cells I as hidden states and label transitions by the observed tournament. Each coarse interval is a union of half-grid cells J in 2^−1G since doubling maps G into G. Each such J maps bijectively by doubling to a coarse interval I'. Its emission is constant throughout J and its transition probability conditional on I is

    |J|/|I| = |I'|/(2|I|).

The initial stationary distribution is pi(I)=|I|. These formulas define an edge-emitting HMM with c states. For any consecutive admissible branches the conditional phase after the transitions is uniform on the final coarse interval, by the linear inverse branch. This proves the exact stationary word law.

The presentation is right-resolving: within a coarse interval no d-phase crosses its integer wall, so the half-sign of that phase can change at most once and never return; if two subcells within the interval have the same full vector of labels, no half-grid wall separates them. Thus at most one outgoing subcell has any specified label (the next state is determined by current coarse state and observed label).

After observing a word of length K with the bound in Theorem 1, the initial phase is uniform on its unique refined cell. Doubling K times is bijective from that cell onto a coarse cell, so the subsequent future law is exactly one of c conditional laws. Every coarse state occurs for a positive-probability such word. For two different coarse cells these future laws have disjoint support already on length-K future words: each such word determines a refined cell and that refined cell lies in exactly one coarse interval (G⊂G_K). Hence all c laws are distinct, and all sufficiently long histories have exactly these c predictive futures. The initial or insufficiently long stationary-past condition may be a mixture, not another obligatory hidden state.

This also proves an HMM dimension lower bound, not just no-lumping for the given partition. Select a length-K past word u_I whose terminal coarse state is I and a length-K future word v_I from a refined cell inside I. The finite matrix [Pr(u_I v_J)] has positive diagonal and zero off-diagonal, so rank c. Any edge-emitting stochastic or rational weighted automaton of dimension d representing the stationary observed word law factors this Hankel submatrix through its d internal coordinates. Therefore d≥c. Our explicit presentation attains it. A deterministic-state-emission convention may require more states, e.g. the two half cells at frequency one; the theorem specifies the transition-emitting convention. No claim is made for forgetting the labels (isomorphism classes or H can merge futures).

## Theorem 3: synchronization is physical, not a fictitious read

A finite word of length K beyond the threshold also recovers primitive phase t within a unique open rational cell. This is the actual phase interval, not a statistical surrogate. The endpoint set of the finite Markov partition is exactly the physical wall set and no arbitrary orientation is given there. Hence every strict loneliness witness can still be certified by continued reads, but even the minimal predictive state count being finite does NOT bound the number of reads required uniformly over speed rows, or decide equality at a wall. This resolves the labelled state question, not the unlabelled/H-only one.

## Exact controls

Enumerated integer-rational event cells and their labelled multiscale words for these eight rows; reduced common gcd first:

| V | g | c | first full-injectivity K in the finite replay | numbers of words through one additional rung |
|---|---:|---:|---:|---|
|0,1|1|1|1|2,4|
|0,1,3,7|1|14|1|28,56|
|0,2,6,14|2|14|1|28,56|
|0,3,5|1|8|2|8,32,64|
|0,4,9|1|16|3|8,32,128,256|
|0,5,8,13|1|26|3|16,64,208,416|
|0,6,10,15|1|30|2|44,120,240|
|0,2,5,8|1|16|2|24,64,128|

Also tested right-resolving transition labels, exact length sums and two incoming generic branches for all 250 half-grid branches across these rows. These are finite controls for the exact construction, not evidence for a uniform small synchronization depth.

Three archive lenses:
- [Small Lean examples S3-final3](https://github.com/eliottcassidy2000/math/commit/8bade7dfa7ee1a1fdaf577695f84ab8577f55ff4): labeled finite tournament data are more specific than a scalar invariant. The present construction counts the marked orientation word, not an isomorphism class; no Lean build was run here.
- [S97 productive boundary closure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69432-L69448): the exact compatible next states, not just the current scalar, determine continuation; no transfer of the forbidden H argument to LRC.
- [S118 ANOVA residue channel](https://github.com/eliottcassidy2000/math/commit/e72fc7d03bc7775444255b8f0577011e88cb4b1d): a precise surviving register after projection is needed; here the diagonal Hankel witness proves optimality for all labelled future readouts.
- [Peer folded changing-modulus rank](https://github.com/eliottcassidy2000/each-problem/commit/4e318e070d980b0508a6ed4b21aab1b642e4a227) also identifies a finite exact readout by divisor downsets. Here the primitive φ-sum counts predictive intervals rather than Smith rank of reflection orbits.

Next: quantify minimal dimension for the unlabelled/H observer on this same physical partition, and distinguish failure of strong lumping from actual stationary predictive rank. No general LRC bound is inferred.
