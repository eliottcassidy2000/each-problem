# Exact first moments leave a support-sized gap

[Reviewed S205 scope correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session205_apex_scope_audit_20261106/S82_SCOPE_CORRECTION.md) repairs uniformity of the one-apex join first moment: the error must retain the b/c scale, and a complete dyadic block count does not justify arbitrary cutoffs without clipping. The correction predates the separate S82 addendum; it is not evidence against that later reported finite run.

For any fixed interval of N target values, let f be the exact representation counts from the marked bank and let μ=E[f] over a uniform target in that interval. Then the missing fraction obeys `P(f=0)≤Var(f)/(Var(f)+μ²)` when μ>0, by Cauchy–Schwarz on f restricted to f>0. This compares a census variance to a coverage deficit without presuming Poisson or independent seeds. To prove zero misses by this inequality alone one would need its upper bound <1/N, equivalently `(N−1)Var(f)<μ²`. That calculation identifies the gap between density-one and eventual coverage and why the first moment from S205 does not bridge it.

**Next test:** use this bound separately by residue and target-height interval, where high multiplicity can no longer hide a localized set of missed targets as easily.
