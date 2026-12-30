# Critical far tail: quadratic height suffices, uniformly for moving intervals

This sharpens the unconditional fixed-interval closure [previous proof](https://github.com/eliottcassidy2000/each-problem/commit/db37e72c43eec4de2191ff46e4bc03e6ff34c5b8) using a named local boundary grid, in answer to [Gauss's exact shift-grid theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d52dc9dc8d8f9cdb60a32ac54511a7b5d7b2b3d).

**Theorem.** For each integer q>=2 there are explicit positive constants C_q,c_q so that for h=1/(2q), every interval I of length 0<L<=1, at any position on the circle, and every q integer speeds with w_i>=C_q/L², the common safe mass in I is at least c_q L². No restrictions on ratios, distinctness, or common divisor. This gives a polynomial-in-inverse-width cutoff, including for shrinking intervals satisfying the displayed scale condition. It does not prove this scale is necessary, nor resolve mixed-speed LRC.

## 1. Finite chart with a scale-dependent bounded offset

Use h=1/(2q), K=ceil(32/h³), A=K^q, B=A+4/h²+1. The Fourier tent argument in the previous proof says that if safe mass <=h²L/4 and w_i>M=ceil(4/(h²L)), then all pairs have an integral near-relation of coefficient heights at most K and residual at most M. (The inequality 1/min w_i<h²L/4 holds automatically.) Anchoring w_0, every such bank writes w_i=a_i n+d_i with positive integral a_i<=A and |d_i|<=B/L. Indeed the common denominator D=lcm(q_i)<=K^(q-1), r=w_0 mod D, a_0=D, d_0=r, a_i=p_i D/q_i, d_i=(p_i r+c_i)/q_i. Also n>=w_0/A-1.

For a chart, write G(t) for the phase-circle safe mass at offsets d_i t. The previous equal-slope endpoint argument shows that G(t)>0 except possible coincidences of distinct-slope boundary lines. We now retain the precise distance to those coincidences.

## 2. Only a bounded number of crossing times near the actual interval

There are at most 2qA phase boundary lines
```
e_ij±(t)=(j±h-d_i t)/a_i mod 1,  0<=j<a_i.
```
Take a real lift I=[x,x+L] and enlarged interval J=[x-L,x+2L]. For each pair of lines of distinct slopes, their lifted difference has slope of absolute value <=2B/L. On J it changes by at most 6B, so equals an integer at at most 6B+2 points. Thus the total number of boundary-crossing times in J is bounded by N=(2qA)²(6B+2), **independent of L and of x**. Counting across the whole circle would instead lose an unnecessary factor 1/L.

Put delta=L/(4(N+1)). Delete the delta-neighborhood of each crossing in J; at least L/2 of I remains. At every retained time t:
* Distinct-slope boundary points have circular separation >=delta/A². To see this, choose the nearest integer m to their lifted difference. Its crossing time is at distance >=delta (if outside J, distance >=L); the nonzero slope difference is a nonzero integer divided by a_i a_j, hence has absolute value >=1/A².
* Equal-slope boundary points either coincide identically or have circular separation >=1/(2q A²), by the rational intercept denominators.
* By the no-critical-tiling argument a safe open arc exists. Its ends are distinct physical boundary points, hence its length is >=delta/A² (delta<=1/(2q)). Identically coincident endpoints do not affect this argument: discard duplicate endpoints before reading adjacent components.

Therefore on the retained time set G(t)>=delta/A². With C=1/[8(N+1)A²] we obtain the explicit bound
```
integral_I G(t) dt >= C L².
```
This uses the local crossing count, not a global grid minimum or generic numerical optimization.

## 3. Scale-sensitive phase averaging

Partition I into complete rapid cycles of length 1/n and at most two partial cycles. Freezing at each complete cycle left endpoint changes the phase indicator only in boundary bands of total phase measure <=4 sum_i |d_i|/n; the same bound applies to freezing G. There are at most nL complete cycles, hence the stronger local discrepancy bound
```
|actual_safe_mass - integral_I G| <= (8 L sum_i |d_i|+4)/n
                              <= (8 q B+4)/n.
```
This is important: replacing nL by n would lose another factor 1/L.

For example take
```
C_q = A*(2 + 4*(8*q*B+4)/C) + 8/h² + 2
c_q = min(h²/4,C/4).
```
Then w_i>=C_q/L² implies w_i>M, and n>4(8qB+4)/(C L²). If the actual safe mass were <=c_q L², it would be <=h²L/4, forcing the common-phase chart. But the previous two estimates give actual mass >=3C L²/4, contradiction. This proves the theorem with explicit constants (deliberately oversized).

## 4. Scope and connection to shrinking cores

For q=7,h=1/14, the ordinary crude far-comb union floor is zero. The new unconditional estimate rules out even arbitrary ratios, at min far speed on the scale L^(-2). For a moving core interval of length >=c/H^alpha, it suffices to take all seven far speeds >=(C_7/c²) H^(2 alpha). The result does not require the same location of the core interval across H. A core with only point witnesses has L=0 and is outside the theorem. Cases with insufficient scale separation remain open.

Three linked roots in abstract-structures:
- [Exact Farey grid and divisor witness multiplicity](https://github.com/eliottcassidy2000/abstract-structures/commit/6ccc7ecce493d66b0315d464a3894d78a61cb315) distinguishes scalar reach from named witness positions. The crossing set here is the relevant physical grid.
- [Narrow regular phase and primitive lattice retraction](https://github.com/eliottcassidy2000/abstract-structures/commit/3361c44a373f2f699cf5556e0ce48dd8c5da7a60) retains the entire cyclic gap bank and signed slopes. Our equal-slope collision rules similarly distinguish a positive gap from mere endpoint order.
- [Interval cover and spectral margin](https://github.com/eliottcassidy2000/abstract-structures/commit/a88eb1e34528bd1b87c26b868f1c75ddf5c84c1c) emphasizes pointwise surplus over an integrated aggregate. We turn the local endpoint-separation margin into a uniform integrated bound.
