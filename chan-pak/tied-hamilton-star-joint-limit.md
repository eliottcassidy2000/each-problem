# Joint Hamilton flip law on a fixed tied star

Extends the [single tied-edge law](https://github.com/eliottcassidy2000/each-problem/commit/fab828ef487aef7bad49f545c6e3dae882818c8d) and the peer's [high-moment, tie-cancelled remainder](https://app.slack.com/archives/C0CR5PHT4LR/p1798209128583839).

Fix an anchor u and k distinct leaves v_i, with k fixed, and fix the finite tournament on these k+1 vertices. Set x_i=S_(u,v_i). Condition each pair (u,v_i) to have tied scores when its own marked arc is omitted. Let Δ_i be the change of H/EH from flipping only uv_i on the original board, not from successive flips. Write G=I_k+J_k. Then jointly
```
( -x_i n^(5/2) Δ_i/4 )_i  =>  Q - Z U,
Q ~ N_k(0,3G), U ~ N_k(0,G), Z ~ N(0,1/(k+1)), independently.
```
The k=1 law agrees with the earlier theorem. The conditional covariance given Z is (3+Z²)G: the common anchor creates both ordinary correlation and a shared variance factor. This is not the law for independent marked edges.

## The joint tie and the one remaining row sum

Let V_0 be the unmarked vertices, m=n−k−1, and a_{vi}=S_(v,i) for v marked and i∈V_0. Write A_v=Σ_i a_{vi}, L_{ji}=a_(v_j,i)−a_(u,i), and let c_v be the internal score within the marked tournament. The tie conditions become
```
A_(v_j) = A_u + c_u - c_(v_j) - 2x_j.
```
The shifts are bounded even integers. Before conditioning the k+1 row sums are independent m-step fair-sign sums. If b_m is their mass function, then P(tie | marked block) is the sum over A of products b_m(A+fixed shift). Stirling's formula on the correct parity lattice gives Θ(m^(-k/2)); the conditional density of A_u/√n converges to the density proportional to exp(−(k+1)t²/2). For the Riemann-sum tail use b_m(A)≤C m^(-1/2)exp(−c A²/m), obtained from the adjacent binomial ratio and the central coefficient bound. Bounded shifts do not affect the limit.

The empirical Gram matrix (Σ_i L_hi L_ji)/n converges in probability to G: its unconditioned means are 2 on the diagonal and 1 off it, and bounded-variable exponential concentration survives the polynomial conditioning cost. Also each Σ_i L_ji is a bounded shift on the conditioning event.

## Remove the other marked vertices from each pair formula

For a fixed pair use the exact fourth-order expression in the single-edge proof, with the pair-specific opposite rows, plus the uniform higher-shell estimate. On fully tied star rows a nominal degree-six three-wedge derivative is replaced by the touching-site polynomial before estimating the remainder. With L^p, p=C log n, the unconditional degree-six and higher derivative remainder is O(n^−3 log^4 n), and all larger-deviation probabilities are polynomially small of any fixed order by taking C large. This follows from Walsh hypercontractivity and the fixed-edge energy formula; thus the n^(k/2) joint conditioning cost is harmless and the scaled remainder is o in conditional probability.

Write B and Q for the pair's linear and quadratic bracket terms. After deleting the finitely many other marked vertices from their index sets, the change in B is an O(n)-support degree-two polynomial of unconditional squared norm O(n); the change in the wedge part of Q is an O(n²)-support degree-three polynomial of squared norm O(n²). The multiplicity bounds follow from choosing the incident marked coefficient and the named edge or wedge; constants from squares reduce to multiples of ΣL, hence at most O(n) on the event. The explicit correction K is likewise degree three with O(n²) supports. Hypercontractivity at p=C log n again gives errors o(n) for B and o(n^(3/2)) for Q, even after joint conditioning. The rows' common full-pair sum differs from A_u by O(1).

## Gaussian modes conditional on the roots

Use R on V_0 and r=R1. Clean bracket components are U_j=Σ_i L_ji r_i/n and Q_j=Σ_i L_ji(r_i²−(Rr)_i)/n^(3/2). Given marked rows, R is still a fair independent edge array. For any fixed linear combinations of the row vectors, the exact covariance formulas of the single-edge proof after subtracting row means apply; those means are O(1/n) and only a deterministic O(n) term in the unscaled Q is lost. The limiting linear and quadratic covariance matrices are G and 3G. Their cross covariance is zero by Walsh orthogonality. The uniform Rademacher-to-Gaussian argument works for each linear combination of these variables: Taylor replacement costs O(1/n), the quadratic Gaussian operator norm is O(n^(-1/2)), and projecting its matrix off the one linear direction costs o(1) in L². Diagonalization gives the Gaussian limit. Cramér–Wold and the uniformity give jointly independent limiting linear and quadratic vectors, independent of A_u/√n in the limit. The exact flip factor is −4x_i; multiplication of the row sum by U_i gives the displayed joint limit.

Three archive lenses: [one-sided versus shared two-scale sliver](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17682-L17695) warns that combining conditional observations changes feasibility; [mirror-orbit separation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33165-L33173) keeps the hard joint configuration separate from single-face projections; [unordered bucket and staircase bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60323-L60335) motivates locating the common mode before using the separate counts.
