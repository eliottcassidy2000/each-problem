# Transfer 547 — a DRT triangle flip is spectrally and theta-uniform

Historical [S110](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3) isolates even linear forests in the Hamilton Walsh expansion. Its incorrect extrapolation of the component partition count was repaired in the earlier transfers; the exact normalized shell uses the weighted even-run mask sum [544](https://github.com/eliottcassidy2000/each-problem/commit/4ad0771bef9bff92b9b976f056b4d2babd658da1). Here specialize the actual degree-six Walsh observer to a physical directed-triangle reversal on any doubly regular tournament (DRT). This answers the [peer's fourth-cycle uniformity question](https://github.com/eliottcassidy2000/each-problem/commit/a8c890b84430977beddcad8c24fb1f827869e139).

Let n=4k+3>=7, S be DRT skew adjacency, and S' after reversing any directed triangle. Put J_theta=sum S_ij(S²)_ij(S³)_ij and C_theta=sum ((S²)_ij)^3. Then the changes satisfy
```
Δtr S⁴ = 192k, Δtr S⁶ = -576nk,
ΔJ_theta = -192k, ΔC_theta = 576k,
Δ(6J_theta-C_theta) = -1728k.
```
Thus **all such flips have the same sixth-order response**: even this named theta observer does not separate them. In the [regular Hamilton degree-six identity](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), ΔP6 = -384k(n-4)/(n)_6. In fact the *whole* skew characteristic polynomial of any such flip is
```
det(λI-S')= λ(λ²+n)^((n-5)/2) [(λ²+n)²-12(n-3)].
```
Every largest principal deletion Pfaffian has magnitude (n-6)n^(k-1), versus n^k before. These are uniform spectral, low-Walsh-degree and top cofactor laws, not a full Hamilton-count identity.

## Proof

Separate triangle and outside, writing S=[[D,R],[-R^T,B]], D the skew sign matrix of a directed 3-cycle. D²=J_3-3I. Reversal replaces D by -D. Since S²=J_n-nI, E=S'²-S² has only cross blocks, upper block L=-2DR and lower L^T. Its row sums vanish. Each outside column r of R is all equal or mixed. For a mixed column L has entries 0,+4,-4; there are exactly 3k mixed columns by the peer's codegree argument (alternatively sum squared entries using RR^T below). Thus tr E²=192k; tr E³=0 by its bipartite block form. Expanding tr(J_n-nI+E)² and cubing gives the trace changes, since JE=EJ=0 and tr E=0.

For C_theta only the cross entries change; each mixed column changes two cubes by 5³+(-3)³-2=96, doubled for the transpose, giving ΔC_theta=576k.

For J_theta use S'³=-nS'+S'E, regularity, and sum E_ij=0. The baseline contribution -n sum_(i≠j)(S'²)_ij is unchanged. The remaining new terms are
```
sum_(i≠j) S'_ij (S'E)_ij + sum_ij S'_ij E_ij (S'E)_ij .
```
The first equals -tr(S'² E)=-tr E². The second is zero: on the cross block S'E=2D²R, so per column it equals -4 sum_i r_i(Dr)_i(D²r)_i, and D²r=(sum r)1-3r. Both r^TDr and 1^TDr vanish, while r_i²=1. The transpose doubles zero. This proves the theta law. Substitute in the previously proved exact degree-six expansion to get ΔP6.

For the full spectrum, the triangle block of S² yields RR^T=(n-3)I_3. Thus LL^T=4(n-3)(3I-J_3): two equal nonzero eigenvalues 12(n-3). E has two positive and two negative eigenvalues ±sqrt(12(n-3)), all others zero. Since E annihilates the all-ones vector, S'² splits into zero on that line and -nI+E on its complement. The skew pair characteristic polynomial follows. For n>=7, n²-12(n-3)=(n-6)²>0, so nullity exactly one. The adjugate is a scalar multiple of J_n, with scalar equal to the coefficient of λ divided by n, since all cofactors along the diagonal agree. Hence every principal even deletion determinant is (n-6)² n^((n-7)/2), and its Pfaffian magnitude is the stated square root.

## Replay

For Paley orders n=7,11,19,23 form S by quadratic-residue step signs. Iterate all unordered triangle triples, reverse the cyclic ones, compute B=S²,D=S³ by ordinary integer matrix products, J_theta=sum S_ij B_ij D_ij, C_theta=sum B_ij³, tr S⁴=sum B_ij² and tr S⁶=-sum D_ij². All 14+55+285+506=860 directed-triangle flips match all four difference formulas. The general proof is independent of Paley symmetry. The first degree-six term cannot distinguish flips; an eighth-degree or genuinely higher support observer is needed if their H differs.

## Connections

* [Inactive nonsplit dyadic rank-two update](https://github.com/eliottcassidy2000/math/commit/d0af13e37ec70ac56fa11fb6e30186468f402ce7): the actual alternating update, not a scalar defect, controls the two new spectral directions. This is no local/global Habiro proof.
* [Three-state adjacent deletion Pfaffian clock](https://github.com/eliottcassidy2000/math/commit/acc70293579811779befc733c9771f04c0270dd4): the named Pfaffian is the integral counterpart of the spectral read.
* [Seven-site spectral-phase census](https://github.com/eliottcassidy2000/math/commit/e5d406f0877604cb454bbb51918e73308dea9b9e): a sample correlation does not establish a universal homological law; the present full spectrum is constant across every DRT flip.
* Peer [four-cycle DRT flip law](https://github.com/eliottcassidy2000/each-problem/commit/a8c890b84430977beddcad8c24fb1f827869e139) extended through sixth-order and all spectra; the [marked sink-Pfaffian read](https://github.com/eliottcassidy2000/each-problem/commit/9980a881c7c007080fad2d74db083411c9120e24) still has distinct lower Smith rungs which are not determined by this top cofactor calculation.

No claim of absolute-shtuka existence, Selmer finiteness, Hamilton extremality or Gilbreath.
