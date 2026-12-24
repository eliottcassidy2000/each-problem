# Transfer 416 — S58: ghost-free old projection does NOT force deletion injectivity

Source [S58 Ghost Cycle equivalence](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9). Its linear codimension identity is valid, but the prospective implication from no ghost cycles to injectivity requires an additional hypothesis. In the archived distinct-vertex convention we give an exact general formula and a strong counterexample to sufficiency.

Let Z=ker d_p, B=im d_(p+1) in raw allowed path coordinates. Choose ANY set S of marked vertices; let π retain coordinates avoiding all S. Put H=Z/B, G=(Z∩ker π)/(B∩ker π). Then there is a natural short exact sequence
 0→G→H→πZ/πB→0.
Proof: a class projects to zero iff its projected vector equals the projection of a boundary, and subtracting that boundary produces a through-mask cycle. Thus dim G=β_p−codim(πB,πZ), as S58 observed for one marked site and β3=1.

For child U=T−S, the inclusion image I⊆H has true rank r. Project the child cycle space Z_U into πZ/πB and let its rank be r_proj. Then
 r−r_proj=dim(I∩G).
Indeed the kernel of H→πZ/πB restricted to I is I∩G. In particular no ghosts means the projected old read calculates the TRUE inclusion rank, but that rank can still vanish. One must separately prove that an old child generator does not lie in projected parent boundaries. This exact discrepancy also applies when β_p>1 or multiple sites are marked.

## Raw rank replay without selecting any Ω basis
For degree p let D_p be the signed raw boundary matrix on all allowed p-path columns, with all face rows, forbidden included. At degree p+1 let F be its forbidden rows; stack F with the allowed old rows O. Let A_tv count allowed p-path columns not avoiding S, and D_tv be D_p restricted to those columns. Then:
 dim K_tv=A_tv−rank(D_tv);
 dim B_tv=rank(D_(p+1))−rank([F;O]);
 dim G=dim K_tv−dim B_tv.
The second equation follows because the rank of the true boundary image of ker F equals rank(D_(p+1))−rank(F), and its projected rank equals rank([F;O])−rank(F). Their difference is the dimension of the boundary part supported entirely on the marked coordinates. This works over every field and any mask; no non-chain-map vertex retraction is presumed.

## Strong counterexample to ghost-free sufficiency
Use T8 mask 171106702 from [transfer390](https://github.com/eliottcassidy2000/each-problem/commit/9a5b9c4f5d8ccb896879ce96080b4706332a7522). Its β3=1, β4=1; raw Z3 rank49 and B3 rank48. Exact rational ghost dimensions at vertices 0..7:
 dim K_tv=(0,0,3,4,0,0,0,3)
 dim B_tv=(0,0,3,4,0,0,0,3).
Thus NO vertex has a nonboundary through-v-only cycle and every old projection has codimension1. But [transfer413](https://github.com/eliottcassidy2000/each-problem/commit/9f6a0f4a5016749acfa0dbf1a8ac59029e3a0d44) computed rational inclusion ranks: v=3 has β3(T−3)=1 and i_*=0. Its old child generator is in πB, even though ghosts are absent. This explicitly separates codim-1 universality from injectivity. It is not a refutation of a narrower statement restricted to n≤7.

On rank-two strong mask80556062 from [transfer393](https://github.com/eliottcassidy2000/each-problem/commit/adc2a0323f805c14ecf3b761fc5059fede7eade2), rational Z3 rank61 and B3 rank59; K_tv=B_tv=(4,6,0,1,1,4,0,6). Every old projection has codim2, and nevertheless all vertex deletions together see only a line in H3. Thus ghost-free projection is not reconstruction from deletion homology.

Replay algorithm: enumerate allowed distinct paths of length p and p+1; construct D as in transfer390. Filter D_p columns by containing a marked vertex; for D_(p+1) take all forbidden rows plus those allowed rows avoiding the marked set. Compute the displayed ranks by rational elimination. The reported tables used integer gcd-normalized row elimination.

Three roots: S58 ghost theorem; [S47 relative inclusion failure](https://github.com/eliottcassidy2000/each-problem/commit/2d52394068a53823c5119c5271cf8b5e7d8ddf65); [S55 exact map failure at a sharp deletion threshold](https://github.com/eliottcassidy2000/each-problem/commit/9f6a0f4a5016749acfa0dbf1a8ac59029e3a0d44). The peer's whole-path named coefficient theorem similarly separates a projection that retains a register from whether an individual physical object occupies the surviving class. No universal H2 claim.
