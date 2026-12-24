# 6079 — all column-preserving wedge decoder delays

Sources: [wedge aliquot quarter-clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wedge_aliquot_quarter_clock_rh_bit_20261209/README.md), [aliquot 20 base-nine phase decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot20_base9_tournament_phase_decoder_20261209/README.md), [matrix/tiling dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/quarter_traces_matrix_tiling_transport_20261209/SQUARE_AND_PRODUCT.md). Compare [Kaczynski's rational phase obstruction](https://github.com/eliottcassidy2000/each-problem/commit/24a93dada86242f2ef68c56ba825f9e8e2f328f3): mark the actual phase before deciding whether a shift succeeds.

Let Q=2^k, M=Q², w=x+Qy, F(w)=9w−21 mod M, W(w)={f(x),f(y)} as a multiset, f(a)=min(a,Q−1−a), 0≤a<Q. For k≥3 the source establishes that delays M/16 (k≥5) recover the whole address from two wedge polls. Here is the full classification **among delays divisible by Q**.

## Theorem
For a nonzero residue delay t mod M divisible by Q, the map w↦(W(w),W(F^t(w))) is injective exactly when
k+1 ≤ v2(t) ≤ 2k−4.
Thus at k≥5 there are exactly 2^(k−1)−8 successful column-preserving delays, and the shortest is 2Q, rather than M/16 (the two coincide only at k=5). At k=3,4 none in this class suffice. We make no classification of delays not divisible by Q.

## Proof
Write A=(9^t−1)/8. By the elementary doubling valuation, v2(A)=v2(t): for odd t the geometric sum is odd, and doubling multiplies it by 9^t+1 of valuation one. The exact iteration F^t(w)=w+A(8w−21) mod M fixes x when Q|t, and changes y by u(x)=d(8x−21) mod Q, d=A/Q mod Q. The valuation of d is v2(t)−k.

In the claimed successful interval d is even with v2(d)≤k−4. All shifts u(x) are even nonzero. Therefore f(y+u(x)) differs from f(y): equality would require zero shift or 2y+u(x)=Q−1 mod Q, which is impossible by parity. The unique common multiset entry of the two polls identifies f(x), even when f(x)=f(y) initially. The remaining entries identify f(y) and f(y+u(x)).

The only lifted candidates are x or x'=Q−1−x, and y or y'=Q−1−y.
- Switching x changes u by 8d(Q−1−2x), nonzero because the last factor is odd and v2(d)≤k−4. With y fixed the two final y positions cannot be reflections, since their sum is even.
- Switching y only: equality as actual positions is impossible, and equality by reflection would require 2u(x)=0 mod Q, excluded by v2(2u)=1+v2(d)<k.
- Switching both: equality as positions is impossible by parity; equality as reflections would require u(x)+u(x')=d(8Q−50)=0 mod Q, again excluded by valuation 1+v2(d).
This proves reconstruction.

For v2(t)≥2k−3, the shift 8dx is identically zero and x reflection is invisible. For v2(t)=k, d is odd. Solve (2+8d)x=21d−1 mod Q, which has two solutions separated by Q/2 since v2(2+8d)=1. Put y=x+Q/2 mod Q. Then u(x)=u(y), and 2x+u(y)=2y+u(x)=Q−1 mod Q. Both (x,y) and (y,x) have identical initial and final wedges, because both shifts reflect the y coordinate. They are distinct. This proves the necessity. Identity delay fails trivially.

The number of successful residues is Σ_{j=k+1}^{2k−4} 2^(2k−j−1)=2^(k−1)−8. The same proof applies to every odd multiple, not just powers of two. In particular high-bit readout and full address recovery remain different problems.

## Controls
Direct finite checks for every power-of-two column-preserving delay at k=3..7 matched the criterion (25 tests). For k≥4 the first failing valuation j=k gave exactly M−6 distinct poll pairs for these four checked sizes; this near-injectivity observation is not asserted all-order. For k=3,j=3 it gave 31/64. The successful delay count and failure criterion above are analytic, not based on that near-injectivity observation.

This is an observer theorem on an actual affine residue clock. It does not assert that actual prime differences or successive n in the RH test follow the affine clock. The modular residue is decoded, not shown nonnegative.
