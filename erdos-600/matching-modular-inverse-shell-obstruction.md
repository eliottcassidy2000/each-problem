# Modular matching inverses retain a signed shell obstruction

The [Pell optimality proof](https://github.com/eliottcassidy2000/math/blob/531e38c42c044f2e71d6258508483a56a7ac9b4a/research/balanced_split_matching_pell_query_optimality.md) covers exact integer-linear inverses. Here is a different necessary condition for an integer-linear decoder that only recovers a named parity at the sharp modulus q=2^k. It avoids averaging over even-order stabilizers.

Fix a target A|A^c. Give each matching coefficient c_M∈Z, and require its weighted read to equal 2^(k−1)x_A modulo q for all histograms. Let C_h sum c_M over matchings with h internal edges in A. Summing the decoder equation over all splits of overlap j (choose the orientation with overlap ≤ k/2) gives
```
Σ_(h≤j) 4^h binom(k−2h,j−h) C_h ≡ 2^(k−1) [j=0]  (mod 2^k)
```
for j<k/2. For the middle row j=k/2, halve every coefficient on the left before imposing the same modulus. The coefficient counts unordered splits of overlap j crossed by a fixed matching of type h: the h internal A pairs must each give one endpoint to that half, the h internal complementary pairs do the same, and exactly j−h of the cross pairs contribute an A label. At the middle overlap both orientations counted the same split. No symmetry division of a congruence is used.

Let A_h denote the shell sums of any exact integer-linear inverse scaled to 2^(k−1), as supplied by the four-label switch. Equivalently the [radial inverse](https://github.com/eliottcassidy2000/math/blob/78efc32753df6bbaae9e59285c112e9f785d89f9/research/balanced_split_matching_closed_inverse_dyadic_precision.md) yields
```
A_h=(-1)^h 2^(k−1−2h) · k/(k−h) · binom(k−h,h).
```
Subtracting the exact shell equations shows, for h<k/2,
```
C_h ≡ A_h mod 2^(k−2h).
```
Indeed the integer triangular matrix on 4^h(C_h−A_h) has diagonal one. For odd k this is the entire shell system. For even k put m=k/2 and write C_h=A_h+2^(k−2h)u_h for h<m. Then the last row gives
```
C_m − A_m ≡ −Σ_(h<m) binom(k−2h,m−h) u_h mod 2.
```
Every binomial in this last sum is an even central binomial coefficient, so the middle shell has fixed parity too. Thus the independent least absolute residues give a lower bound for the signed query budget, even when the decoder is not exact. These shell equations are not asserted sufficient for a physical decoder.

Examples: on eight marks the shell residues require at least 8+0+1=9 signed reads, versus 17 for an exact inverse. On ten marks they require at least 16+4+1=21, versus 41 exact. This leaves a clear modular construction target: a reduction in Pell cost must move within these fixed congruence classes while satisfying the non-radial constraints.

## Eight marks: 17 signed reads are still optimal modulo 16

There is a second bound that couples all shells. Write q=2^k and let L be the sum of the absolute integer coefficients. If L<q, every off-target decoded coefficient vanishes **over the integers**, since its absolute value is less than q and it is zero modulo q. If L=q and any off-target coefficient is nonzero, equality in the triangle inequality means every nonzero query coefficient has the same sign and every queried matching crosses that wrong split. Consequently each off-target split is crossed by either *all* queried matchings or none, since the coefficient cannot have an intermediate nonzero magnitude. A full matching crosses exactly q/2 splits, so this forces all queried matchings also to agree on whether they cross the target. Its coefficient would then be 0 or ±q, contrary to q/2 modulo q.

Thus for L≤q all off-target coefficients vanish integrally. The target coefficient is then ±q/2, since it is q/2 modulo q and has magnitude at most q. These decoders are exact up to sign, and the Pell bound applies. At k=4 the Pell bound is 17=q+1, so 17 is optimal even modulo 16. At k≤3 the exact Pell budget is below q and is again optimal modulo q. At larger orders a strict modular improvement, if it exists, must still use at least q+1 reads once the Pell budget exceeds q.
