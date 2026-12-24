# Exact twisted-mirror stratification of the marked cycle trijection

Chronological entry 4833, kind-pasteur:2026-10-20:S3; [pinned source](https://github.com/eliottcassidy2000/math/commit/b0c9a1ee240e53779f0b22cbb41aada9de0e200e). Extends the rotation quotient (marked cycle plus solo), not an unrestricted self-converse tournament count. Roots: S45 Cpq stabilizer Möbius inclusion-exclusion; S217 named anti-involution half words (Abel); the tetrahedral opposition/complement split and F=U+S triplet.

Let m>=3, N=m(m-1)/2, k=floor(m/2), G=C_m rotating the vertices, and R act by reflecting the polygon and taking tournament converse. Then R descends to an involution of X=Tour(m)/G. The number of fixed classes with exact rotational stabilizer order d, for d odd dividing m, is

    A(m,d) = c_m sum_{d|e|m, e odd} mu(e/d) 2^((N/e+k)/2),
    c_m = 1 for odd m and 1/2 for even m.

All others are zero. In particular the number fixed is 2^(k(k+1)) (m odd), 2^(k^2-1) (m even); adjoining the twisted reflection divides the nonfixed part into pairs. This is a named polygon observer, not arbitrary tournament converse.

Proof. Any rotation subgroup stabilizing a tournament has odd order, as an even-order rotation contains a half-turn reversing its own opposite pair. A subgroup H of odd order e acts freely on unordered edges. A reflection s normalizes H by inversion. On an H-orbit of edges invariant under s there is exactly one edge fixed by s: in cyclic coordinates reflection is i->a-i, with unique fixed coordinate because e is odd. If s has two fixed vertices (the vertex-axis even polygon reflection), their connecting edge cannot be fixed under reflection-plus-converse, so its fixed-board count is zero. Otherwise s has k transposed vertex pairs and at most one fixed vertex. Its k fixed edges are exactly the swapped pairs; these belong to distinct H-orbits by uniqueness. Reflection-plus-converse imposes no restriction on their binary orientation. On the other N/e-k edge-orbits the involution pairs coordinates; exactly one free bit per pair. Hence fixed-board count with H in its stabilizer is 2^((N/e+k)/2). Divisor Möbius inversion enforces exact order d. For one R-fixed rotation class there are m/d boards and each has exactly d reflection-plus-converse witnesses, since a coset of the rotational stabilizer solves the witness equation. Thus counting board/witness pairs contributes m per fixed class. All m reflections are admissible when m is odd, and precisely m/2 when m is even, proving the formula.

Exact direct labeled-cube replay through m=6 (2^3+2^6+2^10+2^15 boards): enumerate rotations and mark whether reflected-converse belongs to the orbit. Stratified counts:
m=3: d1=2,d3=2; m=4:d1=8; m=5:d1=60,d5=4; m=6:d1=248,d3=8. Predictions m7:d1=4088,d7=8; m8:d1=32768. All four direct censuses match.
The nontrivial rotation correction is exponentially small relative to the unrestricted count when m grows: each e>=3 reduces exponent by at least N/3, and fewer than m divisors occur. Uniform mirror proportion behaves as m c_m 2^(-(N-k)/2), since the untwisted rotation quotient is (2^N+sum_{e>=3}phi(e)2^(N/e))/m. This is distinct from Lagrange's uniform self-converse class transfer because here the rotation labels are retained.

The full dihedral mirror stratification is closed. No conclusion about A000568, absolute shtuka, or prime families.
