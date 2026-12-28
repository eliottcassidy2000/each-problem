# Exact conductor unmixing: the artificial higher-moment inflation law

Chronological transfer 303/5415, manifest index 4948. Source: [archived session](https://github.com/eliottcassidy2000/math/commit/2498aa9bef53d5baf5eab562a018bbb869d00cd9).

The Oct4 S1 audit corrects a frequency sample that included nonunits and hence measured mixed conductor levels. Quantify the contamination without any random-phase assumption. Let μ_n be a projectively consistent probability law modulo p^n, p prime. Let M_n(s)=p^(−n) Σ_{t mod p^n}|μhat_n(t)|^s, and P_n(s) the average restricted to units, s>0. Because μhat_n(pt)=μhat_(n−1)(t),

 M_n(s)=(1−1/p)P_n(s)+(1/p)M_(n−1)(s),
 P_n(s)=(p M_n(s)−M_(n−1)(s))/(p−1),
 p^n M_n(s)=1+(1−1/p)Σ_{h=1}^n p^h P_h(s).

The last 1 is the zero character (M_0=1). Thus it is possible to remove conductor leakage exactly if all full-level moments are known, not merely estimate an effective sample size.

Suppose for a fixed s the primitive moments obey P_h(s)∼C_s p^(−sh/2) with positive constant C_s. This is an illustrative assumption, not established for the Syracuse law. Then for s<2, geometric summation gives M_n(s)∼(1−1/p)C_s/[1−p^(s/2−1)]·p^(−sn/2). For s=2, M_n(2)∼(1−1/p) C_2 n p^−n. For s>2 the limiting constant of p^n M_n(s) is finite positive, equal to the full sum above, determined by ALL shallow levels. In particular if primitive second and fourth moments are both at the presumed square-root scale, the mixed-conductor kurtosis M_n(4)/M_n(2)^2 grows as const·p^n/n² even if the primitive kurtosis stays bounded. This demonstrates the precise artificial heavy tail mechanism the audit caught.

For composite odd q and any divisor d of q^n, define μ_d as the stable pushforward to modulus d, and P(d,s) the primitive frequency mean modulo d. The exact conductor grouping and Möbius unmixing are

 q^n M(q^n,s)=Σ_{d|q^n} φ(d)P(d,s),
 φ(d)P(d,s)=Σ_{e|d} μ_Mob(d/e) e M(e,s).

It is incorrect to replace this divisor lattice by just the chain of powers of q: a nonunit may lose only one prime factor of q. The group identity is exact, but finite samples of odd 40-bit frequencies at depth n need not be uniform mod q^n; their empirical conductor counts must be kept separately, especially when q^n is large relative to the sample box. The asymptotic formulas here concern full uniform residue banks only. They neither prove the measured cold rate nor show a primitive Fourier moment model is correct.
