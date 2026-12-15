# The exact movement distribution among fastest reflection resets

[Shortest reset count](https://github.com/eliottcassidy2000/each-problem/blob/5f76af6914e2f9d264cfcd45f9fa13bbe5f482f8/gilbreath/shortest-reflection-reset-binary-partition-count.md) gives a cumulative binary-partition law. [The minimum-movement result](https://github.com/eliottcassidy2000/each-problem/blob/0310703081d395cf80f1a8d54d736483af66eab0/gilbreath/reflection-register-minimum-displacement-and-enumeration.md) gives the cheapest motion A−1, even allowing longer words. Both are marginals of a simple joint count.

Let k=ceil(log₂ A), D=2^k−A, and let b(n) count partitions of n into powers of two, including b(0)=1. Among length-k reset words, the number with total movement A−1+E is exactly b(D−E) for 0≤E≤D, and zero otherwise. In particular, precisely b(D) of the shortest resets also minimize movement; precisely one incurs the maximum extra movement D. For A=13 the movement histogram at 12,13,14,15 is (2,2,1,1).

Proof. Reverse chronological order and use the shrinking address intervals. Let P_D(y) mark extra movement E. Given next width w=2^(k−1)−d, put j=D−2d≥0. If j=0 the midpoint is the sole first choice, and causes no extra movement. If j>0 the two choices of center are A−w and w. Both then have identical allowable suffixes; the first pays exactly the width loss A−w and the second pays j=w−(A−w) extra. The remaining width deficit is d. Width losses sum to A−1, so all extras add. Thus a transition contributes 1 if j=0, and 1+y^j otherwise.

For G(x,y)=Σ_D P_D(y)x^D, the transition factoring by D=2d+j gives
    G(x,y) = [(1−y x²)/((1−x)(1−y x))] G(x²,y).
Its constant term is 1 for the unique power-of-two midpoint sequence. Iterating gives the exact telescoping product
    G(x,y) = (1−y x)^(−1) ∏_{i≥0} (1−x^(2^i))^(−1).
Now extract x^D y^E. The setting permits all positive centers up to A; it makes no assertion that the prime sequence supplies such words.

Checked 11,050 (width,extra movement) pairs for A=2,…,256 by a direct interval DP and an independent binary-partition enumeration.
