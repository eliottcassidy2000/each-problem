# S6407: universal slot congruence
Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/h25_children_f1_hecke_20261130/README.md

**Proved.** For a tournament with n vertices let Q_q count covers by q ordered paths with empty paths allowed. For every integer q≥2,
Q_q ≡ q^(n mod 2) H(T) (mod q²−1).

Indeed for each disjoint odd-cycle pack with k cycles and support size v, assigning its cycles monochromatically and all remaining vertices arbitrarily gives 2^k q^(n−v+k) ordered covers in the Grinberg–Stanley expansion. As v≡k mod 2, n−v+k has parity n and is nonnegative. Reduction by q²−1 proves the assertion, including n=0. The q=2 case is exactly the archived mod-3 barrier on the module substitution. The polynomial Q_q has only exponents 0≤j≤n of parity n, so interpolation of its coefficients needs only floor(n/2)+1 distinct positive q values (normalize by q^(n mod 2), interpolate in q²). Each coefficient groups packs by v−k, not by v alone; no claim of reconstruction of every marked pack. For one directed triangle Q_q=q³+2q, confirming both the congruence and the merging of cycle and vertex counts. This yields an all-slot bridge to recursive parity carries without assuming an unrestricted Chan–Pak inverse.
