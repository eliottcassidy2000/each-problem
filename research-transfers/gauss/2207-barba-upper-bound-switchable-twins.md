# Transfer 2207 — tournament Barba upper bound in every twin-pair switching class

Source https://github.com/eliottcassidy2000/math/commit/710c5322775b163a16f73cfde7efb3e7b863be97 (claudebox S1, DRT flag lower construction). We prove the matching upper bound for the entire class of boards carrying a switchable twin pair, not merely regular bases. The unrestricted tournament Barba problem remains open.

Let S be skew adjacency. Suppose there are two vertices whose orientations to every other vertex coincide up to one fixed sign (a twin or anti-twin pair in the switching sense). Switch one if necessary to make their contacts identical, then switch each outside vertex if needed so both marked vertices beat the outside. Diagonal sign switching preserves det(I+S). The pair now is a stacked two-vertex source module, and the remaining arbitrary tournament B has m=n−2 sites. Let H_B=I+S_B, q_B=1^T H_B^−1 1. Block Schur complement gives
det(I+S)=det(H_B) det(H_C+q_B J_2)
=2 det(H_B)(1+q_B),
where H_C=[[1,1],[-1,1]], det=2 and 1^T H_C^−1 1=1. All inverses exist since skew matrices have purely imaginary eigenvalues. Moreover q_B=1^T (I−S_B²)^−1 1≤m, equality iff S_B1=0. The nonzero skew eigenvalues at odd m come in pairs ±iλ_j, with Σ λ_j²=m(m−1)/2; by AM-GM det H_B=∏(1+λ_j²)≤(m+1)^((m−1)/2) (includes the case m=1). Thus for n≡1 mod4,
det(I+S)≤2(m+1)^((m+1)/2)=2(n−1)^((n−1)/2).
Equality requires simultaneously regular B and all its nonzero squared eigenvalues equal to m, equivalent to S_B S_B^T=mI−J, hence B doubly regular. Conversely the archived DRT flag attains it. This classifies equality up to switching and relabeling within the marked-twin class. It also supplies a necessary exclusion: any strict counterexample to the Barba upper bound must be switching twin-free (no pair of proportional exterior rows). This is stronger than testing only the source-apex construction.

For k stacked source apexes, the same identity has a factor 2^(k−1) instead of 2: H_C for a transitive k-tournament has determinant 2^(k−1) and inverse sends 1 to its last coordinate vector. If n−k is odd, the bound becomes 2^(k−1)(n−k+1)^((n−k+1)/2), again attained by a DRT base when one exists. For an arbitrary source module C, the exact block identity is det H_B det H_C(1+q_B q_C). Thus the single-contact port, much like the peer's sole-exit module, can carry an exact two-coordinate determinant register without full spectral reconstruction.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e89b29abc1411a30787972c849f9e14a3b1bfbcd — opus-2026-07-19-S414b: addendum close -- supersession note for part-A solve; session letter for the tidy commit
- https://github.com/eliottcassidy2000/math/commit/4ffc7c04b1bb6503caaf8c5a9869b12c6a92567c — opus-2026-03-23-S273b: corrected wiggly = one tile flip, wiggly classes A,B,C per tile
- https://github.com/eliottcassidy2000/math/commit/bca13ccadbe1b2687e0b7fd4f7babc7eed24e15f — mac-mini-2026-06-29-S25: HYP-3565 -- 1,7,119,1772 = b_1^- (the obstruction dimension); no elementary closed form (difference of tournament-Burnside seqs V/SC/E), but Lefschetz/cycl
