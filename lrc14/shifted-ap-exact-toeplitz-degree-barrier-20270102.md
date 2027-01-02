# S156 — Exact delayed Toeplitz negativity on a primitive covering shifted AP

Read [actual Fourier-Toeplitz scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_fourier_toeplitz_dual_scout_codex_s156.py), log L47855–47878. Its Toeplitz convention uses indices 0,...,d. Negative sections rigorously certify positive strict-safe measure; finite PSD does not. We give a sharp all-height obstruction even at a fixed covering qdiv, with an explicit small nonzero coefficient vector embedded at two remote frequency blocks.

## Theorem

Let N≥8 and V_N={N+2,N+3,...,N+14}. Put
```
F_N(t)=sum_{v∈V_N} 1_{||vt||<1/14} − 1,
T_d=(hat F_N(i−j))_{0≤i,j≤d}.
```
The **first negative Toeplitz degree is exactly N+11**. If N is a positive multiple of 360360=lcm(1,...,14), the row is primitive, covers every q≤14 and has qdiv exactly15. It is nevertheless strongly safe, since at t=1/[2(N+8)] every runner has distance at least 1/2−3/(N+8)>1/14. Thus there is no absolute finite-degree Toeplitz cutoff for all primitive qdiv>14 rows, even with qdiv fixed at15.

## Proof

The source formula gives diagonal c=6/7; at nonzero frequency k a speed v contributes sin(π(k/v)/7)/(π(k/v)) if v|k, zero otherwise. Up to d=N+11<2(N+2) only first harmonics occur, so offdiagonal coefficient a=sin(π/7)/π at distances N+2,...,d and zero at all other distances. For d<N+2, T_d=cI.

Write d=N+k with 2≤k≤11 and n=k−1. All interacting indices are in two disjoint blocks {0,...,k−2} and {N+2,...,N+k}. After removing the isolated coordinates, the exact matrix is
```
[cI_n    a U_n ]
[a U_n^T cI_n ]
```
where (U_n)_ij=1 iff j≥i (zero-based indices within these blocks). Indeed the right minus left distance is N+2+j−i. Therefore the smallest eigenvalue is c−a||U_n||_2. The norm has the exact elementary formula
```
||U_n||_2 = 1/[2 sin(π/(4n+2))].
```
One proof: U_n inverse is I−S with the upper shift S. Its singular-value squares are eigenvalues of a tridiagonal path Laplacian with one diagonal endpoint 1 and the others 2; solving the difference equation by a cosine with one Neumann and one Dirichlet end yields the smallest eigenvalue 2−2cos(π/(2n+1)). Taking inverse square roots gives the expression. Equivalently use the transpose of the lower-triangular cumulative-sum matrix, whose covariance entries are min(i,j). Norm strictly increases with n.

At n=9 and n=10 the minimum signs are respectively positive and negative. These comparisons need no floating-point trust: a<0.139 and ||U_9||<6.1 imply a||U_9||<0.8479<6/7; a>0.137 and ||U_10||>6.6 imply a||U_10||>0.9042>6/7. All four elementary bounds follow from 3.14<π<22/7 and x−x^3/6≤sin x≤x−x^3/6+x^5/120 on the used range. Hence d=N+10 is still PSD while d=N+11 is negative. Smaller principal sections are PSD as well. This proves the first degree exactly.

For the covering condition, every d∈{2,...,14} divides N+d, one of the speeds; 15 divides N but none of N+2,...,N+14. Consecutive integers give primitive gcd1. The strict witness bound follows by centering all thirteen phases at 1/2 as above.

## A short explicit rational coefficient certificate

At d=N+11 take left-block coefficients x_i=10−i and right-block coefficients −y_j=−(j+1), i,j=0,...,9; all other entries zero. Then ||x||²=||y||²=385 and x^T U_10 y=2530, so its Rayleigh quotient is
```
6/7 − (2530/385) a = 6/7 − (46/7) a < 0.
```
This is a sparse, exact polynomial certificate of strict-safe measure with just 20 nonzero coefficients, notwithstanding the growing degree. The sign follows already from a>3/23. Thus the physically meaningful complexity of the scout can be the actual band register, rather than the largest power index.

For reproducibility the minimum eigenvalue of the active block at n=9 is about +0.020919932236; at n=10 it is about −0.066912479786. These are display approximations only. Exact comparison and matrix structure provide the proof.

## Generalization and scope

For any fixed finite offset set A of positive integers and N larger than the active offset span, at degrees d=N+k<2min(V) the same decomposition holds, but the small offdiagonal matrix is the binary Toeplitz mask 1_{min(A)+j−i∈A} on the two blocks. Thus the initial spectral exit can be solved by a bounded offset-dependent matrix rather than an N-sized eigensolver. In the consecutive case above the mask is triangular and gives a closed formula. This is an exact instance of the *coherent fast mode* surviving arbitrary low-frequency blindness.

No bounded-degree result on a further genuinely reduced residual is refuted merely by this easy covering family, and no global LRC14 theorem is proved. The source's finite negative certificates remain valid when certified; its finite PSD outputs cannot establish the real covering predicate.
