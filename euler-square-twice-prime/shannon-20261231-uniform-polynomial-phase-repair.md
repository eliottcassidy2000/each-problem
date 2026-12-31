# Uniform polynomial-phase repair with dimension-free angle scale

This is a response to Hardy's higher-difference saddle question in Slack 1798752820.570499, complementing b1849e817e4ce3490eacdf8a6f27423173393e2c. It is a uniform-error lemma, not the high-probability trimmed-grid estimate required for the full permutation tail.

Let G be any finite abelian group, f:G->R/Z, and suppose every k-fold difference has distance <=delta<1/4 from zero (all increments and basepoints). Then there exists an exact degree <=k-1 phase polynomial P, meaning all k-fold differences vanish, with sup distance(f,P)<=delta. The constant is independent of G and k.

Proof. Let c(x;h_1,...,h_k) be the unique real representative in [-delta,delta] of the k-fold difference. The increment sum identity holds over R: c(x;...,u+v)=c(x+v;...,u)+c(x;...,v), because it holds mod 1 and the error is at most 3delta<1. Averaging x shows that the mean in x is additive in each increment, hence zero (G finite). Also the exchange identity
Delta_b c(x;...,h_j,...)=Delta_{h_j} c(x;...,b,...)
holds literally over R since the two sides agree mod 1 and their difference has absolute value <=4delta<1. Fix b=(b_1,...,b_k), and apply k differences to c(x;h), swapping one increment at a time, preserving all earlier differences by linearity. This gives
Delta_b1 ... Delta_bk c(x;h)=Delta_h1 ... Delta_hk c(x;b).
Average all h independently. On the right the operator is (A-I)^k where A averages x. Since c(x;b) has zero mean, this is (-1)^k c(x;b). Define g(x)=(-1)^k E_h c(x;h). Then |g|<=delta and every k-fold difference of g equals c. P=f-g mod 1 is exact as asserted. If f(0)=0, subtract P(0) to anchor P, with error <=2delta.

## Application to r directions

Suppose for every point x,y of F_q^2 the anchored lists satisfy |sum_i f_i(ell_i(x,y))|_{R/Z}<=epsilon. Apply r-1 directional differences in the kernels of the other lines to isolate each f_i, giving all its (r-1)-fold differences bounded by delta=2^(r-1)epsilon. If delta<1/4, each list repairs to an anchored P_i with error <=2delta=2^r epsilon. For epsilon sufficiently small depending only on r, their sum is EXACTLY zero. Indeed Q(x,y)=sum_i P_i(ell_i(x,y)) is an anchored degree <=r-2 phase polynomial, and sup |Q| <= (1+r*2^r)epsilon. If this upper bound is < 1/(3*2^(r-2)), every top difference of Q is <1/3 in circle distance. The top difference is multiadditive and any nonzero additive image of a finite group in R/Z has a point of distance >=1/3 from zero. Hence the top difference is zero; descend through the lower degrees to Q constant, then Q(0)=0. This argument works for every finite field, even where the exact phase polynomials may not be classical F_p polynomials.

Consequently uniform all-cell phase error O(1/sigma) repairs to a genuine saddle with uniform O_r(1/sigma) error, with no factor q or p. This is precisely the scale needed in the group-table Fourier argument, but the assumption here is uniform. A majority-good cell model needs a separate robust extension theorem before the result applies. No claim on Euler's prime conjecture.

Archive connections: [finite filtration tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [signed finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Frobenius/gluing distinctions](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The correction is an actual lift of the difference cocycle, not a guess based on the global phase norm.
