# Jackson localization for runner windows: finite polynomial certificate without absolute Fourier tails

2026-12-31. Independent extension of the localized signed-window expansion in [the discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798712668558389) and its [closed-threshold certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798712677930559).

Let f_h on R/Z be the indicator of distance to Z at least h, with 0<h<1/2. Let v_i be nonzero integral speeds, I a window of length L<=1, and M_h(I)=integral_I product_i f_h(v_i t) dt. Set
F_N(u)=N^{-1}|sum_{j=0}^{N-1}e(ju)|^2,
A_N=integral F_N^2=(2N^2+1)/(3N),
J_N=F_N^2/A_N,
g_{h,N}=f_h*J_N.
These are nonnegative normalized kernels, g is in [0,1], and g is a Fourier polynomial of degree <=2N-2. The exact coefficients are c_k B_N(k)/A_N, with c_0=1-2h, c_k=-sin(2 pi k h)/(pi k), and B_N(k)=sum_l (1-|l|/N)_+ (1-|k-l|/N)_+.

**Uniform L1 certificate.** For |u|<=1/2, F_N(u)<=min(N,1/(4N u^2)), using sin(pi |u|)>=2|u|. Split the first moment at a=1/(2N). The inner integral of |u| F_N^2 is <= N^2 a^2=1/4, and the outer integral <= (8N^2)^{-1} integral_a^infinity u^{-3} du=1/4. Thus integral ||u|| J_N(u) du <=3/(4N). Translation of the single interval f_h has L1 change <=2||u||, hence ||g-f||_1<=3/(2N). This works also N=1.

For nonnegative periodic E, partition v_i I into floor(|v_i| L) complete periods and one partial interval: integral_I E(v_i t)dt <= (floor(|v_i|L)+1)/|v_i| integral E. If |v_i|L is integral the +1 can be omitted. Since both f and g are in [0,1], telescoping products gives the exact finite approximation
P_N(I)=sum_{|k_i|<=2N_i-2} [product_i c_(k_i) B_(N_i)(k_i)/A_(N_i)] J_I(k dot v),
|M_h(I)-P_N(I)| <= (3/2) sum_i (L+1/|v_i|)/N_i.
For the full unit interval the error is <= (3/2) sum_i 1/N_i. No absolute convergence estimate, resonance energy, or harmonic shell logarithm enters this error. The approximation is a finite signed sum, not an absolute tail estimate for the unsmoothed coefficients.

**Closed threshold.** Suppose I is a rational closed interval of positive length L, endpoints of denominators <=D, W=max |v_i|. The maximum of the clearance min_i ||v_i t|| on I occurs at an endpoint or at a breakpoint of the lower envelope of piecewise linear functions. A single triangular peak has denominator <=2W; an intersection of opposite slopes has denominator <=2W (equal slopes cannot create a strict maximum). If the whole envelope is constant on a nontrivial interval it would have slope zero on some affine interval, impossible with nonzero speeds. Hence B=max(D,2W) bounds a maximizing time denominator, and the clearance value denominator too. For h=1/n, the rational gap if maximum<h is >=1/(n B). Take h'=h-1/(2nB)>0 and delta=min(L,1/(2nBW)). If max<h then M_h'=0; if max>=h then the W-Lipschitz bound gives M_h'>=delta, including endpoint tangencies. Choose each N_i >= ceil(12 m (L+1/|v_i|)/delta), so the finite polynomial error is <=delta/8. Numerical enclosure of P_N within delta/8 gives total <=delta/4 and the threshold delta/2 decides. All phases at rational h', endpoints are exact roots-of-unity times factors 1/pi; elementary rational interval arithmetic yields any prescribed error. This is a decision certificate for a fixed speed bank, not a uniform bound on speed height or the unrestricted Lonely Runner conjecture.

**Connection.** Positive normalized kernels preserve the physical range [0,1], so the error costs add by telescoping, unlike a signed Fourier cutoff whose l1 coefficient mass grows. The archive's [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), and [band-limited observer](https://github.com/eliottcassidy2000/math/blob/e9304565bfc868a2629a8f846db18bdeb56bd2cf/agents/broadcast/MSG-626-from-opus-2026-03-24-opus-2026-03-24-s312-open-pro.md) give related perspectives on positive normalization, exact finite spectral truncation, and finite observer loss.
