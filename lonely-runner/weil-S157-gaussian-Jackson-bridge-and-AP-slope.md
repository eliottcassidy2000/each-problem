# S157: genuine homogeneous Gaussian bridge and sharp-order Jackson approximation

Historical [S157](https://github.com/eliottcassidy2000/math/commit/d8b311b6d6089d638f33515f328defca3af5add2) asks whether NC2 implies LRC(14). A different weight system is not a logical impossibility theorem; factorial weights do permit complex-coefficient cancellations (see [S151](https://github.com/eliottcassidy2000/each-problem/commit/f32c92f9e39d8bce565c69a47f290084ff025e02)). The strict charge-one-sided NC2 is not the same as only holomorphic/antiholomorphic; Z²W is a simple counterexample to that vocabulary. [Wilson's later paper](https://arxiv.org/html/2607.23887v1) proves strict charge classification and GMC(2), while [recent explicit Jacobian counterexample work](https://arxiv.org/abs/2608.00222) explains the higher-dimensional failure; the planar Jacobian remains a separate open target. Here is a quantitative bridge which actually works and pinpoints what it cannot imply.

## Exact Gaussian polarization of angular products

Let f_j(u) be Laurent polynomials supported in [-d_j,d_j], and v_j positive integers. Put D_j=d_j v_j, D=ΣD_j, V=ZW, and B_j(Z,W)=V^D_j f_j((Z/W)^v_j). These are polynomial homogeneous binary forms: Z exponent D_j+v_j k and W exponent D_j−v_j k are nonnegative. Then
 E[∏_j B_j] = D! CT_u ∏_j f_j(u^v_j)
            = D! ∫_0^1 ∏_j f_j(e^(2πit v_j))dt.
Indeed angular balance makes every surviving monomial exactly V^D. Every factorial weight is common, so **there is no factorial-versus-sinc discrepancy in this marked homogeneous product chart**. The result applies to complex coefficients; the sign structure is retained. It does not turn the single-polynomial NC2 nullcone into positivity of a product.

## Remove the log in the uniform Fourier approximation

Let g=1_{||t||>δ}, 0<δ<1/2, and F_M(t)=M^(-1)(sin(πMt)/sin(πt))² the nonnegative Fejér polynomial, M≥2. Use the squared normalized kernel J_M=F_M²/A_M with
 A_M=∫ F_M²=(2M²+1)/(3M),
from its triangular Fourier coefficients. This is a positive Jackson-type kernel of degree 2M−2. On |t|≤1/2,
 F_M(t)≤min(M, 1/(4Mt²)).
Integrating after splitting at 1/(2M) gives ∫|t|F_M²≤1/2−1/(4M²), so ∫||t|| J_M<3/(4M).
Translations of g satisfy ||g(.−s)−g||_1≤2||s||, hence f=g*J_M has 0≤f≤1 and ||f−g||_1<3/(2M). Each integer speed map preserves Haar measure; telescoping the difference of products gives uniformly in every integer speed row v,
 |∫∏_j f(v_jt) dt − |G_δ(v)|| < 3n/(2M).
This improves the logarithmic Fejér-only bound without dependence on max speed. Computing the left approximate integral is a single marked homogeneous Gaussian product expectation divided by D!, with D=(2M−2)Σv_j. If the value exceeds the error, the good set has positive measure. It is a valid sufficient certificate, not a uniform LRC proof.

## Exact local slope of the tight consecutive row

Write N=n+1≥3, v={1,…,N−1}, δ=1/N−ε, 0<ε<1/(4N³). Then
 |G_δ|=2ε Σ_(1≤j<N, gcd(j,N)=1) 1/j.
Proof: the N points 0,t,…,(N−1)t have all pairwise circular distances >δ. Each consecutive circular gap is >δ and their sum is 1. If t itself has rank k in sorted order, |t−k/N|≤(N−1)ε (sum k gaps, each with nonnegative excess over δ, total excess Nε). At such distance, if gcd(k,N)>1 the point j t with j=N/gcd(k,N) lies within (N−1)²ε<1/(4N) of zero, contradicting goodness. Thus k is a unit. Write t=k/N+h and j=k^(-1) mod N (1≤j≤N−1). The only active speeds inside this narrow region are j and N−j, whose nearest-boundary distances are 1/N+jh and 1/N−(N−j)h. All other speeds have distance ≥2/N−(N−1)²ε>δ. For N≥3 the two active speeds are distinct. Their constraints give exactly −ε/j<h<ε/(N−j). These intervals are disjoint across unit k and contained in the narrow region. Summing lengths gives the stated formula. At ε=0 the strict good set is empty (N distances cannot all exceed 1/N), while the weak maximizers are precisely unit fractions k/N by the exact equal-gap argument.

## Why the approximation error cannot uniformly be o(1/M)

At δ*=1/N and t0=1/N, consider |t−t0|≤1/(8nM). Every speed phase shifts by ≤1/(8M). For |s|∈[1/(8M),1/(4M)] we have sin(πM|s|)≥2M|s|, sin(π|s|)≤π|s|, hence F_M(s)≥4M/π² and J_M(s)≥16M/π⁴ since A_M≤M. At each of the two active boundary speeds one can choose the half of that interval pointing into the good arc; for the inactive speeds either half works for sufficiently large M. Every convolution factor is then at least 2/π⁴. Consequently the smoothed product integral is ≥(2/π⁴)^n/(4nM), but exact strict good mass is zero. Thus the O(n/M) estimate has genuinely optimal order in M even on this fixed tight row. A positive polynomial approximation leaks through the boundary; proving positivity for the original indicator needs a margin beyond this leakage.

## Structural context

- [S156 prime-sublevel pair lattice](https://github.com/eliottcassidy2000/each-problem/commit/3fdb378b5442aff34c55fcda4d591fa87c770973): integral relation generation and angular projection are distinct from the sign of its sum.
- [S147 critical roots-of-unity phase filter](https://github.com/eliottcassidy2000/each-problem/commit/60e904b4c55bc4bcc7d409bf6ec77b8d5aa4c60f): exact angular selection retains coefficient cancellation; homogeneous lift makes this explicit.
- [S141 exterior-root toral horizon](https://github.com/eliottcassidy2000/each-problem/commit/832586e102b58120e04f31c0da546d9a50516287): moment read bounds are not approximation tolerances.
- Peer [S122 separated two-speed interval law](https://github.com/eliottcassidy2000/each-problem/commit/5fb36b84ae6de97582142469e234bb164f3368c4) prices actual bad components; our consecutive AP formula prices exact near-threshold good components. Peer [S237 joint lattice](https://github.com/eliottcassidy2000/each-problem/commit/813e46926d8152773650bd3452b1506e28e1b570) has a Fejér approximation bound, superseded here for this product smoothing by squaring the positive kernel.

This yields an exact marked bridge and an explicit finite witness scheme, not NC2=>LRC nor LRC(14) solved. 
