# Exact shared-minimum pruning for Collatz octave prefixes

In the [sparse octave compiler](https://github.com/eliottcassidy2000/each-problem/commit/185789f11d9913f22f2db12906d03bdeb98cd927), a prefix leaves the positive odd seeds in one arithmetic progression. Retain more than the broad seed interval: all its marked octaves must use the **same physical minimum** μ, an odd integer in [M,(4/3)M), M=2^71. There is an exact pruning test on a finite masked prefix, independent of nonlinear future behavior.

Write the seed as x_0=r+2E t, where E is the last prefix's power of two and t is an integer. At each retained step i the endpoint is X_i(t)=A_i+B_i t with integer coefficients: the prefix exponent E_i divides E, so B_i=2·3^i E/E_i. If the declared octave is z_i, the exact condition is 2^z_i μ≤ X_i(t)<2^(z_i+1) μ. For fixed t it reads
```
max(M, 1+max_i floor(X_i(t)/2^(z_i+1))) <= μ
 <= min(floor((4M−1)/3), min_i floor(X_i(t)/2^z_i)).
```
The interval must contain an odd integer. In particular at singleton leaves this tests the entire prefix and removes every seed that cannot inhabit the marked octaves under one permissible minimum, before simulating descent.

For an efficient prefix relaxation, let μ be real. Replace the floors by the exact half-open bounds μ> X_i(t)/2^(z_i+1), μ≤X_i(t)/2^z_i and M≤μ<4M/3. Eliminating μ is just comparing each affine lower bound with every upper bound in the one variable t, retaining strictness if either endpoint is open. Each comparison is an interval constraint on t; intersect their bounds using integer cross multiplication. This cannot remove a genuine cycle, and can be updated one new pair of affine lines at a time. It is strictly more informative than independent marked octave ranges: two proposed octave-zero endpoints x and 2x cannot share μ, even when both are separately allowed by the broad range. For x and 2x−1 the common interval has width at most one half and can fail the odd-integer test.

For duplicate descent tails, memoize the deterministic accelerated odd map by the actual endpoint, not by a residue alone: a cached path to a vertex below M certifies every prefix that reaches that endpoint. Bound storage by evicting entries without using eviction as rejection. The naive larger (40 vertices, at most five high sites) test exceeded the in-memory set limit and proved no cutoff; this note supplies a safe pruning rule and does not claim a completed larger-budget computation.
