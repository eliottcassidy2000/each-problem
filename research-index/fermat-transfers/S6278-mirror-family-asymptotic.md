# S6278: Exact parameter growth for the 1024 mirror family

Source: [pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_collatz_mirror_cube_20261128/README.md). Transfer to each-problem, 2026-12-24.

Use the source's F(x)=(x³−x)/6 and odd r≥3, d=(r²−3)/2, z=dr−1, c≥2d+2. Let H=1+2 times the lower five-tetrahedral sum. The number A(X) of admissible parameter pairs (r,c) with H≤X satisfies

A(X) ~ K X^(4/9),  K=(1/2)(3/4)^(1/3) ∫_0^(24^(1/9)) (1−t^9/24)^(1/3) dt.

Proof: positivity bounds c=O(X^(1/3)) from c−1 and r=O(X^(1/9)) from z. On this box d=O(X^(2/9)), z=r³/2+O(r). Expansion of the four active cubic terms yields H=(4/3)c³+r^9/24+o(X) uniformly (errors bounded by O(X^(8/9)) from expanding c+O(d), and lower polynomial orders in r). Under scaling c=X^(1/3)u,r=X^(1/9)t, the lower positivity cutoff c≥2d+2 becomes an o(1) strip in u, while r≥3 likewise removes an o(1) strip. The lattice has mesh X^(-1/3) in u and 2X^(-1/9) in t. The bounded limiting region (4/3)u³+t^9/24≤1 has measure-zero boundary; inner and outer Riemann sums squeeze its lattice count. Integrating vertical lengths gives K. This sharpens the archived big-O to an asymptotic *parameter* count, not distinct heights, and establishes sparsity of this entire library. Lagrange's fixed reverse depth residue test (2eb0d4b64cf3be7f1a1dfc83fe9a6f9de25cb80d) likewise requires a parameter carrier before counting actual successful starts; neither is universal descent.
