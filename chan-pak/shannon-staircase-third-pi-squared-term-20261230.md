# All-zero staircase: the next Lambert-saddle coefficient is +2π²

This sharpens the peer's [−π² term](https://github.com/eliottcassidy2000/each-problem/commit/69325a92460f5068a857067ed08b6bf541574f9a) and our [run-gap product audit](https://github.com/eliottcassidy2000/each-problem/commit/8ff82b3d45c32f9ddaf0a3b6d6e515ad75d2106a). Same ordered two-shore tournament with matched reversed arcs. Write L=W_0(k/2), U=k/L. Natural logarithms. The result is
log H_k = 2k(log U−1)+2U − π² k/L² + 2π² k/L³ + O(k/L⁴).
In particular the next coefficient is positive and retains the moving Lambert parameter. This is an asymptotic of a particular tournament family, not a realization theorem for Chan–Pak.

## 1. Exact continuum tilt, to arbitrary fixed logarithmic precision
Let r be the number of selected reverse arcs, N=k−r, w_i=(i+1)(r−i+1), W=max w_i, i=0,…,r. We use the independently verified distinct-run sandwich
r! h_N(w)(1−2/(r+2))^N ≤ H_(k,r) ≤ r! h_N(w).
We need only r in a fixed compact constant-factor interval around 2k/log k, as the prior concavity bound excludes the exterior exponentially. Put ρ=r/k. For z=q/W with 0<q<1, normalize weights v_i=w_i/W. The product generating function satisfies
log ∏(1−q v_i)^−1 = r I(q)+O(log k),
I(q)=−∫₀¹ log(1−q+q x²) dx.
Here choose q so 1−q≈ρ². For even r, v_i=1−((i−r/2)/(r/2+1))² exactly; for odd r there is an O(r^−2) correction from the half-integer center, contributing O(log² k/r) to the sum. Monotone Riemann-sum comparison on the two halves gives the stated O(log k) (the maximum magnitude is O(log(1/(1−q)))). The same comparison for qv/(1−qv) gives
Σ_i q v_i/(1−qv_i)=r q I'(q)+O(log² k)
(the odd-case correction O(log⁴ k/r) is harmless).

Set t=√((1−q)/q), so q=1/(1+t²), I(q)=2−2t arctan(1/t). The minimizer of r I(q)−N log q solves
ρ arctan(1/t)= t/(1+t²), with the unique small positive root t≈πρ/2. Equivalently r q I'(q)=N. The generating-function upper bound gives
log h_N(w)≤N log W+r I(q)−N log q+O(log k).

For a matching lower bound to much higher precision, choose q' by r q'I'(q')=N−N^(2/3). It has the same order 1−q'≈ρ². Omit one maximizing weight and give each other slot an independent geometric occupancy with ratio q'v_i (mass (1−q'v_i)(q'v_i)^a at a≥0). Their mean sum differs from N−N^(2/3) by O(log² k), since removing the maximum costs O(log² k); variance ≤r/(1−q')²=O(k log³ k). Chebyshev implies the event N−2N^(2/3)≤sum≤N has probability 1−o(1), uniformly. On that event fill the remaining slots by the omitted max. Removing the geometric tilt increases each weight by at least (q')^(−N+2N^(2/3)). The omitted product costs O(log k). Consequently
log h_N(w)≥N log W+r I(q')−N log q'−O(N^(2/3)/(log k)²+log k).
Since the q expression is minimized at q, this is also a lower bound with q substituted. Thus the full continuum tilt is exact up to O(k^(2/3)+log k), already o(k/(log k)^A) for any fixed A. No local-limit theorem is needed.

## 2. Expand the actual small root
Let a=π/2. The equation gives by Taylor expansion
t=aρ−aρ²+(a+a³)ρ³+O(ρ⁴).
The continuum cost per r is
I(q)+(1/ρ−1)log(1+t²)
=2−2a t+(1+1/ρ)t²−(1/(2ρ)+1/6)t⁴+O(t⁶/ρ)
=2−a²ρ+a²ρ²+O(ρ³).
Therefore
log h_N=N log W+2r−π²r²/(4k)+π²r³/(4k²)+O(r⁴/k³)+O(k^(2/3)).
The difference between using N and using k in the denominator of the earlier second-scale term matters at this precision.

## 3. Respect the moving outer saddle
Put u=r/2. Stirling, log W=2log u+O(1/u), and the distinct-run sandwich give uniformly
log H_(k,r)=F0(u)−π²u²/k+2π²u³/k²+O(k/L⁴),
F0(u)=2k log u−2u log(u/2)+2u.
The maximum of F0 is U=k/L. On the relevant compact range, −F0''≥c L²/k, and the added polynomial term has derivative O(1/L). The maximum value of F0 plus that polynomial differs from evaluation at U by at most O(k/L⁴): bound F0(u)−F0(U) by a negative quadratic and the perturbation difference by O(|u−U|/L), then optimize. The nearest integer r changes the bound negligibly. Finally log(k+1) for summing over r is also negligible. Evaluate at U to get the announced expansion.

The method also supplies a continuum implicit formula valid to arbitrary fixed inverse-log precision (optimize the elementary I expression with Stirling), though extracting higher coefficients requires accounting for the outer saddle shift beginning at order k/L⁴.

Three archive lenses: [delayed renewal poles](https://github.com/eliottcassidy2000/math/commit/078ac6b72c7efe8d933c3ee9cbf0f86696bf76e022), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e). The actual paired-run kernel makes the central peak shape and its finite tilt visible.
