# Transfer 313: exact Farey clearance distribution and mesoscopic boundary

Source [mac-mini S16 / HYP-3549](https://github.com/eliottcassidy2000/math/commit/b5c6d08d42f24bfdf117d78bf7d1e3538b0f7753), index 2595. Let N positive runners have speeds 1,...,N; put f_N(t)=min_{1<=v<=N} ||vt||. The archived unit boundary at 1/(N+1) is exact. Its assertion about all irrational directions is overbroad: the closure of the continuous torus flow is the subtorus defined by all integer relations m·v=0, and only rationally independent coordinates give density in the full torus. For example (1,sqrt(2),2sqrt(2)) stays on x_3=2x_2 modulo one. This is a counterexample to the claimed full equidistribution, not a counterexample to loneliness. Every strict miss of a closed cube by such a compact subtorus would give integer-direction misses by choosing rational vectors in its rational tangent space, retaining distinct nonzero absolute coordinates if the original has them. We do not assert that any such miss exists.

## 1. All thresholds, not just the unit layer

For consecutive Farey fractions a/b<c/d of order N, b+d>N and bc-ad=1. Put A=bt-a and B=c-dt. On the open cell,
```
f_N(t) = min(A,B).
```
Proof: any rational j/v with 1<=v<=N cannot lie strictly between the neighbors. Write (j,v)=u(a,b)+w(c,d) in the unimodular integer basis. If j/v<=a/b, w<=0 and u>=1, hence vt-j=uA-wB>=A. For j/v>=c/d use the symmetric argument. The distances A and B themselves are achieved by the two denominators. This also follows from the [archived Farey three-jump rule](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/euler-paley-farey-denominator-return-and-terminal-cutoff.md).

The unique maximum of that tent is at the mediant, with height 1/(b+d). Every ordered coprime pair b,d<=N with b+d>N occurs exactly once. Thus for any h>=0 the Lebesgue measure is
```
P_N(h) = measure{t in [0,1]: f_N(t)>=h}
       = sum_{b,d<=N, gcd(b,d)=1, b+d>N} (1-h(b+d))_+/(bd).
```
Positive-measure connected pieces occur exactly for b+d<1/h; equality gives isolated points (for h>0 all cells stay separated by zero-clearance endpoints). Consequently max f_N=1/(N+1) and its equality set is exactly the primitive (N+1)ths, rather than merely the sampled rational witnesses. In the first layer 1/(N+2)<=h<=1/(N+1),
```
P_N(h)=2(1/(N+1)-h) sum_{1<=b<=N,gcd(b,N+1)=1} 1/b.
```
This extends the particular height in [THM-819/882](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/01-canon/theorems/THM-882-flat-equals-twice-good-law.md); the primitive harmonic coefficient is prior archive, not a novelty claim. It is the full threshold ledger and the growing near-critical window below that we use.

## 2. Continuous limit for a uniform physical time

For fixed c>=0, the normalized variable N f_N has survival P(c)=lim P_N(c/N). It is zero for c>=1 and otherwise
```
P(c) = 6/pi^2 integral_{0<x,y<=1, x+y>1} (1-c(x+y))_+ /(xy) dx dy
     = 12/pi^2 integral_1^{min(2,1/c)} (1-cs)(-log(s-1))/s ds.
```
At c=0 take the limit. For 0<=c<=1/2 this simplifies to 1-12c/pi^2 (integrals of 1/(xy) and (x+y)/(xy) are pi^2/6 and 2). The proof is a coprime lattice Riemann sum on x,y bounded below, using the Mobius indicator expansion; the contribution from b<=eta N is O(eta/(1-eta)) because there are at most b choices of d>N-b. Thus the cusp is uniformly negligible. This is sampling physical t, not giving equal probability to Farey cells. Given a cell, the tent height is uniform on [0,1/(b+d)], because the superlevel length is affine. The resulting limiting first two moments are
```
E W = 6 log(2)/pi^2,
E W^2 = (2 log(2)+1)/pi^2.
```
Integrate the conditional uniform moment: for integer j>=1, E W^j=12/[(j+1)pi^2] integral_0^1 (-log u)/(1+u)^(j+1) du. The first two integrals evaluate by parts. Near the upper endpoint c=1-epsilon, substitution s=1+epsilon z/(1-epsilon) and Taylor expansion give
```
P(1-epsilon) = (6/pi^2) epsilon^2[log(1/epsilon)+3/2]
               +O(epsilon^3 log(1/epsilon)).
```
A quadratic-log edge replaces the finite first-layer linear law.

## 3. Simultaneous discrete/continuous near-critical window

Here is an actual growing boundary law, not an interchange of two unrelated limits. For any fixed eta>0 and integer K with N^eta<=K=o(N), put h=1/(N+K). Then
```
P_N(h) = (6/pi^2)(K/N)^2 [log(N/K)+3/2+o(1)].
```
To prove it, collect the cells by sum s=N+k:
```
P_N(1/(N+K)) =
  sum_{1<=k<K} 2(K-k)/[(N+K)(N+k)]
       sum_{k<=b<=N, gcd(b,N+k)=1} 1/b.
```
The inner sum equals (phi(N+k)/(N+k)) log(N/k)+O(tau(N+k)/k). Indeed expand by Mobius divisors; the integral approximation to the harmonic sum on multiples of each divisor has error O(1/k) after the 1/divisor factor (also if that divisor exceeds k, by comparison with the integral). The total error is O_e(K N^e log(2K)/N^2) for any e>0 by the divisor bound. For every 1<=t<=K,
```
sum_{N<s<=N+t} phi(s)/s = t/zeta(2)+O(log(2N))
```
uniformly: expand phi(s)/s=sum_{d|s}mu(d)/d, replace the multiple count by t/d+O(1), and sum. Partial summation against the decreasing weight (K-k)log(N/k)/[(N+K)(N+k)] costs O(K log^2(2N)/N^2). Replacing both denominators by N^2 has error O(K^3 log(N/K)/N^3). Finally
```
sum_{k<K}(K-k)log(N/k)
= K^2[log(N/K)/2+3/4]+O(K log(2N))
```
by monotone integration (the singular first cell costs O(K log(2N))). Choose e<eta and use (K/N)log(N/K)->0. All errors are o(K^2/N^2), proving the constant term, not only the leading logarithm. At K=2 the old harmonic primitive-unit law applies; the growing-window law does not assume it uniformly at bounded K. The scale can be indexed by powers of any chosen positive Cassidy gap C<1 via K≈N C^j, with N^eta<=K=o(N); it quantifies the approach to the endpoint for AP only. It is not a uniform safe-volume law for arbitrary runner sets or a Hardy proof.

## 4. Replay and bridges

Exact rational tests on N=2..50, four interior rational points per Farey cell, 53,808 checks of the tent formula, 804 first-layer cells. For K=floor(sqrt N), normalized mass P_N N^2/K^2 is approximately 2.83523, 3.40610, 3.86683 at N=1000,5000,20000; predictions including constant 3/2 are 3.02369,3.50695,3.92400. These are numerical diagnostics of the proved asymptotic.
* [Primitive harmonic law / flat overhang](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/01-canon/theorems/THM-882-flat-equals-twice-good-law.md) fixes which phase is sampled and emphasizes that a measure relation is NOT pointwise.
* [Denominator return](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/euler-paley-farey-denominator-return-and-terminal-cutoff.md) gives a finite, marked three-jump ordering construction.
* [Zero-work Farey board distribution](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/weil_farey_zero_work_all_board_distribution_20261210.md) uses an inverse address and coprime domain integration with a logarithmic cusp; here the sampling is physical interval length and the cusp appears in the critical tail instead.
* [Peer all-depth CRT unit coverage](https://github.com/eliottcassidy2000/each-problem/commit/6c476d1d83c7f974dbd04f5521b9104a1d90f834) shows why modular existence is not exact-height Chan–Pak. Analogously the unit count phi(N+1) reads the endpoint but cannot read near-endpoint mass without the denominator marks. This is a concrete information distinction, not a material implication between the conjectures.

Next question: how much of this mesoscopic mass survives one or two arbitrary speed replacements after the marked Farey intervals are clipped? The AP population alone cannot give arbitrary LRC coverage.
