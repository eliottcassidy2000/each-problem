# S6374: Nearest integral four-width profile for the perfect-number target

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_ten_boundary_flip_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

Consider the target F_s(w)=2s²4^w−s2^w+e, e=±1, for s a positive power of two. The archived marked-visit formula forces H(w)=sum_k k!(k−1)! B_k S(w,k), B_k nonnegative integers. Algebraic inversion in the first four widths gives the target coefficients
B1*=8s²−2s+e, B2*=12s²−s, B3*=4s², B4*=s²/3.
The fourth-difference functional H4−6H3+11H2−6H1 is divisible by 144, while its target value 48s² is 48 mod144. Let errors E_i=H(i)−F_s(i). Then E4−6E3+11E2−6E1≡−48 mod144. Therefore max_i |E_i|>=2, since the coefficient absolute sum is 24. If max<=2, the only possible congruent sum in [−48,48] is −48, requiring exact equality in the triangle inequality. The unique error vector is (2,−2,2,−2). Its inverted coefficients are B1*+2, B2*−2, B3*+1, (s²−1)/3; all nonnegative integers, including s=1. Thus the exact minimum L-infinity error in the relaxed integer coefficient cone is 2 and it has a unique four-reading pattern (both target signs). This is only an arithmetic relaxation, not existence of a physical tournament with those coefficients. In particular if a physical profile lies within two at all four widths the whole signed pattern is forced; the fourth reading cannot be repaired independently of the earlier three.
