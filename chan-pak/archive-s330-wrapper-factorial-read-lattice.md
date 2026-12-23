# S330: the factorial lattice of singleton-wrapper reads

[Hidden composition source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/HIDDEN_COMPOSITION.md). The archive's observation-depth theorem recovers successive evaluations over the integers. Here is an exact modular upgrade on the formal evaluation registers, using only one fixed wrapper.

Put f_i=f(i) for i≥1 and f_0=0. With the companion W a singleton, Q_W(z)=z, so one common wrapper applies

    (Lf)_i = i² f_i + i f_(i+1) − i f_(i−1).

Read (L^t f)_1 for 0≤t<D. The observation matrix on the first D evaluation registers factors as U diag(0!,1!,…, (D−1)!), where U is integral lower unitriangular. Indeed, expand each coefficient over length-t walks on positive positions, with hold weight i² and up/down weights ±i at source i. A walk from 1 to j must include an upward departure from each of 1,…,j−1, hence its weight is divisible by (j−1)!. There is no such walk if j>t+1, and at j=t+1 only the strictly increasing route contributes, giving exactly t!. This proves the factorization and the factorial Smith form without interpolation or an estimate.

In particular the exact ambiguity on the formal D registers modulo m is the product of gcd(m,t!) over 0≤t<D. Two states match all D probes if and only if each individual coordinate difference Δf_(t+1) is annihilated by t! modulo m. Later observations still have the same divisibility per column: when t! is divisible by m, that coordinate is permanently invisible in this repeated-wrapper experiment. Factorization concerns independent formal evaluation registers; arithmetic relations between actual tournament evaluations may reduce physical ambiguity. This is complementary to S328's finite four-coordinate integral seam lattice: here each newly activated register has a factorial price, rather than a fixed terminal factor.
