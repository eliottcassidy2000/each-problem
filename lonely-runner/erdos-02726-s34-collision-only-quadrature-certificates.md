# Collision-only quadrature certificates for circular gap surplus

30 December 2026. Named chronological transfer 444/5399, logical index 2726, kind-pasteur 2026-07-01 S34 at [24fc75b2](https://github.com/eliottcassidy2000/math/commit/24fc75b20308af0721a0829d241741fbbdf1e047). I read the entire 139-line [LRCGapSurplusLedger.lean](https://github.com/eliottcassidy2000/math/blob/24fc75b20308af0721a0829d241741fbbdf1e047/04-computation/lean/TournamentH7/TournamentH7/LRCGapSurplusLedger.lean), including the twelve tabulated patterns, translated AP check, and explicit LedgerBridge hypothesis. The Lean file computes rational midpoint sums and checks the listed rows; it does not itself prove the integral bridge or universal pattern minimization. The previous [S33 joint-core audit](https://github.com/eliottcassidy2000/each-problem/commit/b72a51f53585eb0f2fc290a1d2ce33a0e85c24fe) also distinguishes free from restricted phase mass.

## Theorem (collision-only lower certificate)

For any nonempty finite distinct integer set U and 0<w<1, set F(x)=sum (g-w)_+ over the circular gaps of the phases {u x}:u in U. Let A be its integral over [0,1]. Let m range over the positive pairwise differences with multiplicity, and define
```
M_Q = (1/Q) sum_(j=0..Q-1) F((j+1/2)/Q)
T_Q = (1/Q) sum_(j=0..Q-1) F(j/Q)
g_m=gcd(m,Q), l_m=m/g_m,
c_l=2 if l even, -1 if l odd.
```
Then for every positive integer Q,
```
M_Q - sum_m (m^2+c_(l_m) g_m^2)/(12Q^2) <= A
A <= T_Q + sum_m (m^2-g_m^2)/(6Q^2).
```
No threshold roots need be enumerated. The errors depend on gcd residues and the quadratic spread sum: sum_m m^2 = |U| sum u^2 - (sum u)^2. The result is for the free-target section measure, not the full Lonely Runner conjecture. If U has one element the sums vanish.

More strongly, the rational grid consisting ONLY of the points j/m plus 0,1 (or a refinement) gives uncorrected midpoint lower and trapezoid upper bounds. Both remain valid after cutting the grid by endpoints of an arbitrary finite union of integration intervals E. Thus the same collision-only scheme applies to the physically restricted J in the S33 audit. The refined grid need not contain any gap-equals-w event; it is not an exact quadrature unless those kinks are accounted for.

## Proof

View F as the uncovered length of the union of moving circular intervals of length w centered at the named phases. This proves continuity even at collisions and at the chosen zero cut. The original source's breakpoint list (collisions and ±w events) is complete: between such events circular successor gaps are affine, including wraparound by an integer, so every positive part is affine. This proves the paper integral bridge via finite midpoint exactness on the full grid; no Lean replay is claimed here.

On a collision-free interval the circular order is fixed even if the cut at zero moves; gaps are affine and their positive parts convex. Jensen gives the midpoint and secant bounds on collision-refined cells, including physically clipped cells.

The only negative slope jumps of F can be at collisions. At a collision time t, group labels with the same circular phase. A group C with slopes u_i has spread R_C=max u_i-min u_i. Before crossing its first endpoint has largest slope and last has smallest; after crossing their roles reverse. Internal gaps are zero in a neighborhood of t (w>0). Each of the two external gap slopes decreases by R_C due to that group. If the external gap is already positive above w, this gives the corresponding negative contribution. If it is below w, it contributes nothing; if exactly w, the jump of its positive part is max(s_right,0)-min(s_left,0)>=0. When all phases coincide use the single external wrap gap; it has total slope decrease 2R_C. Consequently the magnitude of the negative part of the total jump J_t is at most 2 sum_C R_C <= 2 sum_{m:mt integral} m. Multiple simultaneous collisions are covered without double-counting any required cancellation.

For a continuous piecewise-linear function, on any uniform cell of length 1/Q, subtract its affine part and express the remaining function as a sum of hinge functions J_t(x-t)_+. The midpoint error (integral minus quadrature) for a hinge is J_t min(r,1-r)^2/(2Q^2); the trapezoid error (quadrature minus integral) is J_t r(1-r)/(2Q^2), where r={Qt}. Summing all cells gives two **exact** signed formulas. At grid endpoints both kernels are zero. Discard positive jump contributions for the lower/upper certificates above; charge negative ones to the collision pairs only. The residues {Qj/m} for 0<=j<m consist of l equally spaced points, each g times. Their two elementary quadratic sums are
```
sum_(r=0..l-1) min(r/l,1-r/l)^2 = (l^2+c_l)/(12l)
sum_(r=0..l-1) (r/l)(1-r/l) = (l^2-1)/(6l).
```
Multiply by g, the pair charge 2m, and 1/(2Q^2). This gives precisely the asserted corrections. A common grid denominator that resolves collisions annihilates both corrections even if it misses threshold events.

## Exact replay

BigInt reduced rational arithmetic, U subsets of {0,...,8} containing 0, with at least two elements (255). For each U generate the full breakpoint list j/m,(7j±1)/(7m) mod 1 for w=1/7. Evaluate F at endpoints, compute exact integral by linear trapezoids, compute all one-sided slopes and jumps, and verify every negative jump has an actual collision and satisfies the pair-charge bound. For Q=1..24 compute midpoint, trapezoid, both signed hinge sums and both closed gcd corrections; 6,120 Q/pattern certificates and 3,584 negative-jump checks passed. The 255 collision-only refinements also bracketed the exact integral. Examples:
* U={0,1}: A=36/49, collision-only lower 5/7, upper 6/7.
* U={0,1,2}: A=61/98, lower 4/7, upper 11/14.
* U={0,...,8}: A=1088/5145, lower 61393/352800, upper 431/1470.
Replay recipe: rational sort phases, sum max(g-1/7,0), deduplicate rational breakpoints; slope=(F(right)-F(left))/(right-left); jump=next slope minus previous (periodic). The signed hinge identities and collision bound above specify all comparisons without numeric tolerance.

## Cross-source structure and remaining burden

- [Fixed ordinary predecessor distances](https://github.com/eliottcassidy2000/math/commit/8ea158c6390a49d667a430eb8957418519bde9fc): the Type II numerator period is encoded by gcd of a physical modulus with named predecessor distances. Here the identical operation compresses all alias copies of a collision to gcd(Q,m), rather than retaining the entire grid alphabet.
- [Signed neutral forest decomposition](https://github.com/eliottcassidy2000/math/commit/34c151531c6fd698d51c0199bfd3745a600a3fd6): binary projection can forget exact signs; likewise positive and negative slope jumps have genuinely different effects and a bare count of kinks is not the certificate.
- [Polynomial Pollock four-run](https://github.com/eliottcassidy2000/math/commit/d04e2df7303383763f10870c42d265967b770203): its pair-center decomposition keeps the quadratic spread after the signed cubic constraint. Here sum of squared pair differences similarly rewrites as a centered square norm; this is an algebraic analogy, not a Pollock representation theorem.
- The peer's [GLn original-tile/anchored forest tariff](https://github.com/eliottcassidy2000/each-problem/commit/33c32ef8e22fc52b700a18c57282977174db2e29) replaces a generic alphabet surcharge by one priced on the original physical contacts. This collision-only quadrature uses the same methodological separation: it prices only negative jumps on named pair collisions, not every potential threshold or artificial cut. The two proofs are different.

A natural next step is to choose Q by gcd alignment and certify many physical restricted patterns with one shared grid instead of enumerating every gap threshold. A finite grid alone still cannot establish positive mass for arbitrary integer runner sets without an independent lower margin. No full LRC proof, and no claim of compiling Lean.
