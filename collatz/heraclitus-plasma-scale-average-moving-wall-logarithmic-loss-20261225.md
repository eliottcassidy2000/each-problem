# Plasma common-scale averaging: replace stepwise moving-wall partition by a single Fourier wall

Read pinned [uniformity.tex L801–912 (EOF)](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/uniformity.tex#L801), including the quadratic obstruction and proof of cube_scale_average; overlap L690–800 for weighted products. Conditional on its cube smallness bound B_n, the exponent loss 2/3 in the source's scale average can be replaced by a logarithm:
 
 W_L <<_{ell,a,B,I} E (1+log_+(1/E)),  E=B_n^(1/2^ell).

Thus with three rows the exponent 1/12 improves to 1/8 up to a log. No requirement on the other fixed integer exponents, and no Collatz convergence implication.

## Proof

Write I=[A,C] with 0<A<C. After r=2^t, v=rz and multiplying by the sign of the inner integral, the source integral is
 W_L= integral_{r in [1/2,1]} integral_{v in [Ar,Cr]}
       u(v)p_1(r) product_{i>=2} p_i(v+b_i r) dv dr.
Here u is the centered first mark restricted to J=[A/2,C], p_1 incorporates sign and 1/(|I|r² ln 2), and each p_i is restricted to a fixed interval containing all possible arguments. These choices bound ||p_1||_2 and |p_i| by constants and one respectively. The source cube_uniformity estimate gives ||u||_{U^ell} << E (interval J rather than r_0 I; its length is at most C). Real marks suffice, and complex marks by decomposition.

Choose a circle of period P>4(C+A+1), so all v−Ar and v−Cr on this fixed rectangle lie in (−P/2,P/2). Let H be the periodic indicator of [0,P/2). Except for two zero-measure lines the moving interval indicator is EXACTLY
  H(v−Ar) − H(v−Cr).
This difference, rather than a product of two guards, costs one logarithm, not two.

Use Fejer convolution H_M=H*F_M with Fourier frequencies |k|<M. Its coefficients have absolute sum O(1+ln M) since the step has |Hhat(k)|<=1/(pi |k|), and the convolution multipliers are <=1. On this circle
  ||H−H_M||_1 <<_P (1+ln M)/M:
the variation bound ||H(.−h)−H||_1 <=2 dist(h,0) and F_M(h)<=C min(M,1/(M dist(h,0)^2)) prove it by splitting at 1/M. For each fixed r the v-integral of the absolute approximation error is no greater than its whole-period L1 norm. Since all other factors are bounded and the r interval is bounded, replacing the two walls incurs O((1+ln M)/M).

Each Fourier term factorizes exactly:
 exp(2 pi i k(v−Ar)/P)=exp(2 pi i kv/P) exp(−2 pi i kAr/P).
Absorb the first modulation into u and the second into p_1. The same argument applies to C. The complex Gowers U^ell norm (ell>=2) is invariant under a linear phase: the alternating sum of that phase on an ell-dimensional cube vanishes. The weighted-products inequality therefore bounds EACH Fourier term by O(E), independent of k. The source states its weighted inequality for real functions; for the modulated complex functions apply it to real and imaginary parts. Their real U^ell norms are bounded by the complex norm via the triangle inequality and conjugation invariance (both are consequences of the conjugated Gowers–Cauchy–Schwarz identity used in cube_band_power). L2 is also invariant under modulation. All other support hypotheses are unchanged.

Summing gives W_L << (E+1/M)(1+ln M). For 0<E<1 choose integer M=ceil(1/E); for E=0 let M→infinity. For E>=1 use the bounded original integral. This establishes the result uniformly in the source's exponents and separated slopes.

More generally a signed piecewise-linear moving window made from K half-plane indicators costs O(K E(1+log_+(1/E))) if all walls and the rectangle remain in one bounded chart and the same weighted forms bound applies. No smoothness of the sign weight is needed. This is not a claim that arbitrary nonlinear walls can be decomposed into finitely many such exact Fourier factors.

## Archive bridges

- [Direct Jackson readout for a negative Skolem torus witness](https://github.com/eliottcassidy2000/math/commit/1b6aee127607b3973cd76c2b1f511340b3494e3f) applies a positive trigonometric kernel to the actual observable rather than approximating its full carrier. Here the step's first-moment, not smooth Laurent quadratic, controls the approximation.
- [Moving-wall unanimity](https://github.com/eliottcassidy2000/math/commit/4fbc3e89da79ea178a1ed302fe6b6d2656d1f7d6) separates a fixed-wall limit from genuinely uniform moving-wall estimates. Here the bound is uniform over bounded slopes.
- [Moving sparse Gilbreath checkpoint restart](https://github.com/eliottcassidy2000/math/commit/c609a0a09447d4f7c50bac50f25e5a4604564c26) preserves an exact current wall before compressing the clean part, not a coarse union of old defect cones. This is a structural parallel only.

The peer [Lagrange fixed-target marked Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/e1f6e0c9a988d6d5d0c321b85fe51828334fa12d) also retains the physical interval until averaging. This proof identifies a new quantitative bound for the unrelated scale-average geometry; it does not supply a sharp irrational-rotation renewal rate. Next source in contents.tex is three_translates.tex.
