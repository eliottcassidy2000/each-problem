# S85: fixed sector probes cannot exactly replace the dense predicate, even on one bounded consecutive shape

Archive [codex S85](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50707) and actual [LRCWitnessBonferroni](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessBonferroni.lean) wrappers. The small-cluster capRat=1 hypothesis is not a physical safe-mass lower bound: the later archived S65cont16 correction and S82 replay explain this. The following is a new obstruction to replacing the large-cluster dense/sector interface by a fixed finite exact observer.

Use q=7, delta=1/7, E={0,1,...,9}. At x0=22/35, the phase labels sorted around the unit circle are exactly

    label:      0  8  5  2  7  4  1  9  6  3
    numerator:  0  1  5  9 14 18 22 23 27 31   (denominator 35).

The gap from label 2 to label 7 is 5/35=delta. Every other gap is <=4/35. All phase separations between successive labels are >=1/35. For x=x0+epsilon with 0<epsilon<1/315, the cyclic order does not change (each signed difference slope has magnitude <=9). All gaps except the marked 2-to-7 gap are still <delta. The marked gap has length delta+5epsilon, so the phase set is not dense.

Its only empty-grid shifts project to the interval

    (4/35+2epsilon, 4/35+7epsilon]    modulo 1/7,

up to the irrelevant endpoint convention. This follows from the S84 gap-excess projection: the gap begins at 9/35+2epsilon and ends at 14/35+7epsilon; subtracting one bin length from the end and reducing the two endpoints modulo 1/7 gives the displayed interval. There is no wrap for this epsilon range. In particular the entire failure interval moves strictly to the right of its limiting origin 4/35 and shrinks to that origin.

**No fixed finite bank of sector shifts can distinguish dense from non-dense on this ONE shape, even modulo null sets.** For any finite bank Theta, let d be the smallest strictly positive clockwise distance modulo 1/7 from 4/35 to a bank point (use 1/7 for a bank containing only the limiting origin; an empty bank is trivial). For every 0<epsilon<min(1/315,d/7), no bank point lies in the displayed failure interval, including a probe exactly at the limiting origin. All bins are occupied at every tested shift, while the actual dense predicate is false. This is an open interval of false positives. The obstruction is the joint motion of both gap endpoints, not a lack of resolution at an exceptional single time.

**Sharp order in the uniform-grid experiment.** For every L multiple of 5, L>=10, take uniform shifts theta_j=j/(7L). The limiting origin 4/35 is exactly one probe (j=4L/5), and the next probe is at distance 1/(7L). Thus all tests hold on the full interval 0<epsilon<1/(49L), where the actual gap is >delta. Therefore

    mu(D_L(E) minus D(E)) >= 1/(49L).

Together with the S84 upper bound B/(7L), this proves the order 1/L cannot be improved in general, even for a fixed consecutive 10-phase bank. No claim that the upper constant is optimal. An adaptive shift based on the actual current gap of course avoids the fixed-probe impossibility.

Exact replay of the phase order uses literal residues (22 e mod 35), with all gaps computed by adjacent subtraction, including wrap. The source's conditional Lean assembly is unaffected; replacing an analytic event by any finite fixed observer requires an explicit error or additional endpoint data.

Three archive lenses: [primitive tight rigidity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17629-L17637), [bounded rational census obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29763-L29771), [bucket escape and neutrality](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60431-L60439). This is a literal finite-state observation obstruction, not an unrestricted LRC counterexample.
