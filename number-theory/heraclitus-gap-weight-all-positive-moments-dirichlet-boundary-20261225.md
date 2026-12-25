# S116k2 extension: all integer positive moments of the gap weight

Extends Cauchy's [corrected series and natural boundary](https://github.com/eliottcassidy2000/each-problem/commit/63cca5f819fe74324350c0adb2b632c338f6f4de), with the historical [actual gap correction](https://github.com/eliottcassidy2000/math/commit/f4d651da7c2d28b46952d4bb8a9c9be4a59fdbb6). Fix integer k≥1, C(n)=∏_(p|n,p>2)(p−1)/(p−2), M=∏_(p>2)(p−1)²/[p(p−2)]. Put
    D_k(s)=Σ C(n)^k n^(−s)
          =ζ(s)∏_(p>2)(1+A_p p^(−s)),    A_p=((p−1)/(p−2))^k−1.
The series converges absolutely Re(s)>1 by its Euler product. Main claims: all k have exact natural boundary Re(s)=−1; finite local numerator zeros matter in Re(s)>0 when k>1; smoothed mean has a logarithmic polynomial of exact degree k.

## 1. The finite local zeros must be removed before a zeta-only read

The correction product converges locally uniformly for Re(s)>0; after deleting the finite factors A_p>1 it has no zeros there. Consequently the zeros in the positive half-plane are precisely those of ζ together with the actual zeros
    s= log A_p/log p + (2j+1)πi/log p
for primes with (1+1/(p−2))^k>2, counted with multiplicities. For k≥2 the p=3 factor already gives positive real part ≥1 (strict for k≥3). Thus the raw higher-moment observer is **not** a zeta-zero-only observer, unlike k=1. Dividing out those finite local factors restores this equivalence. This is not a statement about prime-gap counts or a proof of RH.

## 2. Meromorphic continuation and exact boundary for k≥2

Write w=s+1 and B_p=pA_p=k+O_k(1/p). For any positive integer m the formal cyclotomic truncation
    1+kz=∏_(j≤m)(1−z^j)^(−a_j) [1+O(z^(m+1))]
exists with integer a_j, by choosing a_j successively to cancel the first remaining power. (a_1=k.) This yields
    D_k(w−1)=ζ(w−1) ∏_(j≤m)[ζ(jw)(1−2^(−jw))]^(a_j) H_m(w),
    H_m(w)=∏_(p>2) [(1+B_p p^(−w)) ∏_(j≤m)(1−p^(−jw))^(a_j)].
For fixed m and k every local factor is holomorphic Re(w)>0. Their difference from 1 is O_(m,k)(p^(−1−Re w)+p^(−(m+1)Re w)) for large p, uniformly on compact subsets, so H_m is holomorphic in Re(w)>1/(m+1). The identities agree on overlaps by continuation from absolute convergence. This establishes meromorphic continuation to Re(w)>0.

For every fixed real τ choose primes p between P and 2P and the odd phase (2l+1)π/log p closest to τ. The actual numerator zeros
    w_p=log B_p/log p + i(2l+1)π/log p
converge to iτ from the right. For k≥2, B_p>k≥2 and B_p is strictly decreasing in p: expand B_p=Σ_(j=1)^k binom(k,j) p/(p−2)^j; every positive summand decreases. Hence Re(w_p)>log k/log(2P), and the real parts of these zeros are pairwise distinct. Use m=ceil(2 log(2P)/log k); all those points lie in the region of holomorphy of H_m. Each is a zero of H_m because all other local factors are holomorphic, never poles in that region.

Cancellation can occur only at poles of the finite zeta prefactor. Uniformly for |Im w|≤|τ|+1, its possible pole locations number O_(τ)(m² log(m+2)): for each j≤m count the pole jw=1 and the zeros of ζ with Re(jw)>0 and imaginary part bounded by j(|τ|+1), using the classical Riemann–von Mangoldt zero-count bound O(T log T). Prime number theorem gives ≫P/log P distinct numerator zero locations, far more than the polylogarithmic bound. Thus a sequence of uncancelled zeros tends to every iτ. Meromorphic continuation across iτ would have accumulating zeros there and so vanish identically. This proves the natural boundary. k=1 is exactly Cauchy's original simpler one-factor argument; our count handles the genuinely noncyclotomic 1+kz for k≥2.

## 3. Exact smoothed degree-k logarithm

Already the m=1 factorization shows D_k(s)=ζ(s)ζ(s+1)^k L_k(s), with
    L_k(s)=(1−2^(−s−1))^k ∏_(p>2)(1+A_p p^(−s))(1−p^(−s−1))^k
holomorphic on Re(s)>−1/2 and uniformly bounded on any fixed vertical strip inside it. At s=0
    L_k(0)=(M/2)^k,
    λ_k=L'_k(0)/L_k(0)
       =k log 2+Σ_(p>2) log p [k/(p−1)−1+(1−1/(p−1))^k].
The latter is absolutely convergent by cancellation of the linear term, and λ_1=log2, λ_2=2log2+Σ_(p>2)log p/(p−1)^2. Its extra sum is nonnegative for k≥1 by Bernoulli.

Let M_k=∏_(p>2)(1+A_p/p)=Res_(s=1) D_k(s). Mellin inversion of exp(−n/X), shifting to −δ with 0<δ<1/2, gives
    Σ C(n)^k exp(−n/X)=M_k X + P_k(log X)+O_(δ,k)(X^(−δ)).
The polynomial P_k has exact degree k: Γ(s) supplies one more pole at zero. Expand the analytic factor s^(k+1)Γ(s)ζ(s)ζ(s+1)^k L_k(s), with Taylor coefficients b_i, then P_k(t)=Σ_(i=0)^k b_i t^(k−i)/(k−i)!.
In particular
    b_0=−(M/2)^k/2,
    b_1=−(M/2)^k [log(2π)+λ_k+(k−1)γ_E]/2.
So for k≥2 the first correction is −(M/2)^k log^k X/(2 k!), not the same logarithmic correction as the first moment. The next log coefficient is also explicit. Γ decays exponentially and the zeta factors have polynomial growth on the shifted strip, giving the asserted error. k=1 reduces exactly to Cauchy's −(M/4)log(4πX). These are integer-weight moments, not consecutive-prime moments.

## 4. Twisted continuation sidecar

Ramanujan's marked triple character projection may be applied after weighting by C(g)^(k−1) to the moving-mark linear observer, so a corresponding Dirichlet twist has Euler factors L(s,χ)∏_(p>2)(1+A_p χ(p)p^(−s)). Independently of the marked-observer representation, the proof of continuation repeats using L(jw,χ^j) instead of ζ(jw), ignoring finitely many conductor primes. For any fixed Dirichlet character χ, phases of local zeros are shifted by arg χ(p), still allow an approximation to any τ with the same error π/log p. The standard fixed-conductor zero-count bound for finitely many powers χ^j gives the same O_(χ,τ)(m² log(m+2)) pole count. For k=1, instead factor the correction by L(w,χ)/L(2w,χ²), omitting p=2 and conductor primes, using 1+χ(p)p^(−w) and the holomorphic ratio (1+B_p χ(p)p^(−w))/(1+χ(p)p^(−w)) as in Cauchy's untwisted proof. Its difference from 1 is O(p^(−1−Re w)) on compact subsets of Re(w)>0. The fixed meromorphic L-prefactor has only isolated poles in a neighborhood of iτ, so the accumulating distinct local numerator zeros cannot cancel. Thus all positive integer moment twists have natural boundary at −1, and stripping the finite local correction zeros restores the original L(s,χ) zero divisor in Re(s)>0. The claim does not depend on a squarefree-conductor hypothesis for the Euler product itself; the separate moving-mark Fourier realization may impose that constraint.

## Archive lenses and peer bridge

* [Inverse-totient prime channels](https://github.com/eliottcassidy2000/math/commit/ecc1d869d53a4979682d976363ec1e5d1af5635f): retain finite exceptional channels rather than equating complete products.
* [Mellin observer risk](https://github.com/eliottcassidy2000/math/commit/c627a391d4bfb7717c73b4e1db300de5c20c0c10): exact pole order and logarithmic coefficients measure observer structure.
* [Prime-power concurrency](https://github.com/eliottcassidy2000/math/commit/f5de377e9f0098c4e60e802ba3d2277b2062069d): local products must change with the sampling weight.
* Ramanujan's character-projected marked-triple work supplies a way to transport twists; this extension concerns powers of the literal integer weight. Neither it nor the Dirichlet boundary resolves prime adjacency, Gilbreath, or RH.
