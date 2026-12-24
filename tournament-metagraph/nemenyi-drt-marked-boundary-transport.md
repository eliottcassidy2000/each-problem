# DRT boundary transport: exact marked-vertex shear

Extend [the split boundary pair](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) and [rank-two Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8).

Use the out-Laplacian L=dI-A, n=4t+3, d=(n-1)/2, m=(n+1)/4, c=nm. On the rational sum-zero space L^{-1}=L^T/c. Let Λ be the integer zero-sum lattice, s_i=e_i-1/n, h≡1 (mod n), h≡0 (mod m). Write D(L)=Λ*/LΛ, K(L)=Λ/LΛ*, with pairing B(x,y)=x^TL^{-1}y mod 1 from D(L^T)×D(L). At fixed mark i use α=[Lhs_i], β_i=[hs_i] and opposite α',β'_i. The first lines α,α' are independent of i, since s_j-s_i∈Λ. Write C_i=annihilator of the opposite marked pair, mapping isomorphically to K(L), and let κ_i be its inverse lift.

**Exact transition.** For i≠j, put v=e_j-e_i and k=h[v]∈K(L). Then
```
β_j = β_i + κ_i(k) + u_ij α,
u_ij = m^{-1}(d + A_ji) mod n.
```
Indeed β_j-β_i=h[v] in Λ/LΛ, so its component in K is k and the remaining difference is uα. Pair with β'_i: B(β'_i,α)=-1/n, and B(β'_i,hv)=h²(L_ji-L_ii)/c, hence u=−h²(L_ji-L_ii)/m mod n. Since h≡1 mod n, h²/m≡m^{-1} mod n, proving the display. For converse swap A_ji and A_ij. Their coefficients sum (2d+1)m^{-1}=n m^{-1}=0 mod n, so opposite marked transports have opposite integral shears.

Under changing the mark, any y=κ_i(a), a∈K(L), lifts as
```
κ_j(a)=y+n B(hv,y) α.
```
Here hv is viewed in D(L^T); B(hv,y) lies in (1/n)Z/Z because hv is n-primary, so nB is an integer modulo n. The old β'_i pairing vanishes, and the new β'_j=β'_i+hv, while B(β'_j,α)=-1/n. The first opposite line never changes, so this element is precisely the new annihilator lift. Equivalently the shear is n times the critical-group pairing of h[v] in K(L^T) with a in K(L), since both representatives lie in Λ and the pairing descends to the critical quotients: B(L^TΛ*,Λ) and B(Λ,LΛ*) are integral.

Thus the change of the **critical complement** is read entirely from the named class in the converse critical group. The change of the **second boundary vector** includes the named class in K(L) but also one oriented arc bit; the scalar group alone cannot suffice universally. In the directed triangle n=3, m=1, K=0, and u is 1 or 2 according to the arc, already proving the distinction. The change of mark does not move the first line. This also yields a cocycle consistency check: κ_i(h[e_k-e_i])=κ_i(h[e_j-e_i])+κ_i(h[e_k-e_j]), while the scalar shear for i→j→k must be computed using the changing complement, not an unmarked additive arc count.

Three archive lenses: [ramified Farey six-four fold](https://github.com/eliottcassidy2000/math/commit/0bb64ab884a40dc672b8cd0874f7d5b81fe228b6) distinguishes a named primary partner from a covering edge; [midpoint parity](https://github.com/eliottcassidy2000/math/commit/721c3f52d9086d0adccb0c0c43ba26af34e02637) separates a fixed seam from its orientation; [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) retains marked coordinates before compression. These are connections about presence of a boundary register, not identifications with the DRT pairing. The [peer's runner Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8) similarly cannot recover endpoints from spectrum alone.

## Corollary: the named critical pairing reconstructs the entire DRT

The independently obtained [peer ±2 shear](https://github.com/eliottcassidy2000/each-problem/commit/7b4f647a21a7c9ca3609acdd6862f4aad294d8fa) is exactly u_ij=2 S_ji, for S_ij=A_ij−A_ji. Compare the two ways to change marks i→j→k versus i→k in the above formulas. If v_ij=e_j−e_i,
```
n B(h[v_ij] in K(L^T), h[v_jk] in K(L))
 = u_ik−u_ij−u_jk
 = 2(S_ij+S_jk+S_ki) mod n.
```
The left side uses the actual critical pairing. For n≥7, reduction modulo n is injective on {−6,−2,2,6}, so each signed triangle circulation is recovered exactly. Rooted pair reads suffice: for a single fixed i, replace v_jk by v_ik−v_ij; no new mark is required. The resulting circulations C_ijk=S_ij+S_jk+S_ki determine all unrooted circulations via C_jkl=C_ikl−C_ijl+C_ijk (alternating orientation; equivalently C_jkl=C_ijk+C_ikl−C_ijl). Since S1=0, summing C_abc over c gives n S_ab. Consequently the full named critical-pairing bank at one root determines every arc, even though the abstract critical group does not and an individual critical class does not determine the local scalar shear. This uses n≥7 essentially: the triangle n=3 has trivial K. The reconstruction does not assume a character basis or the spectrum beyond the original DRT identity.
