# General log-periodic coefficient of exceptional dyadic collision rays

This extends [Littlewood's square-root union law and C3 coefficient](https://github.com/eliottcassidy2000/each-problem/commit/5ed9e1fd518b82abc015ae32ab1f9307efc36f80) using the [physical prefix witnesses and exact suffix census](https://github.com/eliottcassidy2000/each-problem/commit/cff4163fd6237e47d0c84c06f3d64abf16769afc).

Fix a root with h|3R, Q=3R/h>0. Write A=2Q/3=2R/h, P(y)=max(0,min(1,(y-A)/2)), and lambda=1 if 3|Q, 1/2 otherwise. For N=2^L x, 1<=x<2, L=2m+epsilon, set
[
K_{Q,epsilon}(x)=\lambda\sum_{r\in\mathbb Z}2^{\lfloor(\epsilon-r-3)/2\rfloor+1} P(2^r x).
]
Then the number E(N) of the classified higher-j same-root rays with both parameters <=N is
[
E(N)=2^m K_{Q,epsilon}(x)+O_Q(\log(2N)).
]
The sum has a finite nonzero transition range and a geometric tail. It is an explicit piecewise linear function of x. Consequently E(N)/sqrt(N) has a log-periodic coefficient K(x)/sqrt(2^epsilon x). For any fixed prefix bank add these functions and retain an O_bank(log N) error; roots failing h|3R contribute no higher rays, and finitely many d=1 or d=3 rays cost only O(log N).

## Proof
For T=2^j>=2, the eligible r0 are all suffixes if 3|Q, otherwise the precise half prescribed by the carry congruence. In the latter case the reversed address z=rev_j(r0) has one fixed parity, so both possibilities have the same asymptotic uniform distribution on [0,T), at discrepancy <=1. The odd part v=2w+1 satisfies
3w+(w mod2)=3(T-1-z)+1_{r0<T/2}+QT.
Thus v/T=A+2-2z/T+O(1/T), with an absolute constant error. The larger parameter is T(2^ell v+1)+r0, ell>=3. Set s=ell+2j. The count of eligible suffixes with larger parameter <=N is exactly lambda T P(N/2^s)+O(1). This follows by uniform spacing of z, with the O(T/2^s) additive threshold perturbation absorbed into O(1) suffixes. More explicitly the threshold for v/T moves by at most 2/(2^ell T), and v/T itself differs from the linear ramp by O(1/T).

For s far below L all eligible suffixes qualify, and far above L none do, with cutoffs depending only on Q. Only finitely many s within a bounded distance from L have the O(1) rounding error, yielding O(log N) total errors. Summing lambda T over 1<=j<=floor((s-3)/2) gives lambda(2^{floor((s-3)/2)+1}-2). The -2 contributes O(log N), and extending the geometric sum to omitted s<5 changes it by O(1). Substitute r=L-s to obtain the stated coefficient. This also shows every extremum of the normalized law occurs at a piecewise-linear segment endpoint or a stationary point of (a+bx)/sqrt(x); the finite list is exact.

## Different physical phase: h=9,R=15,e=1
The strongly connected five-vertex tournament with row masks [16,1,3,7,14], root4, gives (9,15,1), Q=5. Thus only half of suffixes qualify, unlike C3. Here P(y)=clamp((y-10/3)/2,0,1). The only partial dyadic terms are r=1,2 and the explicit coefficients are
K_{5,0}=3/8+P(4x)/8+P(2x)/4,
K_{5,1}=1/2+P(4x)/4+P(2x)/4.
There is a genuine flat plateau for 4/3<=x<=5/3 in both functions. On even L, K(x)=(2+3x)/12, 1/2, (1+3x)/12 over the three intervals [1,4/3], [4/3,5/3], [5/3,2]. On odd L it is (1+6x)/12, 3/4, (4+3x)/12. Evaluating normalized extrema gives
liminf E(N)/sqrt(N)=sqrt(15)/10 at even-L x=5/3;
limsup E(N)/sqrt(N)=3sqrt(6)/16 at odd-L x=4/3.
The C3 coefficient has no interior plateau. The five-site witness is an actual rooted tournament, not a parameter-only example.

## Replay
Endpoint/start subset DP through all 22,890 strongly connected labelled tournaments of orders 3..6 found physical Q values 3,5,6,7,8,9. The first Q=5 witness is the row-mask board above. Direct enumeration of its higher-j rays using the exact carry condition and literal f recurrence gave, among other cutoffs:
N=4096:18; 65536:94; 1048576:410; 16777216:1686; 33554432:2367; 67108864:3390; 134217728:4755. Twenty-eight cutoffs including both internal breakpoints and adjacent dyadic scales were replayed; every named pair passed equality. The first Q=5 cutoff N=4096 has predicted 26.6667, residual -8.6667; at N=134217728 prediction is 4778.6667, residual -23.6667, consistent with the logarithmic correction. This does not count ordinary collisions.

Three archive lenses: [circle method overlap correction](https://github.com/eliottcassidy2000/math/blob/004d06be589e2af64e883c990a9b532525ac2513/00-navigation/SESSION-LOG.md#L1-L25), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [arc-count crossover](https://github.com/eliottcassidy2000/math/blob/478e52f6e4520b7a9dc3f04f4e123813e594f67e/05-knowledge/results/lrc14_arccount_crossover_opus_S168.out). The cutoff shape arises from the actual reversed address range; it is not imposed by a continuous interpolation. No claim to resolve general collision multiplicity or Chan–Pak.
