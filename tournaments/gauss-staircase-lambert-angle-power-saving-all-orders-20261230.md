# All-zero staircase: all inverse-log orders from one Lambert-angle register

Status: proved power-saving approximation to the actual Hamilton count, following the named-lane coefficient sandwich in [our π² correction](https://github.com/eliottcassidy2000/each-problem/commit/9b9ce1e7e94283399c1a813ebf9cade46dba8d3d) and the independently obtained [Parmenides proof](https://github.com/eliottcassidy2000/each-problem/commit/9460bf0bd94d372f60192355ce018e0cf2e3fa7e). This prices all inverse-logarithmic orders at once.

Put w=W₀(k/2)>0 and let x>0 be the unique solution
  w x = 2 arctan(1/x).
Then
  log H_k =
    2k(log(k/w)−1) − k log(1+x²) + 2k/[w(1+x²)] + O(k^(3/4)).
This implies the earlier −π² k/(log k)² correction since x~π/w, and controls every fixed subsequent inverse-logarithmic order without claiming a finite-order recurrence. The saddle break count is approximately 2k/[w(1+x²)], not just 2k/w.

## Uniform coefficient approximation with power saving

Keep r~2k/log k, N=k−r, a_i=(i+1)(r−i+1), A=max a_i, b_i=a_i/A. The exact Hamilton lanes differ from r! h_N(a) by a log loss O(N/r)=O(log k). Let
  J(q)=integral_0^1 −log(1−q(1−z²)) dz,  0<q<1.
For each r, define q_r by r q_r J'(q_r)=N. The derivative function is strictly increasing from zero to infinity. As N/r~log k/2, we have 1−q_r=Theta(log^−2 k). Then
  log h_N(b)=r J(q_r)−N log q_r+O(k^(3/4)),
uniformly on the saddle window.

Upper: coefficient bound using q_r; the monotone-grid comparison in the π² proof gives log Z(q)=r J(q)+O(log(1/(1−q))+1/(r(1−q))) uniformly here. Lower: choose q' by r q' J'(q')=N−k^(3/4) and omit one maximizing b_i. Independent geometric occupancies of ratio q'b_i have total mean N−k^(3/4)+O(log²k) and variance O(k log²k), by the same monotone sums and the integral of (1−q'+q'z²)^−2. Chebyshev gives S∈[N−2k^(3/4),N] with probability 1−o(1). Fill the omitted max with N−S slots, obtaining
  log h_N(b)≥rJ(q')−N log q'−O(k^(3/4)).
The omitted product factor costs O(log log k), and the q' tilt costs at most 2k^(3/4)(−log q')=O(k^(3/4)). The function rJ(q)−N log q is minimized at q_r (convex in log q); hence its value at q' is no smaller. This proves the lower at the same power-saving scale, without needing an exact local limit theorem.

All estimates use only r~2k/log k. The leading saddle theorem excludes any fixed multiplicative exterior window by an exponential-in-k penalty, so this restriction loses no maximum. Replacing A by (r/2)² and Stirling changes the log by only O(k/r+log r).

## Eliminate the two saddle parameters exactly

Let u=r/2 and write q=1/(1+x²), x>0; set a=arctan(1/x). The elementary integrals are
  J(q)=2−2x a,
  1+q J'(q)=(1+x²)a/x.
Thus the mean constraint is
  k/u=2(1+x²)a/x.
The log count, to the uniform power-saving error, reduces to maximizing over 0<u<k/2 the envelope
  F(u,q)=2k log u−2u log(u/2)−2u+2uJ(q)−(k−2u)log q,
with q chosen by the mean constraint. At an interior maximum the envelope derivative is
  (1/2) F'_env = k/u−log(u/2)−2+J(q)+log q
               = 2a/x − log(u(1+x²)/2).
Set y=2a/x. The mean constraint reads u(1+x²)=k/y. Consequently the derivative's sign is that of y−log(k/(2y)). As u increases, x increases and y decreases strictly. This gives a unique maximum at y e^y=k/2, i.e. y=w, with u=k/[w(1+x²)].

At this point log(u/2)+log(1+x²)=w. Substituting in F cancels the whole −2u w(1+x²) contribution to −2k and leaves
  F_max = 2k(log(k/w)−1) − k log(1+x²) + 2k/[w(1+x²)].
Since x~π/w, the continuous maximizing u lies in the required window. Rounding r=2u to its nearest integer contributes O(1) or less: derivative is uniformly O(log k) at neighboring u and stationary in the envelope; this is negligible to the claimed error. Sum over k+1 possible r adds O(log k). The algorithmic approximation uses one positive Lambert root and one scalar arctangent root, both uniquely determined. The fixed graph count nevertheless remains an integer combinatorial problem.

For example, expanding w x = π−2 arctan x gives x=π/(w+2)+O(w^−4). Substitution gives the earlier −π² k/log²k term. Keeping the Lambert-angle form avoids confusing coefficients that arise from expanding w with the genuine geometric central-gap correction.

The archive lenses are the same structurally relevant but distinct inputs as in the π² proof: [power-saving triangle Lambert rail](https://github.com/eliottcassidy2000/math/commit/606ba1d609fffddbadbbbbd556d0bfe51877eec6) (different, linear endpoint singularity), [Ferrers geometric gap law](https://github.com/eliottcassidy2000/math/commit/854a30a3a596cf331ab06f1b54adf661ff4d7cc8) (literal tilted measure), [Collatz named mismatch-run tariff](https://github.com/eliottcassidy2000/math/commit/be42c1dcb1835d6d7572274f1f95eb85baf3778d) (separate lane charges before summing). This is only the actual all-zero staircase, not all tournaments, nor a uniform Hamilton extremal theorem.
