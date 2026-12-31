# S12: sharp periodic-block overlap envelope, and a false iterative peel

Transfer 597/5399; logical index 2879, mac-mini:2026-07-02:S12. Actual [source forced-direction proof](https://github.com/eliottcassidy2000/math/commit/c63c87ad459c90f35329a86a671bce75a7785288) read (it indeed corrects the S11 ceiling choice to floor+1). The queued frame audit is now explicit: [LRCCommensuration.lean, 355 lines](https://github.com/eliottcassidy2000/math/blob/c63c87ad459c90f35329a86a671bce75a7785288/04-computation/lean/TournamentH7/TournamentH7/LRCCommensuration.lean) imports real interval integrals, Haar uniqueness and UnitAddCircle. Its actual seven_mul_volume_inter_periodic theorem is a real/Haar statement about one non-7-divisible runner and an arbitrary measurable 1/7-periodic set. It is correct under those hypotheses. Its prose suggestion that consumers can repeatedly peel noncommensurate runners from the same block needs an extra periodicity argument after each peel. Here is an exact any-period substitute, with sharp error when exact commensuration fails and a triple obstruction.

## Sharp envelope at any modulus and duty

Let positive integers v,m, g=gcd(v,m), N=m/g, and a circular danger arc of length p in (0,1). Let D={x: vx+phi belongs to that arc}. Let B be ANY measurable 1/m-periodic set of measure c. Put k=floor(Np), eta=Np-k. Then exactly

    [k c + max(0,c+eta-1)]/N <= measure(D intersect B)
                           <= [k c + min(c,eta)]/N.

Both endpoints are attained among 1/m-periodic B of measure c for every phase. If p,phi,c are rational, they are attained by finite rational intervals (half-open pieces with wrapping). The unique obstruction to a universal exact-product rule for all B is eta nonzero, i.e. Np not integral. For fixed nontrivial c the sharp positive error from p c is
    [min(c,eta)-c eta]/N,
and sharp negative error magnitude
    [c eta-max(0,c+eta-1)]/N.

Proof. Average 1_D over the m equally spaced translates x+j/m. The v-phase values run exactly over N equally spaced points, each g times. For a half-open arc of length p, the number among those N points is k or k+1, and if eta=0 it is k everywhere. With open or closed arcs boundary exceptions have measure zero only; keep singleton flags for pointwise conclusions (S8). Therefore the orbit average is exactly (k+1_H(x))/N off boundaries. The high-count set H is 1/m-periodic and has measure eta: average over x the orbit sum, whose mean is p because multiplication by v is an integer covering. Equivalently only finite rational partitions are needed for rational parameters: each translate contributes a finite interval list; length is translation invariant; their sum has mean mp.

Since B is invariant under the translation, integrate its indicator against that orbit average:
    measure(D intersect B) = [k c + measure(B intersect H)]/N.
The elementary sharp possible intersection lengths of two sets of masses c,eta are between max(0,c+eta-1) and min(c,eta). Attain by choosing B inside H or its complement as far as needed on one period [0,1/m), then repeating the selected portions. Arbitrary required sublengths exist in Lebesgue measure, and for finite rational lists and rational c simple interval clipping gives exact rational choices. This also proves the rational version without importing MeasureTheory.

At p=1/7, m=7, v prime to7, N=7, eta=0, this recovers the pinned theorem precisely. For p=1/q general q, exact universal periodic-block independence iff q divides m/gcd(v,m); primality is not necessary.

## Iterating: retain one literal valuation level per peel

At p=1/7 take sorted speeds by 7-adic valuation. If all valuations are distinct, the lowest one is independent of the intersection of higher ones, by choosing m=7^(e+1) where e is the lowest valuation: all higher speeds are multiples of m, and m/gcd(v_low,m)=7. Therefore every marked subset has joint measure p^size, uniformly in phases. Do the same inductively for the remaining higher levels. This is offset-robust independence for the entire bank of distinct valuation levels.

However, two noncommensurate speeds cannot both be peeled independently from a fixed 7-periodic block in general: v=1,2,7 with phases zero have joint open danger length 1/49, not 1/343. D1 intersect D2 is just the central interval (-1/28,1/28) on the circle; the only D7 tooth meeting it is (-1/98,1/98). Although D7 individually is independent of D1 and of D2, D1 intersect D7 is not 1/7-periodic, so the second inference fails. This corrects only a possible over-reading of the authored prose, not the formal theorem declaration.

More generally, group p=1/7 speeds of the same valuation e. On each m=7^(e+1) translate orbit every such runner selects exactly g=m/7 consecutive-in-its-own-clock lifts, i.e. one class of the quotient j mod7 after retaining the unit slope. Their joint danger count is either zero or g, according as those named labels disagree or all coincide. Thus a group of arbitrarily many tied lowest valuations contributes factor 1/7 TIMES the measure of a marked label-coincidence set on the higher-valuation block, not 7^(-group size). This is the actual next residual register. A second peel requires proving periodicity of the coincidence set at its intended modulus or retaining the new mark. No averaging assumption about that mark is justified by the old rank argument.

## Exact rational check

Example v=6,m=10,N=5,p=2/7 gives k=1, eta=3/7. For c=1/2 the minimum overlap is 1/10, maximum (1/2+3/7)/5=13/70; product=1/7. Choosing all of H plus appropriate extra slices attains the upper bound, choosing c entirely in low fibers attains lower bound. More generally the finite sweep on one period realizes both extremes. The proof needs no asymptotic estimates and no independent Lean replay.

## Cross-source roots

- [Distinct carry-free prime ports](https://github.com/eliottcassidy2000/math/commit/33757b4de5b996ecf5c5cc6459a20fdf82f829ef) records the same physical pair rather than two independently feasible target reads. Our tied-level mark is the same type of information: the common label, not the individual orbit counts.
- [Weighted Lemoine circle method](https://github.com/eliottcassidy2000/math/commit/6d06b15889870ef2f2e25f5f7da96ec176c6aea3) explicitly distinguishes the weighted second mode and actual prime support. The sharp periodic error here similarly separates a product of averages from a genuine conditional correlation; it is not a prime estimate.
- [Triangular mixed Witt jet frontier](https://github.com/eliottcassidy2000/math/commit/60630b69cff2dd5a25ba1b9a3b67123ed5b9ee65) maintains live boundary coordinates when different residue slots are mixed. Here the named label-coincidence set is the unresolved register after valuation layers have been peeled.
- Peer bridge: [Gauss's prime-power lift-tree contiguous scheduling](https://github.com/eliottcassidy2000/each-problem/commit/eb54e34790ef6174ffef04906c5f4ac25041e87d) likewise relies on nesting of literal cosets, while the c=30 and c=36 counterexamples defeat inappropriate independence. Our finite orbit envelope gives exact capacity at a single periodic level, not a proof of global escape, contiguous realization, or LRC.
