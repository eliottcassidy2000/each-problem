# Transfer 892 — The flip-metagraph diameter is quadratic, not linear

Source: https://github.com/eliottcassidy2000/math/commit/b2643b15447707fc984f51151eff6b39d2ad5c3e (S90di), whose session letter extrapolates diameter n-2 from n<=5. The correct asymptotic follows from the physical edit metric before quotienting.

For any two n-site tournaments T,U, the distance between their ordinary classes in the arc-flip graph equals min_pi d_H(T,pi U), where d_H counts different oriented pairs. One inequality comes from projecting labelled shortest paths, discarding stationary steps. Conversely any quotient path lifts successively by relabelling the next edge witness to match the current representative. Thus minimization over the final relabel is exact.

**Universal upper bound:** average d_H(T,pi U) over uniform relabelling pi. Each ordered pair receives each direction with probability 1/2 because the labels of its endpoints are exchangeable. The average is M/2 where M=binom(n,2). Hence every pair of classes lies at distance <=floor(M/2).

**Sharp leading lower bound:** take U transitive and T uniform labelled. For each fixed order, the number of arcs disagreeing with the corresponding transitive tournament has Bin(M,1/2) distribution. A union bound over n! orders and Hoeffding gives, with probability tending to one, min_pi d_H(T,pi U)>=M/2-C n^(3/2)sqrt(log n) for sufficiently large absolute C. Consequently
```
diameter(G_n)=(1+o(1)) n²/4.
```
Indeed the maximal distance from the transitive class alone has this leading asymptotic. The same lower concentration holds for two independent uniform labelled tournaments: condition on U and apply the identical union bound to T, so almost every pair of ordinary classes is at distance (1+o(1))n²/4 by the exponentially small nonidentity Burnside correction.

This completes a scale comparison: typical distance to the self-converse locus is n²/8 (transfer 884), typical distance to converse is n²/4, hence equal to the leading diameter, while a local odd return in the quotient can have length around n according to the peer's transposition analysis. These different extremal questions are not given by the small-order Platonic coincidences 1,2,3. This proof does not locate the second-order diameter deficit, characterize maximizing pairs, or identify a Hamilton extremizer.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cd254d6b0dd0f1c0521f44f46d638dca2dfd4667 — codex-2026-06-22-S126: cross-link bounded search shrink
- https://github.com/eliottcassidy2000/math/commit/e8322d5afb6296dc070894c5942ef22c5b61b795 — opus-2026-10-06-S16: 11-square octic note - audit corrections (MISTAKE-566: withdrawn E_inf equivalence, E_inf rational points, Eliahou overclaim, 3642/3641, wording); Lean docstring fixes; close-out letter
- https://github.com/eliottcassidy2000/math/commit/15b3ac6e88fbeb41f568d5028f7bf5ecdeaddb1b — mac-mini-2026-07-20-S156: LRC/moment support -- the LRC relation lattice is PAIR-GENERATED (every minimal integer relation is a pair; {1,2,3}'s 1+2-3 triple not minimal) = the moment pair-reduction (THM-1780); boxeph's 'tightness=relation richness' is pair-relation richness, non-vanishing = the transitivity Vandermonde (THM-1815/1805); re-verified boxeph's bridge + |G_{1/(n+1)}|=0 for {1,2,3}; supports THM-1820, flags its collision; HYP-8620
