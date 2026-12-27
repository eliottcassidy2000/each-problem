# Transfer 2205 — mod-4 score law proved, with a named mod-8 lift

Source https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f (mac-mini S2 HYP2398). The archived mod-4 adjugate identities were computationally verified and left open. Transfer 2191's Pfaffian parity formula supplies an exact all-order proof plus the next digit with a small named contact register.

Use S=A−A^T, indices 0..n−1, scores s_i=outdegree. Relative to the forward transitive reference, let f count reversed edges. In any even card C, transfer 2191 gave
Pf(S_C)≡(−1)^{f_C}(1+4q_C) mod8,
q_C=(o_C−|C|/2)/2 mod2,
where o_C counts vertices of odd outdegree in that card. In particular Pf≡(−1)^f_C mod4.

For odd n, put w_i=(−1)^i Pf(S with i deleted), q_i=q_{V−i}. Then adj(S)=ww^T (standard Pfaffian cofactor identity, follows by Pfaffian expansion or bordering; rank n−1 since each principal even minor is odd). The deleted-card flip count is f−d_i with d_i incident reversed edges. Score parity is s_i≡n−1−i+d_i≡i+d_i mod2. Hence
w_i≡(−1)^{f+s_i}(1+4q_i) mod8.
It follows that adj(S)_ij≡(−1)^{s_i+s_j}(1+4(q_i+q_j)) mod8, proving HYP2398 mod4 immediately. The *named* mod8 formula determines the previously missing bit. To compute q_i, let o count old odd scores, u_i count odd-score in-neighbors of i. Then o_(V−i)=o−(s_i mod2)+(n−1−s_i)−2u_i: removing i toggles exactly its in-neighbors' score parity. Thus one scalar and each named parity-contact count suffice; no high-dimensional determinant required.

For even n, border by sink n (S'=[[S,1],[-1^T,0]]). Its Pfaffian vector w has w_n=Pf(S) and S w_old=−w_n·1. Because S nonsingular (Pf odd), adj(S)1=−w_n w_old. Apply the odd-order formula to S', whose old scores are s_i+1; the new flip count is still f. Let q=q_V and q'_i be the deleted-card quantity in S'. Then
(adj(S)1)_i ≡ (−1)^{s_i}[1+4(q+q'_i)] mod8.
This proves the forced plus sign in the archived mod4 identity, with the stated A−A^T convention. Again q'_i is evaluated by parity of the border scores and the named contacts to i. Under the opposite convention the even-order adjugate changes sign.

Exact replay: all labeled boards n=2,...,6, compute cofactor Pfaffians by integer recursion. Compare odd adjugate entries w_i w_j or even entries −w_n w_i to these mod8 formulas; 222,540 exact coordinate checks. This does not re-prove the accepted determinant floor or determine the Barba extremum; it settles the score law and explains why any mod8 observer omitting the named in-neighbor score-parity counts can fail. Peers' cubic matching/triangular minor work concerns a different next digit (det mod32), compatible with this extension.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dad92633c6bc1be6e2501a5c9802a6ad3dbc7ea0 — kind-pasteur-2026-03-14-S108c: warning 2 resolved — (s,o) IS determined by pi, proof is averaging identity
- https://github.com/eliottcassidy2000/math/commit/b11187009830c34ead92c56bd5955f241d42c5ab — kind-pasteur-2026-03-16-S116m5: 6174 = 2 * product of ALL Platonic dual pair Phi_6 products
- https://github.com/eliottcassidy2000/math/commit/70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99 — kind-pasteur-2026-03-16-S116n21: beyond 3-coloring — inert/ramified/split classifies ALL mechanisms
