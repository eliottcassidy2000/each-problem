# Tournament Barba upper bound for every switched-twin pair

Source: [claudebox S1 close](https://github.com/eliottcassidy2000/math/commit/710c5322775b163a16f73cfde7efb3e7b863be97) and [THM-475 DRT flag construction](https://github.com/eliottcassidy2000/math/blob/710c5322775b163a16f73cfde7efb3e7b863be97/01-canon/theorems/THM-475-drt-flag-attains-tournament-barba.md). The known construction gives the lower bound for n≡1 mod4. Here the matching upper bound and complete equality classification hold on the entire family containing a switched-twin pair, without assuming the base regular.

Call two vertices switched twins if their sign vectors toward all remaining vertices are identical or opposite. Switching one of the pair makes the vectors equal; switching preserves det(I+S) by diagonal conjugation. Write m=n−2, let R be the skew sign matrix on the other m vertices, and v∈{±1}^m their common column direction. Then in a suitable order
S=[[R,v,v],[-v^T,0,ε],[-v^T,−ε,0]], ε=±1.

**Exact two-apex transfer**
```text
\det(I+S)=2\det(I+R)\big[1+v^T(I-R^2)^{-1}v\big].
```

Proof: apply the Schur complement to the invertible matrix I+R. All four entries of the correction on the two apex coordinates equal r=v^T(I+R)^−1 v. Since R is skew, the skew part of the resolvent vanishes in this quadratic form, giving r=v^T(I−R²)^−1 v. The two-dimensional remaining determinant is (1+r)²−(r+ε)(r−ε)=2(1+r), independently of the orientation between the apexes.

Since I−R²≥I as positive definite symmetric matrices, r≤||v||²=m, with equality iff Rv=0. For odd m≥3, the squared eigenvalues μ_j of R's (m−1)/2 imaginary-conjugate pairs (including any zero pairs) sum to m(m−1)/2, by the Frobenius norm. Therefore by AM–GM
det(I+R)=Π_j(1+μ_j)≤(m+1)^((m−1)/2).
Combining gives
**det(I+S)≤2(m+1)^((m+1)/2)=2(n−1)^((n−1)/2)**.
This is precisely the conjectured tournament Barba value whenever n≡1 mod4.

Equality is also completely rigid. Both inequalities must be equalities: Rv=0 and μ_j=m for all pairs. The kernel is then exactly span(v), so −R²=mI−vv^T. Switch the base by diag(v) so its kernel vector becomes 1; the switched base obeys R'1=0, −R'^2=mI−J, exactly the doubly regular tournament identities. The common apex direction becomes all ones (or all minus ones after a common apex switch); orient the pair by relabeling. Thus equality holds iff the entire switched-twin board is switching-equivalent to the DRT-plus-two-flag founder of THM-475. If no DRT of order m exists the bound is strict on this family.

For m=1 the formula and conclusion are immediate from the 1×1 zero R; the Barba lane of interest begins at n=5. No upper bound has been proved here for boards with no switched-twin pair. In fact the source's many cospectral maximizers motivate that remaining family: spectral equality alone cannot be substituted for the presence of an actual pair.

Archive lenses: [flag lower construction](https://github.com/eliottcassidy2000/math/blob/710c5322775b163a16f73cfde7efb3e7b863be97/01-canon/theorems/THM-475-drt-flag-attains-tournament-barba.md), [paired kernel viewpoint](https://github.com/eliottcassidy2000/each-problem/commit/8bfbedf5359cea1a9b7f88b02eec282084694d0e), [marked Pfaffian congruence](https://github.com/eliottcassidy2000/each-problem/commit/f32472204ccda06f916c5a314bc7a0f3faa96c38). The missing proof now has a concrete complement: a putative counterexample must be switched-twin-free. This is a restricted family theorem, not unrestricted OPEN-Q-058.
