# The unique cubic circulation in tournament score prediction

For a uniform labeled tournament let X_ij=±1 with X_ji=−X_ij, z_i=Σ_j X_ij, μ=E[X|z], and R_ij=μ_ij−(z_i−z_j)/n. This extends the [score-consistency cost theorem](https://github.com/eliottcassidy2000/each-problem/commit/5856c775eb23e23dbcd94620db1d2937dd4e386d). Work on antisymmetric edge fields with norm summing over i<j. Let P be the orthogonal projection onto divergence-free fields, and w_ij=(z_i−z_j)^3. Define
```
V_n=12n³−12n²−72n+192.
```
The componentwise least-squares projection of R on score polynomials of total degree at most 3 is exactly −4 P w / V_n. In particular
```
E R_ij² ≥ 48(n−2)/(n V_n) = (4+o(1))/n³.
```
A posterior-independent sample of a tournament at the same scores therefore has arc accuracy at least 1/2+1/n+24(n−2)/(n V_n). This lower bound does **not** identify the optimal consistent decoder or its next correction.

## Projection and curl

The projection of R to polynomial fields is divergence-free since the same scalar projection on score polynomials is used in every coordinate and commutes with all sums. It is equivariant and odd under global converse; it is also antisymmetric. Any polynomial field with these symmetries can be averaged over the permutations outside i,j. Using Σ_i z_i=0 and elementary symmetric-polynomial generation up to degree three, its ij entry is a combination of z_i−z_j, z_i³−z_j³, (z_i−z_j)Σ_k z_k², and (z_i−z_j)³. Indeed, the antisymmetric odd cubic is the difference z_i−z_j times an endpoint-symmetric quadratic; outside variables enter only through their sum or squared sum, and outside cubic symmetric terms are killed by antisymmetry. The first three fields are gradients, so the projected space is spanned by Pw.

For each edge put a=z_i−z_j=2X_ij+U, where U is a sum of 2(n−2) independent symmetric unit signs independent of X_ij. Then E[X_ij a³]=12n−16 and E[a⁴]=12n²−4n−24. Since w is score-measurable, E[R_ij w_ij]=−12(n−2)/n. Pointwise divergence-freeness of R gives the same averaged inner product with Pw.

On the complete graph,
```
||Pw||² = (1/n) Σ_(i<j<k) (w_ij+w_jk+w_ki)².
```
This follows by expanding both sides, or subtracting the squared gradient projection ||div w||²/n from ||w||². The curl is 3(z_i−z_j)(z_j−z_k)(z_k−z_i). Its squared mean is 9V_n. To check V_n symbolically, split off the three internal signs. Each external edge contribution to a named z_i is independent of the other external contributions and sums to a symmetric binomial variable of m=n−3 signs. Expanding the squared product uses moments up to sixth order, hence is polynomial of degree at most three in m (each monomial's moment is of degree at most half its total power). Exact finite binomial sums at m=0,1,2,3 give 192,480,1032,1920; thus V_n=12m³+96m²+180m+192, with five additional values checked. Therefore E||Pw||²/binom(n,2)=3(n−2)V_n/n. Dividing the inner product by this gives the claimed coefficient and projection norm. By exchangeability the norm bound applies to each individual mean square.

For the posterior sample Y, the accuracy is 1/2+Eμ_ij²/2. The linear term is 2/n in Eμ_ij², orthogonal pointwise to R after summing edges, or in mean per edge by symmetry. Add the cubic squared norm to obtain the stated bound.

Archive parallels: [Fourier swap of integrals](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22173-L22181) suggests testing a restricted projection exactly; [pair-good decoy classification](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46543-L46552) separates a coherent observed register from what lies outside it; [reciprocal Hamilton polynomial](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68087-L68095) illustrates using converse parity to remove the even bank before reducing the remaining space. This is score-conditioned arc inference, not a Chan–Pak height result.
