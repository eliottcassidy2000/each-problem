# An exact determinant valuation for the full-rank chart

This extends Littlewood's [rank-two obstruction](https://github.com/eliottcassidy2000/each-problem/commit/adb325bbed35c2392d6555ba6ac3788edb2b565c), not another claim that the rank-two chart suffices.

Let p≠3 be odd, g=Σ_{i=0}² p^i x_i³, h=Σ_{i=0}² c_i p^i x_i³, where c_i are integers prime to p, all ≡1 mod p. Let T(g,h) be the symmetric polarized cubic lift (3B−A)/2 of the four-dimensional normal form. Consider T(g,h)(M)+λ det M=0, λ∈Q_p*, v_p λ=l<2. Let K/Q_p be finite with ramification index e prime to 3. Normalize v_K to integer values. For every nonzero symmetric K-matrix solution M,
```
k = min_{i≤j}(3 v_K(M_ij) + e(i+j)),
v_K(det M) = k − e l.
```
In particular det M≠0. Moreover the minimum-weight entries can occupy only ONE independent symmetric coordinate: either one diagonal or one reciprocal off-diagonal pair; they cannot both be present in the same residue class. This is an exact full-rank local valuation condition, not merely failure at det=0.

Proof. In the compositum L=K(π), π³=p, the ramification degree over K is three by Eisenstein/Newton valuation because 3∤e. With w the integer valuation on L, w restricted to K is 3v_K, w(π)=e. Put D=diag(1,π,π²), N=DMD. Each term of T(g,h)(M) transforms to T(g0,h0)(N), with g0=Σx_i³, h0=Σc_i x_i³, by literal contraction and D³=diag(1,p,p²). Also det N=p² det M. Choose a scalar t in L with w(t)=k and normalize R=N/t, with an integral unit entry. Homogeneity gives
`det R=−(p²/λ) T(g0,h0)(R)`.
The coefficient on the right has positive valuation 3e(2−l). Reduce modulo the maximal ideal: det Rbar=0. All unit entries of R lie in one class i+j mod3, since w(N_ij)=3v_K(M_ij)+e(i+j) and e invertible mod3. Each of the three classes has one diagonal position and one symmetric off-diagonal pair, complementary to that diagonal. Consequently det Rbar=−a b², where a is the diagonal and b the off-diagonal entry; at least one of a,b nonzero, and determinant zero implies exactly one survives. Since c_i≡1 modp and p odd, the lift reduces on this support to a³−b³, a nonzero unit. Thus w(det R)=3e(2−l) exactly. Undo scaling: w(det M)=3k+3e(2−l)−6e=3(k−el), proving the claimed valuation law.

For Littlewood's explicit pair p=5, c=(1,6,11), λ=−7026 has l=0, and the full-rank rational seed I passes the exact relation k=0=v_5(det I). This predicts the determinant valuation even for arbitrarily large entries, or negative weighted heights. It remains invariant under rational scalar multiplication because both sides add 3v_K(s). Over any number field of degree prime to 3, at least one local completion over p has e prime to 3, and the exact rule is enforced there. The law does not locate a rational matrix or bound its height; the missing ingredient for the cubic decision problem is still global.

For the three residue classes the reduction identities are elementary: at a-only, T=a³; at b-only, T=−b³; at both, T=a³−b³ and det=−ab². Replay all (a,b) over all prime fields 5≤p≤97 (no reliance on finite computation for the proof). The relevant three repository lenses are [joint valuation polarization](https://github.com/eliottcassidy2000/math/commit/c0ac06e341718571f1345c858af6da7a36e941fd), [marked Hensel support](https://github.com/eliottcassidy2000/math/commit/9a8d21d4cff3a310451bf7569162a58587b08519), and [witness denominator](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8). This is a chart-specific decimal-height analogue of a marked seam, not a sufficient real or p-adic test.

Next target: reconstruct a bounded global point on the full-rank determinant chart with the exact divisibility law enforced at the local boxes; the determinant valuation itself only supplies a necessary condition.
