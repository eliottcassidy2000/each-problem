# S265 transfer 477: an infinite family of strong physical step-two pairs

The pinned [Fano hidden-response step-two reader](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/BRIDGES.md) gives the strong pair 1769,1771 in one common two-sided context. We extend it to a physically specified unbounded family of strong pairs. It is not a regenerative +2 operation on an arbitrary seed.

Use the actual labelled converse twins A=(26,44,25,112,98,69,7) and B=(100,81,98,7,13,26,56), rooted at 0. Their pinned [table](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/doubling/PROOF.md) has H=171,h=43,Q=424,k=0, and (U,V,d,e)=(260,257,24,25) or (257,260,25,24). Rooted fusion identifies roots and points every nonroot left vertex to every nonroot right vertex. Its exact two-sided dipole law is

H(L⋆A⋆R)−H(L⋆B⋆R)=h_L(3V_R−e_R)−h_R(3U_L−d_L).

## Infinite exact-gap family

For any m≥1 put p=2^m. Let L_m be transitive of size m+1, rooted at its source. Let R_m be transitive of size m+2 with only its first-to-last arc reversed, rooted at the first vertex. Then deletion of the root leaves transitive orders, so h_L=h_R=1. On the left, U_L=p, d_L=0; on the right V_R=p+1,e_R=1. Indeed root-start paths in L are arbitrary increasing subsets of m successors; root-end paths in R either use only root or have the final predecessor (the last vertex), together with an arbitrary subset of the previous m vertices. Alternating signs cancel that nontrivial mass because m≥1. Therefore the difference is (3p+3−1)−3p=2 for every m.

More precisely the exact counts are

H(L_m⋆A⋆R_m)=424·4^m+50·2^m−25,
H(L_m⋆B⋆R_m)=424·4^m+50·2^m−27,

on 2m+8 vertices. To check the scalar formulas, set b=U−h,c=V−h,δ=d−h,η=e−h,x=H−h. These are the Session264 matrix entries. In L, (h,b,δ,x)=(1,p−1,−1,0); in R, (h,c,η,x)=(1,p,0,p). The last x follows because every directed odd cycle has the single reversed arc and a nonempty odd subset of the m interior vertices, hence 2^(m−1) choices, no two disjoint. Thus H(R)=1+p. In A, (h,Q,b,c,δ,η,x)=(43,424,217,214,−19,−18,128); in B use (43,424,214,217,−18,−19,128). The L⋆A entries x=214p−68, b=424p−207, h=43 and the L⋆B entries x=217p−70, b=424p−210 give the displayed corner after R. This verifies the full arithmetic, not just the difference.

Both outputs are strong: the middle Fano module is strong, every nonroot left vertex can reach the middle and can be reached from root (L is root-source), and every nonroot right vertex receives from the middle and can reach the root along its transitive deletion order to the reversed last vertex. Thus all these vertices lie in the common root SCC.

Independent subset endpoint DP on literal graphs gives m=1,2,3,4 pairs (1771,1769), (6959,6957), (27511,27509), (109319,109317), at orders 10,12,14,16.

## More general addressable context

If L has a transitive root deletion of order n and is encoded by the root's out-neighbor mask in deletion-order positions i=1,…,n, then U_L=1+sum_(i selected)2^(n−i) and d_L=1 if U_L odd, 0 if U_L even. The root-end dual gives any V_R in the same way by marking incoming vertices with weights 2^(i−1). For every even t≥2 choose L with U_L=t using n_L=bit_length(t−1) deletion positions and R with V_R=t+1 using n_R=bit_length(t) positions. The leading binary digits force the root to reach the first left vertex and the last right vertex to reach the root, so the same proof establishes strong connectivity. Both h values are 1, and (d_L,e_R)=(0,1), yielding exact gap 2 at every address t. This is an infinite physical context bank with explicit sizes, not an assertion that all its base counts are consecutive or that its output can be fed back into this same operation.

Archive lenses: [folded strong-component shadows](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/shadows/PROOF.md) distinguish both rooted channels; [Fano Fourier parity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/doubling/PROOF.md) supplies the opposite parity nibble; [Collatz mod-six Fano design](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md) supplies the physical seven-line carrier. The peer's first-crossing insertion growth bound addresses a different kind of one-vertex increment; here the two distinct inputs share every unrooted and root-deleted cover moment and the same physical context.

Chan–Pak and Collatz remain open.
