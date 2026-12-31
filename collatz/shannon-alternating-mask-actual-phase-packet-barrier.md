# True phase packets obstruct any fixed-block uniform L2 contraction
This sharpens [the three-phase bound](https://github.com/eliottcassidy2000/each-problem/commit/05c57bdba726aa44ede194137171cf71f15ca5ee) and Hadamard's observation that finer conditional norms alone cannot improve it. It uses ACTUAL phases and explicit high-precision ternary Fourier packets, not abstract norm profiles.

Use x=(y-1)/3 in Z_3. Let T be the precision-raising renewal operator of the [canonical cylinder law](https://github.com/eliottcassidy2000/each-problem/commit/d02184fe64da3c4ab5e5baf629154b2c96682ba8), a=3/4:
```
Tf(y) = sum_{j>=0} a^(j+1) 1_{4^j y=7 mod9} f(B(4^j y)), B(y)=2(y-1)/3.
```
T^k 1=P_k. Each branch has domain one trit class and maps it onto X by an affine bijection of normalized Haar. Thus the norm of the jth weighted composition is a^(j+1)/sqrt(3), and the sum converges in operator norm. T maps a mean-zero highest-digit detail at precision d into such a detail at d+1: on each fiber over precision d the branch map permutes the three highest-digit values into a fiber over d-1, so their average remains zero. This also follows from the conditional expectation identity.

## True packet lemma
For every fixed k there are real unit L2 functions f_d on Z/3^d (mean zero conditionally on Z/3^(d-1)) such that
```
||T^k f_d||_2 -> ||P_k||_2.
```
The same sequence works simultaneously for all fixed k.

Proof: truncate the waiting-time series at a fixed J0, and use k-fold products. A named admissible branch is defined on exactly one residue x=c mod3^k; on x=c+3^k u its output coordinate is A u+C, with A=2^s and C an integer. Indeed a first B after j D steps maps x=c+3u to [2·4^j(1+3c)-5]/9+2·4^j u. Iteration proves the claim with an integer shift depending on the chosen cell. Only finitely many slopes and shifts occur in the truncated product.

For growing integer L with d much larger than L, define
```
f_d(u)=sqrt(2/L) sum_{l=0}^{L-1} cos(2 pi 2^l u / 3^d).
```
For example d=L^2+10. The positive and negative frequencies are all distinct modulo 3^d and primitive there, so f_d is real, has Haar norm 1, and conditional mean zero on every preceding-digit fiber. For any FIXED A=2^s and C, the difference f_d(Au+C)-f_d(u) converges to zero in L2: multiplication shifts the packet by s places leaving O(s) unmatched orthogonal modes with squared norm O(s/L); translation changes each Fourier coefficient by at most 2 pi |C| 2^(L+s)/3^d. No abstract sign choice is made.

Consequently inside each k-digit cell the truncated T^k f_d differs in L2 by o(1) from its positive total weight T_trunc^k 1 on that cell times f_d(u). Taking norms gives ||T_trunc^k 1||. Finally send J0 to infinity using operator-norm convergence, with all f_d unit. This proves the lemma.

## Consequences: exact sharpness and fixed-block barrier
For fixed j,k>=1, test f=T^j f_d, which is an actual highest-digit detail in the range of the same T. Then
```
||T^k f||_2^2 / ||f||_2^2 -> ||P_(j+k)||_2^2 / ||P_j||_2^2 > 1.
```
Strictness: the P_l are conditional densities of the same measure, so squared norms increase by the squared martingale increments. If P_l=P_(l-1) (as lifted functions), use P_l(y)-a P_l(Dy)=a 1_E P_(l-1)(By). On the ready phase E, the left then factors through one fewer trit; B deletes a trit and maps its three top lifts onto the three top lifts of the output. Thus P_(l-1) itself factors through one fewer trit, hence equals P_(l-2). Inducting forces P1=P0, impossible since P1=(27,36,48)/37. For j=1,k=1 the limiting ratio is exactly [6627/6553](https://github.com/eliottcassidy2000/each-problem/commit/05c57bdba726aa44ede194137171cf71f15ca5ee): the bound is attained asymptotically on actual detail functions satisfying the off-ready relation (P1 has precisely the phase ratios used in the proof).

Therefore no uniform L2 contraction <1 can hold on this whole phase-compatible high-digit class at ANY fixed block length, even if actual Fourier phases are kept and a fixed finite number of preceding transfers is required. This is stronger than sharpness of the phase-norm envelope. It does not obstruct a bound restricted to the specific sequence Delta_d=T^(d-1)Delta1, where the required prior depth grows with d. It does not establish divergence or singularity of the stationary density, or the actual root-4 asymptotic.

Three archive lenses: [rank-preserving Fourier projection veto](https://github.com/eliottcassidy2000/math/commit/77dffff5a6f8beab455bf5b8d1c4ff9b6e3e2fc1), [finite Fourier-to-topological profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51): a packet may retain its high-digit precision yet be almost invariant under any fixed finite collection of bounded affine maps. Actual long-history arithmetic is the missing filter.
