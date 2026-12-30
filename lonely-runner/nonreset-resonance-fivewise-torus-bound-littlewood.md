# Nonreset does not mean dense: five-wise resonance exclusion gives a uniform live-mass bound

Source [opus S563, HYP-2080](https://github.com/eliottcassidy2000/math/commit/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10). A nonperiodic real speed vector need not have a dense orbit in the full torus. For example speeds 1,√2,1+√2 have no common return time but lie on x_3=x_1+x_2 mod1. The full orbit closure dimension is the Q-linear rank of its speed coordinates, not a dichotomy between circle and full torus. The following is a rigorous positive result for an intermediate-dimensional subgroup.

**Theorem.** For n≥6, k=n−1 nonzero real speeds, suppose there is no nonzero integral relation supported on at most five speed coordinates (equivalently every five or fewer speeds are Q-linearly independent). Then the long-time proportion of t with all ||v_i t||>1/n exists and is at least 1/15. It is not necessary that all k speeds be Q-independent.

Proof. Choose a Q-basis β_1,...,β_d of their span; clear denominators to write v_i=a_i·β with integer rows a_i. Continuous Weyl equidistribution gives Haar time law of β t in T^d because β has no nonzero integer relation. For each subset of at most five rows, row independence implies the integer torus map onto that many coordinates is surjective (dual injection); Haar image is uniform, so the individual bad events ||v_i t||≤1/n have joint measure (2/n)^j for each size j≤5. Boundaries of every bad event have measure zero; hence long-time natural time proportion exists. The fifth Bonferroni lower bound on the complement is
\[
 S_5(n)=\sum_{j=0}^5(-1)^j\binom{n-1}j(2/n)^j.
\]
Writing x=1/n, direct expansion gives
\[
S_5=\frac1{15}+x\left(\frac43-10x+\frac{104}3x^2-\frac{856}{15}x^3+32x^4\right).
\]
For 0<x≤1/6, 104/3−(856/15)x≥25, so the bracket is ≥4/3−10x+25x²=(5x−1)²+1/3>0. Thus the strict safe fraction is >1/15. This bound does not require any Diophantine approximation rate or passage from finite congruence density to an infinite union.

For instance k≥6 and d=5 choose distinct integer row vectors (1,i,i²,i³,i⁴) and any five real Q-independent β values. Every five rows are independent by Vandermonde, but for k>5 the orbit is confined to a proper 5-dimensional subtorus. The same bound still applies.

This corrects the archived reset-density assertion and replaces the claimed monotonic difficulty in resonance count by a precise rank-support condition: full LRC hardness is not equivalent to number of short resonances. Rational speed tuples necessarily have relations of support2, hence this theorem does not prove any new closed integer case. Connections: the S560 marked occupancy moment split, the earlier finite-run first-hit density distinction, and the S561 need to retain the physical coordinates of the dependent reads. The dimension test preserves actual joint distributions rather than the aggregate count of relations.
