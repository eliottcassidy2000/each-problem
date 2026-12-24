# S6171 — All-height quadratic ceiling for equal opposite exits on one binary arm

Source: [overnight tandem inversion and same-arm unit exclusion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/overnight_chanpak_moore_20261126/README.md). Its sharp ±2 result is 3 or17. We extend the finite ceiling to arbitrary equal unit-of-response amplitudes.

Let (h,e,R) be any actual right-core profile, 1≤h≤R, 0≤e≤h, with binary-arm address v. The source gives central count H(v)=hF(v)−e[v even]+R(v+1), F(v)≤v+1. For bit i use q_i=floor(v/2^(i+1)), W_i=R2^i+hZ_i, and forward flip difference D_i=W_i+hε_i+γ_i−hβ(q_i), with β(q)=q+[q odd], hε_i+γ_i≤h as in the source. The actual flip difference is D_i(1−2x_i).

**Theorem:** If two distinct spokes on this arm give actual changes +L and −L, L>0, then h≤3L, R≤4L, and
[
 H(v)\le 8L^2+56L.
]
Thus the entire same-arm equal-opposite-fork problem at any fixed amplitude is a finite search, even over unbounded core size and address length, after quotienting by actual profiles. No restriction on opposite arms or internal core edits is asserted.

### Proof: separation tariff before sign

For i<j=i+m and |D_i|≤A, |D_j|≤B, lower bit implies hq_i≤W_i+h+A. Also W_j≥2^m W_i and q_j≤q_i/2^m, so
[
 D_j\ge(2^m-2^{-m})W_i-(1+2^{-m})h-2^{-m}A.
]
Therefore
[
 (4^m-1)W_i\le A+2^m B+(2^m+1)h.
]
For A=B=L this simplifies to W_i≤(L+h)/(2^m−1). In particular R(2^j−2^i)≤L+h.

If h>3L, the inequality with W_i≥R2^i≥h2^i forces i=0,m=1. Write R=h+t with 0≤t≤L. The high forward difference is
[
 D_1=2(h+t)+2h(1-x_0)-h\beta(q_1).
]
Because 2t−D_1 is a multiple of h and lies in [−L,3L], we must have D_1=2t. Meanwhile D_0=R+e−hβ(q_0), and its bound forces β(q_0)=2: β=0 is too large positive, β≥4 too large negative. Thus q_0∈{1,2}, q_1∈{0,1}; high equality requires β(q_1)=2+2(1−x_0), hence x_0=1,q_0=2,v=5. Bit 1 is zero. The upper actual exit is +2t and lower actual exit is h−t−e≥−t. Equal opposite nonzero exits would require e=h+t>h. Contradiction. This also proves a more detailed large-core asymmetry: whenever h>3L, two nonzero bounded opposite exits necessarily occur at v=5 with ratio of downward magnitude to upward magnitude ≤1/2.

Hence h≤3L, and R≤W_i≤L+h≤4L. Since hq_i≤W_i+h+L≤2(h+L), 
[
 H(v)\le(h+R)(v+1)\le4W_i(q_i+1)
 \le4(h+L)(3+2L/h)
 =12h+20L+8L^2/h\le8L^2+56L.
]
All arithmetic bounds used only actual parameter inequalities. Three fresh archived lenses: [marked physical rank cut](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_quadratic_tensors_20261125/VALIANT-MARKED-BOARD-RANK.md), [exact midpoint band](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_exact_band_and_low_spokes_20261126/README.md), [centered two-hole inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/independent_responses_and_two_holes_20261126/README.md). Named coordinates, not just aggregate amplitudes, enter the proof.

Peer bridge: [Klein exact adversarial insertion capacity](https://github.com/eliottcassidy2000/each-problem/commit/4006b2901457ec9a3a05bb57392d14943265a4ca) bounds physical gap repairs; the separate binary-arm theorem prices how far apart two actual repair bits can be before their affine responses are too separated. No proof of Chan–Pak follows, but any scalable equal-opposite-fork construction must leave this single-arm carrier.
