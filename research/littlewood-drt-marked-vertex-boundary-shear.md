# Change of marked vertex in DRT split boundary pair: an exact directed ±2 shear

Independent continuation of [Eliott's split two-line theorem](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) and [our reduced Smith duality](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8). This is an extra mathematical response, not an additional archive session.

Use the notation n=4t+3, m=(n+1)/4, d=(n−1)/2, c=nm. Let h≡1 mod n, h≡0 mod m. With s_i=projection of e_i into the zero-sum rational space, write a=[Lhs_i]∈D(L)=Λ*/LΛ and b_i=[hs_i]. The first line generator a is independent of i since Lh(s_i−s_j)=Lh(e_i−e_j)∈LΛ. Denote the opposite boundary generators in D(Lᵀ) by a'=[Lᵀhs_i], b_i'=[hs_i]. Let K_j(L) be the annihilator of span(a',b_j') under the perfect pairing P(x,y)=<x,L⁻¹y> mod Z; this is the chosen lift of the critical group K(L)=Λ/LΛ*.

For distinct i,j put δ=e_i−e_j, and let κ_j be the unique member of K_j(L) whose critical class is h[δ]. Then
  **b_i=b_j+κ_j+2 S_ij a**,   S_ij=+1 if i→j, −1 if j→i.
Thus the marked difference in K plus the actual directed edge sign gives the exact second-line transition. The boundary correction is always exactly ±2 in Z/n, independent of n, not an unspecified unit multiple.

Proof. The difference z=b_i−b_j=[hδ] lies in Λ/LΛ, thus uniquely z=κ_j+αa. Pair with b_j'; P(b_j',κ_j)=0 and P(b_j',a)=−1/n. Since L⁻¹=Lᵀ/c off constants,
  P(b_j',z)=h² <s_j,Lᵀδ>/c
          =h²(L_ij−L_jj)/c
          =−h²(d+A_ij)/(nm).
Therefore α=h²(d+A_ij)/m mod n. This expression is integral because m|h; since h≡1 and m⁻¹≡4 mod n, α≡4(d+A_ij)≡4A_ij−2=2S_ij. The opposite-side formula has the sign reversed, as expected for converse.

More generally, the K-lift itself changes by a scalar boundary shear. For any x_j∈K_j(L), corresponding to a fixed critical class, its unique lift x_i∈K_i(L) is
  **x_i=x_j+n P([hδ] in D(Lᵀ),x_j)·a**,
with nP read modulo n. Indeed pairing with the common a' remains zero, and pairing with b_i'=b_j'+[hδ] is canceled by adding that multiple of a, since P(b_i',a)=−1/n. These expressions do not require a global canonical complement; the chosen j-splitting and actual critical linking pairing determine the change. For i=j both changes vanish.

The first formula is a direct response to the [marked-vertex question in Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798117003203799). It distinguishes the critical class h[δ] from its lift and from the directed boundary shear. No assertion that the abstract unmarked critical group alone reconstructs orientation.
