# S280: spectral limits of resampled spine metagraph, and score-neutral versus true-neutral flips

Archive [S280 deep wiggly analysis](https://github.com/eliottcassidy2000/math/commit/8c345df9b5cb5d60407caed880ec27996daeb506) conflates the full physical pair observer with the fixed Hamilton spine observer. Keep the latter as the reversible resampling kernel from [S279](https://github.com/eliottcassidy2000/proven-conjectures/commit/60637ee2dbf3017e62ba213964643cad92a4d7f2), not the persistent class projection. Write b=binom(n−1,2), n≥3.

## Theorem: all-order spectral sandwich

For the ordinary or converse-merged class compression of the fixed-spine cube flip, the Poincaré gap γ satisfies
`2/b ≤ γ ≤ 4/b−(2/b) A/(A+B)`,
where A=8(n−1) and B=2(n−2)²(n−3). In particular γ=Θ(n^{-2}), not Θ(n^{-1}). This is a bound on the one-minus-second-largest-algebraic-eigenvalue, not a statement about mixing time in a nonlazy periodic chain.

Proof. Uniform chart words form the b-dimensional binary cube with independent signs x_e on free arcs. Its single-coordinate flip has Walsh eigenvalue 1−2k/b at degree k. The stationary reversible resampled class transition is the compression to the class-function subspace; Dirichlet forms are exactly those of the original cube on these functions. The full cube Poincaré inequality gives the lower bound.

Use the class function g=Σ_i s_i² with s the out-minus-in centered score vector. Let B_F be the signed vertex-edge incidence matrix on free arcs oriented in index order, and a=e_0−e_(n−1) the contribution of the pinned Hamilton path (interior contributions cancel). Then s=a+B_F x. In g minus its mean, the linear coefficients are 2 a^T B_F; the quadratic coefficients for pairs of distinct free edges are 2 (B_F^T B_F)_(e,f). The degree-one energy is 4 Σ_free(a_i−a_j)²=8(n−1): each endpoint has n−3 free contacts with other interior vertices, and their mutual edge has squared difference 4. The degree-two energy is 4 Σ_v binom(deg_F(v),2)=2(n−2)²(n−3), since endpoints have free degree n−2, interior vertices n−3. The Rayleigh quotient of this centered class function is (2A+4B)/(b(A+B)), yielding the claimed upper bound. Its score-square is invariant under converse as well.

## Exact order-four gap

With free bit order A=02,B=03,C=13 and forward baseline zero, masks fall into classes transitive {0}, C3+sink {1}, source+C3 {4}, strong {2,3,5,6,7}. The resampled P (rows in that class order) is
```
0     1/3   1/3   1/3
1/3   0     0     2/3
1/3   0     0     2/3
1/15  2/15  2/15  2/3
```
The sink/source antisymmetric vector has eigenvalue zero. On the symmetric subspace the row sums are one, trace is 2/3, determinant −4/45. Thus the other two eigenvalues are (−1/3±sqrt(7/15))/2. The exact Poincaré gap is 7/6−sqrt(7/15)/2, also after merging converses. The global physical arc-flip quotient's different gap is 4/M (as in the archived n=5 2/5 and n=6 4/15).

## Neutral-loop conventions and a quantitative obstruction

The transitive chart word has no neutral free-tile flip because reversing a nonconsecutive arc creates a triangle using any intermediate vertex. In the full physical tournament graph its consecutive arcs are precisely its neutral flips: swapping consecutive vertices realizes the reversal, whereas every longer arc creates a triangle. The loop fraction there is 2/n. For a truly regular tournament any flip changes its score multiset (hence no neutral arc; under converse merge this is still true).

In any tournament, flipping u→v changes the outdegrees d_u,d_v to d_u−1,d_v+1. Preservation of their combined multiset is equivalent to d_u=d_v+1 (cancellation of the unchanged multiset is legitimate). Under a uniformly random labeled tournament and specified arc with direction conditioned, the difference d_u−d_v−1 is the difference of two independent Bin(n−2,1/2) variables. Thus exact probability of the score-neutral criterion is binom(2n−4,n−2)/4^(n−2)~1/sqrt(πn). True isomorphism neutrality has probability 2^{2−n}+O(n^4 2^{−2n}): the twin transposition gives exactly 2^{2−n}, and other witnesses by the signed pair-orbit rank argument of [S276](https://github.com/eliottcassidy2000/proven-conjectures/commit/a2429696709e922535615b243cb3dfedb11ea8e3) give the indicated bound even without spine conditioning. (This last score criterion is for ordinary isomorphism, not an arbitrary converse-merged class.) Hence score-neutral candidates are polynomially common while actual neutral flips are exponentially rare; scores alone are not a neutral-edge classifier.

Three archive lenses: [score fluctuation and expanded Walsh degrees](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), [fixed-spine true-neutral suppression](https://github.com/eliottcassidy2000/proven-conjectures/commit/a2429696709e922535615b243cb3dfedb11ea8e3), and [physical versus chart edge-flow density](https://github.com/eliottcassidy2000/proven-conjectures/commit/60637ee2dbf3017e62ba213964643cad92a4d7f2). Scope: no asymptotic equality to the upper gap bound, no claim of mixing-time transfer, no Chan–Pak proof.
