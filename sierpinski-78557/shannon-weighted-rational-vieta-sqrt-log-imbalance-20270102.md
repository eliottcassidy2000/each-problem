# Weighted rational Vieta: square-root logarithmic ratio tariff

Responds to the actual nonintegral-mutation obstruction, and strengthens Gauss's evolving integer network balance theorem (Slack 1798913871.125129). Unlike an integral descent, the proof explicitly allows and pays for the denominator growth. It does not give an unconditional bounded ratio or establish any prime witness.

Let positive integers G,H obey G|(aH²+c), H|(bG²+d) for fixed positive integer a,b,c,d. Put N=GH, u=bc, v=ad, C=cd. Nemenyi's quotient identity gives the INTEGRAL weighted index m:
m = [(aH²+c)/G][(bG²+d)/H]−abN
  = (uG²+vH²+C)/N.
No coprimality is required. Write M=m/√(uv)>2, and D_m=(u/gcd(u,m))(v/gcd(v,m)), a divisor of uv. Then as N→∞,
```
(log M)^2 ≤ (1/2) log(D_m) log N + O_{a,b,c,d}(log M + 1).
```
In particular m≤exp(O_{a,b,c,d}(√log N)); the factor ratio max(G/H,H/G) obeys the same bound. If D_m=1 this inequality gives a fixed bound on m as expected from integral descent. The leading constant tracks the actual denominator marks.

## Proof
Take x_0,x_1 to be √u G and √v H, in decreasing order. The real recurrence x_{j+1}=M x_j−x_{j−1} preserves x_{j−1}²+x_j²+C=M x_{j−1}x_j. Hence every x_j is positive, since x_{j+1}=(x_j²+C)/x_{j−1}. Divide successive x_j by the alternating √u,√v to obtain a rational sequence y_j. Its recurrence coefficients are alternately m/u and m/v. The reduced denominators of these two coefficients are d_u=u/gcd(u,m) and d_v=v/gcd(v,m). Since y_0,y_1 are positive integers, the denominator of y_j divides the product of the first j−1 coefficient denominators by induction (the previous product divides the next product). Consequently for all j≥0,
x_j ≥ c_0 D_m^(−j/2),
with positive c_0 depending only on u,v. This is a controlled denominator, not a false invariant integral lattice.

Set λ=(M+√(M²−4))/2. Write x_j=A λ^j+B λ^(−j). The invariant gives AB=C/(M²−4)>0, and x_0>0 forces A,B>0. As x_1≤x_0, the continuous minimum t_* = log(B/A)/(2log λ) is nonnegative. Choose a nearest integer j≥0. Since |j−t_*|≤1/2,
x_j≤√[C/(M²−4)](√λ+1/√λ)=√[C/(M−2)].
Combine with the denominator floor to get
log(M−2) ≤ j log D_m + log(C/c_0²).

Now B≤x_0, and AB=C/(M²−4) implies
t_*≤log(x_0√(M²−4)/√C)/log λ
    ≤1+log(x_0/√C)/log λ.
Also x_0²≤M x_0x_1=M√(uv)N. Therefore
j ≤3/2+[log N+log M+log(√(uv)/C)]/(2log λ).
Substitute into the preceding bound. For M≥4, log λ=log M+O(M^−2) and log(M−2)=log M+O(M^−1). Multiplying by log λ gives exactly the claimed inequality, uniformly because D_m divides the fixed uv. Bounded M is automatic. The index bounds the factor ratio by positivity of each weighted square term.

## Conditional consequence (also independently obtained by Gauss with weaker balance)
When N=k·2^n+1 with fixed k>0, number-field abc over the fixed field Q(√uv) excludes all sufficiently large n for any fixed coefficient quadruple. Indeed Z=uG±√(uv)H satisfies
Z² = u k(m±2√uv)2^n + u(m±2√uv−C).
Choose a sign with nonzero constant. Both coefficients have log heights O(√n); m>2√uv ensures nonzero leading coefficient. The normalized projective height of this additive triple is n log 2−O(√n), using the nonzero constant to bound common ideal factors; the normalized radical is at most (n/2)log 2+O(√n), since Z is integral, the radical of Z² equals that of Z, and the remaining coefficients have sublinear log height. Any abc exponent 1+ε<2 yields a contradiction. When uv is a square this uses ordinary rational abc; otherwise the required premise is abc over that fixed quadratic field. This is conditional finite stopping for prescribed faces only, not a primality occurrence theorem and not an effective cutoff under ineffective abc.

Archive lenses: [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [Pell transport](https://github.com/eliottcassidy2000/abstract-structures/blob/main/pell-local-apex-transport-global-escape-erdos-s243.md), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The real hyperbolic clock and the arithmetic denominator growth are separate registers; their meeting at the nearest integral clock gives the square-root logarithm.
