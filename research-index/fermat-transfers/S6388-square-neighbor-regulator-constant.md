# S6388: Exact regulator and real-arc constant for square-sum neighbor growth

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cullen_woodall_rank_three_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

The archived height-growth theorem gives Θ(T^(r/2)) common neighbors on a fixed positive-real number field F. It has an exact asymptotic constant when all labels and square roots lie in F. Let E:v²=∏(z+a_i) for three distinct positive anchors, r=rank E(F)>0, Reg be the determinant of the canonical-height pairing on a Z-basis of the free Mordell-Weil group, τ=|2E(F)_tors|, and let μ be normalized Haar measure on the real identity circle of the open set where z>0. Exclude the finite anchor/infinity conditions. Then
N(T) ~ (τ μ V_r)/(2^(1+3r/2) sqrt(Reg)) * T^(r/2),
where V_r=π^(r/2)/Γ(1+r/2).
Indeed the lattice 2E(F) has covolume 2^r sqrt(Reg), and the height cutoff is canonical squared-radius T/2+O(1). The number of points is τ V_r (T/2)^(r/2)/(2^r sqrt(Reg)) asymptotically by standard lattice packing. Their images on the real identity circle are equidistributed: choose a nontorsion generator, whose image has irrational phase (finite order at a real embedding would imply finite order algebraically). For any nontrivial circle character use the shift by that generator in the expanding lattice ellipsoid; boundary/volume tends to zero, so the average Fourier character vanishes. Translates by finite torsion preserve the same limit. The positive-coordinate set has boundary contained in the finite inverse image of z=0 and infinity, hence its fraction tends to μ (positive). The bounded change of height does not alter the asymptotic, and each nonexceptional first coordinate has exactly the two opposite ordinates, giving the last factor 1/2. This is a regulator-and-arc formula, not a discrepancy rate or a uniform bound as the field varies.
