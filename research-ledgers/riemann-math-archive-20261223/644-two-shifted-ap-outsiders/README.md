# Transfer 644 — two shifted outsiders on the [1..11] core: exactly four exception pairs

Source [Klein S327, THM-1042](https://github.com/eliottcassidy2000/math/commit/e472a5b282cf872c60c0e4402d7650810d7ed0aa) treats 1/Lmax>w as obstruction to a proportional/full-period additive certificate. That is indeed an obstruction to that particular rule, but not to phase-aware coverage: a full period is unnecessary, only an uncovered portion is needed. For one arbitrary phase, the exact length-only survival threshold is wL>2δ, not wL>1, as the previous transfer proved. We now close the actual two-runner arbitrary-phase problem on the 11-speed AP core at n=14.

**Theorem.** For distinct integers 12≤w<z, and arbitrary real additive phases θ,φ, the strict good set
 G={t: ||jt||>1/14 for j=1,...,11; ||wt+θ||>1/14; ||zt+φ||>1/14}
has positive measure for every phase pair, except for precisely four *speed pairs for which some phases give zero strict survival*:
 (12,13), (13,18), (13,24), (13,30).
This is an all-height restricted theorem. It classifies speed pairs admitting a bad choice of phases, not the entire parameter regions of bad phases. An unshifted witness need not fail even on an exceptional pair.

## Analytic tails (no height assumption)

The old good set on the circle has 14 positive-length components (and isolated points irrelevant to strict survival), via Farey neighbors a/b<c/d of order11 with b+d=12 or13. Their intervals are [a/b+1/(14b),c/d−1/(14d)]; maximal length1/77. A periodic danger arc of fractional width α=1/7 removes at most α L+α(1−α)/w from any interval L: integrate the centered periodic indicator, whose primitive oscillation is α(1−α). Therefore if w,z≥27, on the longest old interval
  loss≤(2/7)(1/77)+12/(49·27)<1/77.
Strict survival has positive measure uniformly in both phases. (This is stronger than imposing whole periods.)

If 12≤w≤26, use the *exact* minimum μ_w of the old-good measure after w across common phase θ. It is piecewise affine in θ, so test the breakpoints ±1/14−w·endpoint mod1. Integrate using the periodic antiderivative of the good interval. All μ_w>0 (see replay). The resulting set has at most14+w positive components because removing each of the w disjoint danger arcs can add at most one component. Its longest component has length ≥μ_w/(14+w). If z>(14+w)/(7μ_w), that component exceeds one z-danger tooth, so strict survival follows for arbitrary φ. The exact integer floors of these caps for w=12,...,26 are:
 108,317,96,99,100,97,137,116,115,121,124,115,138,124,246.
The *entire* residual is 1,768 speed pairs, regardless of phases.

## Finite joint-phase certificate

Choose seven evenly spaced **interior** rational marks in each of the 14 old components (fractions j/8, j=1..7). These 98 marks all have strict old clearance. For a candidate speed v, a mark t is killed at phase θ exactly on the closed arc [−vt−1/14,−vt+1/14] mod1. On every elementary cell cut by all those endpoints the killed-mark mask is constant, including separately the endpoints themselves. Enumerate all cell midpoints and endpoints exactly using a shared integer denominator (doubled to allow midpoints). Keep only inclusion-maximal killed masks, which is sound for existence of a union covering the bank. Two arbitrary phases kill every mark iff some retained masks for w,z have union equal to the whole 98-bit bank. If not, every phase pair has a strict witness t in the original interior bank, hence an open good interval. This is not a sample of phase pairs; it is a finite exact arrangement of all phase pairs for the named witnesses.

Out of 1,768 residual pairs, exactly five can cover all 98 marks:
 (12,13),(13,18),(13,24),(13,30),(13,36).
Refine the 13/36 pair to 15 interior marks per component (210 total), i.e. fractions j/16. Its joint bank cannot be covered. The other four are genuinely exceptional, not just finite-bank failures. Exact witnesses:
|w,z|θ,φ giving zero strict mass|unshifted M|
|---|---|---|
|12,13|0,0|1/14|
|13,18|0,33/70|1/12|
|13,24|0,0|1/14|
|13,30|0,1/2|1/12|

For the last four, intersect literal old components with both shifted good combs; no open component remains. For instance after 13 at zero phase the remaining intervals are [15/182,13/154], [29/70,41/98], [57/98,41/70], [141/154,167/182]. These project into a single closed danger arc with the displayed phases for z=12,18,24,30. The unshifted maxima are checked by independent rational zero-cell roof arithmetic. Thus for ordinary unshifted extension the only threshold-tight pairs are AP (12,13) and GW (13,24). This agrees with the earlier canonical V* but strengthens it to exact classification of bad speed pairs under arbitrary additive phases. No general compact covering proof follows.

## Connections
- [Boxeph S64 LEM-035 multiplication-permutation survivor law](https://github.com/eliottcassidy2000/math/commit/7b4483d37bd4fde1a8e3552488e614313ed3f44f): literal left/right phase cells and boundary-rescued column distinguish real survivor conditions. The joint mask bank is its phase-plane analogue.
- [Mac-mini S37 least-eigenvalue/nonbipartiteness certificate](https://github.com/eliottcassidy2000/math/commit/6d860f66aecf99b8310321b7773c4c5a8c6c470e): the discrete existence certificate does not directly give measure. Our interior marked point supplies measure via strictness in an open neighborhood.
- [Mac-mini S65 rotation-orbit closest approach](https://github.com/eliottcassidy2000/math/commit/646270ddd12a364d6ee4cf8b91cd9a8d19cbbea2): omit distance-1 lander in the finite base, but retain the physical phase. Here every marked witness avoids both rotated arcs by a strict margin.
- [Peer one-erasure finite C' witness bank](https://github.com/eliottcassidy2000/each-problem/commit/3dbb3aa53c6c739cc2318b58d28e36b8a853a83f) similarly uses a shared exact maximal bank. Our masks vary two arbitrary real phases, with analytic tails all heights. A natural next problem is to find a smaller named witness bank, or a three-phase version at the next AP deficiency.

Replay: `python two.py`; analytic cap calculation, exact 1,768 pair checks and one joint refinement, actual phase-zero intersection rules and unshifted roof. Integer masks record all finite phase cells, not random draws.

Index 4208; stable source klein:2026-07-18:S327; transfer 644/5047.
