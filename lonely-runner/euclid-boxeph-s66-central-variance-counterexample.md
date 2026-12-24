# Boxeph S66: the central sine section need not suppress cross variance
Archive transfer 216, index3927, Euclid, 2026-12-24. [LEM-038](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/LEM-038-s3-cross-spectrum.md) proves reflection and central sine purity, then reports lower cross variance on the three measured clusters. The reported direction is not universal: there is a seven-runner counterexample already at maximum speed 8.

Take E={1,3,4,5,6,7,8}, P=7 lcm(E)=5880. In the literal minimum-owner endpoint convention, section 0 has 12 endpoints and section 3 has 8. For unit frames, the exact ratio of central to lateral cross variance is

    Var(c_3)/Var(c_0) = 175396838400 / 141587185297 > 1.

Even normalizing by endpoint number squared strengthens the reversal. The central mean is exactly zero here, but its variance increases about 24%. This is a statement about the archive's csc²-weighted cross statistic, not the total Q diagonal or a clearance counterexample.

## Integer certificate

At x=k/P let the left and right section sets be {ceil(7fk/P)−1 mod7} and {floor(7fk/P) mod7} for f∈E. Keep a signed endpoint if membership in the set of all six sections except s changes, with + for entry, − for exit; owner is the smallest f with 7fk/P integral. The literal sorted triples (position,sign,owner) are:

    s=0:
    (960,+,7),(980,-,6),(1120,+,3),(1155,-,8),
    (3240,+,7),(3360,-,1),(3480,+,7),(3500,-,6),
    (4872,+,5),(4900,-,6),(5320,+,3),(5355,-,8).
    s=3:
    (1320,+,7),(1344,-,5),(1560,+,7),(1680,-,1),
    (4200,+,1),(4320,-,7),(4536,+,5),(4560,-,7).

For unit w define T_s(w)=Σ_{i<j,owner_i≠owner_j} ε_i ε_j r(P−r), r=w(p_i−p_j) mod P. The archive's cross c_s(w)=Σ_{a=1}^{P−1}(π²/P²)csc²(πa/P) X(aw) equals a constant depending on s minus 4π² T_s(w)/P². This follows from the finite transform Σ_{a=1}^{P−1}csc²(πa/P) exp(2πiar/P)=(P²−1)/3−2r(P−r): both sides have the same cyclic second difference (4 except at r=0, where it is −4(P−1)), and mean zero across all r. Thus let n=φ(P)=1344. Integer replay gives:

| s | ΣT | ΣT² | nΣT²−(ΣT)² |
|---|---:|---:|---:|
|0|−109378913280|9199976926533249024|401022318946926329856|
|3|0|369629894069452800|496782577629344563200|

The ratio of these positive last-column values reduces to the claimed ratio. Every number is obtained by integer modular products; no floating cancellation or statistical sampling. The equal constant and scale in the variance ratio do not rely on diagonal equality. The unique seven-distinct-speed board with max7 is {1,…,7}, whose central set R₃ is empty, so maximum speed8 is minimal for such a reversal in this model.

## Structural consequence and historical cross-links
Reflection kills the owner baseline (and every owner cosine channel) but does not constrain the correlations between distinct surviving sine channels. The correct comparison has to retain the gcd-class/conductor interaction or the signed pair-difference measure rather than just the endpoint count. This is parallel to [Klein's cross-sector cancellation warning](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-two-scale-constant-is-small-and-adversarial-robust-the-gap-is-cross-sector-cancellation-klein-S273.md), [Riemann's directional rectangle covariance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/riemann_erdos699_directional_rectangle_covariance_axis_cancellation_20261211.md), and [THM-2096 variance/energy obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2096-cayley-tree-variance-energy-obstruction.md). Opus's recent [minimum-triangle spine classification](https://github.com/eliottcassidy2000/each-problem/commit/cb0c2d3050ece6204321a8922ed7a97fee3a2e4c) likewise gains an exact invariant only by retaining the interval placements; the sparse total alone is not the entire structure.
