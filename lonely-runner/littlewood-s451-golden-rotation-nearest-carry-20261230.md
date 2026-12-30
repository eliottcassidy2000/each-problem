# S451 transfer: golden rotation carries and exact nearest-neighbor connectivity

Source [S451](https://github.com/eliottcassidy2000/math/commit/7d397765949f46ba625e36ea0d88a9c32e86f6bb), including HYP-1902 and Zeckendorf bridge reflection. It explicitly proposes a path-like no-adjacent carry model rather than claiming LRC is Zeckendorf numeration. The following is an exact physical model of that proposal for the golden rotation, with the gap-cut theorem of [S431](https://github.com/eliottcassidy2000/each-problem/commit/0eb4100667ca68a8e5e3858410d9e3981e0408b1).

Let alpha=(sqrt(5)-1)/2 and P_N={j alpha mod1: 0<=j<N}. Each vertex points to its k nearest sites in circular distance, retaining ties. Fibonacci numbers F_0=0,F_1=1,F_2=1.

Theorem.
1. For every N>=3 the two-nearest digraph is weakly connected. More precisely for N>=4 every physical gap is traversed by a chosen shortest edge. At N=3 every other site is selected, so connected.
2. For N=F_n, n>=4, the one-nearest digraph has exactly F_(n-4) untraversed gaps, hence max(1,F_(n-4)) weak components.
3. The marked refinement from F_n to F_(n+1) adds one point at a time, splitting a different long gap into two specific Fibonacci lengths, all splits in the same orientation. The component result is a consequence of those literal gap identities, not just an integer Zeckendorf representation of N.

## Proof of the marked refinement

The identity F_n alpha - F_(n-1)=(-1)^(n-1) alpha^n follows by recursion from alpha²=1-alpha. At N=F_n the circular gap lengths are L=alpha^(n-2), S=alpha^(n-1), with counts F_(n-1),F_(n-2). Moreover, the F_(n-1) long gaps are precisely the gaps incident in direction sign((-1)^(n-1)) to the points indexed r<F_(n-1). Verify the base n=4 (three points 0, alpha, 2alpha-1): two gaps alpha²; their leftward endpoints are the first two named points; the remaining gap is alpha³.

Now insert index F_n+r, 0<=r<F_(n-1). Its position is x_r+(-1)^(n-1)alpha^n modulo 1. It splits the designated distinct long gap into T=alpha^n adjacent to x_r in that direction and S=alpha^(n-1) on the other side, since L=S+T. Each split is in the same orientation, so two T gaps are never neighbors: the other side of every T within its own old parent is S, and the adjacent split parent in the opposite direction ends with S. At the end all old long gaps have split and all old short gaps survive, yielding F_n long S gaps and F_(n-1) short T gaps at the next rung. Every old point, indexed r<F_n, then has a gap of length S in the reverse direction, because no new T touches any old point on the reverse side. These are exactly the designated long gaps for n+1. This proves the marked recursion and the same-orientation statement by induction.

## Two nearest theorem

For F_n<=N<F_(n+1), n>=4, all gaps are among L,S,T as above (T absent if N=F_n). Under the S431 cut law a gap is untraversed only if it exceeds the sums of the two adjacent gaps on both sides. No T or S gap can do so since S<2T, and all gaps are at least T. An L gap could beat a two-gap sum only if both its summands were T, since L=S+T and ties count as traversed. But adjacent T gaps never occur. Hence every gap is traversed, for n>=4 and N>=4, and the graph is connected. This also follows for N=3 directly.

## One nearest exact rung law

At each full Fibonacci rung, the short gaps are isolated and no run of long gaps exceeds two. These properties hold at n=4. In the marked refinement every old long gap becomes S,T in the same orientation, every old short becomes S, and old shorts were isolated. Thus the new short T gaps are isolated, and between consecutive T gaps there are one or two S gaps, proving both properties at the new rung.

The one-nearest cut law counts strict local gap maxima. In a two-length word these are precisely long gaps with a short neighbor on both sides, i.e. singleton long runs. Let s=F_(n-2), l=F_(n-1), and let a,b count long runs of lengths1,2. Then a+b=s and a+2b=l, so a=2s-l=F_(n-4). This proves the exact component count (including the zero and single cut cases). For 13,21,34,55,... the counts are 2,3,5,8,... although the two-nearest graph is always connected.

## Replay and scope

975,150 exact signed gap comparisons over every N=3..987 and k=1,2, including all Fibonacci rungs through F_16, using expressions a+b alpha; signs were determined by comparing (2a-b)^2 with 5b² when the two terms have opposite signs, and each floor was independently checked by exact signs. All confirmed the theorem. The proof is uniform over N. It uses no floating approximation in the actual comparison, only a starting guess for floors verified and corrected by the exact quadratic sign.

This realizes the archived no-adjacent-carry intuition as actual physical adjacency of the new tiny gaps. In contrast [random spacing S431](https://github.com/eliottcassidy2000/each-problem/commit/0eb4100667ca68a8e5e3858410d9e3981e0408b1) has cut probability 7/54 per gap for two neighbors and exponentially unlikely connection. [S450 marked zonotope facets](https://github.com/eliottcassidy2000/each-problem/commit/af008bdd55678ad881c487f8fa266646dc622449) and [S411 Farey skeleton](https://github.com/eliottcassidy2000/each-problem/commit/2e8617307cd373e48603d77c7c35a22dffb1dd9c) preserve physical endpoints across refinement. The [shared-phase fence](https://github.com/eliottcassidy2000/each-problem/commit/8702cafded31402cbb862bb0a7cd0a3cab49ecd3) is an arithmetic counterpart, not a justification for independently sampled spacing. Arbitrary speed sets are not golden prefixes; the graph theorem proves neither general LRC nor a generic endpoint-debt normalization.
