# Bernert §5.4 two shrinking choices: explicit constants and parameter slacks

Continuation of [40cd830](https://github.com/eliottcassidy2000/each-problem/commit/40cd8302e03bbc6f6074c9818e61ab1bcc88e7c6) and [cf980c12](https://github.com/eliottcassidy2000/each-problem/commit/cf980c1250c78f054b142130e9039015ea28c826). This controls the simultaneous lattice inequalities in the mean-square part; the full oscillatory integral constant is not yet established.

Use n=14, |c_ijk|≤M, |h|≤60H, P,H,M≥1, q∈(R,2R], reduced α=a/q+θ, η=|θ|+1/(P²HM). Count
N=#{d∈Z^14: |d|≤8P, ||6αB_i(h,d)||<2/P all i}.
Let r=rank M(h), q_2 the factor of q containing rank-preserving primes. Then
N ≤ 2^1200 P^14 [P^(-r)+(RHMη)^r+min((RηP²)^(-r),q_2^(-r))].
Here the harmless constant is numerical, not a hidden asymptotic constant.

Proof. Generalize the explicit shrinking proof: with coordinate box |d|≤a and residual tolerance b/a, use lattice (d/a,a(Ld-v)/b). Its symplectic form is integral divided by b; cubes of side 1/(8nb) have pairwise symplectic differences strictly less than 1/b. If residuals are not unique use a canonical nearest integer; the count of u is bounded by the lattice-point count, and at scale Z/2 the output can be bounded by (2b+1)^n times the count of u (as a≥1, at most 2b+1 choices per component). Thus a constant (16nb+1)^(2n)5^n(2b+1)^n suffices. With a=8P,b=16,n=14 it is <2^480. This gives the shrunken conditions |d|≤8PZ, ||6αB_i||<2Z/P with cost ≤2^480 Z^-14.

Choose c=2^-32 and
Z1=c min(RηP,1/(RHMPη)),
Z2=c min(1,1/(RHMPη)).
Since |6B_i|≤6n²*60*8*MHPZ<2^20 MHPZ, both choices satisfy 2q X|θ|≤1/2 and 2Z/P≤1/(4q) (η≥1/(P²HM) ensures Z2≤c P/R and Z1≤Z2). Thus the approximate integer condition forces q|6B_i. For Z1, if |θ|≤1/(P²HM), then Z1≤2cR/(PHM), so X<q and 6B_i=0. Otherwise Z1≤2cRP|θ|, making 2Z1/(qP)<|θ|; a nonzero multiple of q cannot satisfy ||αm||<2Z1/P under 2qX|θ|≤1/2. Consequently the integer linear system is exactly zero. Count by nonpivot variables at most (1+16PZ1)^(14-r). If PZ1≥1, use 17PZ1; if PZ1<1 use the trivial (1+16P)^14 count in place of shrinking. It follows that
N ≤ 2^1000 P^14[(RηP²)^(-r)+(RHMη)^r].

For Z2 only congruence is obtained. The rank-preserving factor of q/gcd(q,6) differs from q2 by at most 6, since only a factor gcd(q,6) is removed. Apply the explicit mixed-prime lattice estimate of [40cd830](https://github.com/eliottcassidy2000/each-problem/commit/40cd8302e03bbc6f6074c9818e61ab1bcc88e7c6) with B=max(1,8PZ2); factor <2^57. The worst factor of 6^r is <2^37. Again using the trivial count when PZ2<1, the resulting bound is
N ≤ 2^1100 P^14[P^(-r)+(RHMη)^r+q2^(-r)].
For example when PZ2≥1 use (1+8PZ2)^14 and Z2^-1≤c^-1(1+RHMPη), so all fixed factors are bounded by 2^(480+57+37+448+60)=2^1082 before the sum-of-powers inequality; 2^1100 suffices. Combine the two bounds by taking the minimum of the distinctive terms, retaining both common ones. Rounding up to 2^1200 allows the displayed estimate.

The congruence reduction in the printed article uses q|B instead of q|6B; the actual q2 loss is bounded as above, independent of coefficient mass.

## Parameter bank verification

Hardy's proposed T=600, P=M^20000, Q=M^24000, u=M^2200, P0=M^4000, ψ=20000, δ=223/100 satisfies every power inequality of Bernert §8 with ε=1/1000 and large slack. Define slack to be the right exponent minus left exponent for upper-bound conditions, reverse for lower-bound conditions. All logarithms and constants are left for the quantitative proof, not discarded as automatically negligible. The smallest power slack is >193. Dimension14; use |z|=O(M^3.75) from the quantified singular-integral stage.

```js
let T=600,P=20000,Q=24000,u=2200,P0=4000,psi=20000,e=0.001,d=2.23,n=14;
let a={M1:3*P-2*P0-u,M2:P-u-P0-8.5,M3:P-8.5-T-e-3*P0-u,S2:1+3*psi-P0,S4:P0-(84+14*d/(14-6*d))/(d-2)-e,I1:P-2*u-17-e,m1:(n-3)*P-8.5-T-e-2*Q,m2:(8-e)*P-(2*T+17),m3:(11-e)*P-(2*T+16)-2*Q,m4:13*psi-2*T-17-(5+e)*P,m5:14*psi-2*T-16-(3+e)*P-2*Q,m6:(11/9-e)*P-(2*T+16)/9-Q,m7:Q-(15/13+e)*P-(6*T+64)/13,m8:P-91/9*(2*T+17)-440/27-e,m9:175*psi/116-91*(2*T+17)/116-130/116-e-P,m10:P0-(50*(2*T+17)+96)/17-e,m11:Q-(12/11+e)*P-(234*(2*T+17)+503)/187,m12:Q-3*P+7*psi/2-(117*(2*T+17)+192)/17,m13:u-(28*(2*T+17)+32)/17};
if (Math.min(...Object.values(a))<=193) throw Error("slack");
```

Smallest slack m13=193.647..., next m6=289.333...; other inequalities strictly greater. S1 requires 0<14/(14−6δ)<1+3ψ, trivially true (≈22.58); S3 ψ≥23. §7.2 immediately after (7.2) prints (1+φ/κ) instead of its square root; (7.2) should retain the square root from the preceding Cauchy–Schwarz. Subsequent cancellation of κ and the final Σ exponent are consistent with the corrected square root. This is another harmless typographical issue, not a new minor-arc theorem.

Next: explicit §5.4 Gaussian-tail and harmonic-bin constants, then combine with the quantified ψ-goodness and singular-series input. The numerical global Bernert constant and unrestricted Laver assertion remain open here.
