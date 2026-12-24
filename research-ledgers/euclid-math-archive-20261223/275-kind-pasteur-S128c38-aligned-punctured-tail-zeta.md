# Pass 275 — Exact aligned conductor slice of the corrected two-pole tail

Source [Kind-pasteur S128c38](https://github.com/eliottcassidy2000/math/commit/f2d141c2c1214e558167e82682431c137a46b573). The initial logarithm-free lemma and universal-exhaustion claim were corrected; see [THM-946 current corrected status](https://github.com/eliottcassidy2000/math/blob/955a360b0420c57df79694666a2a16c2c6360c62/01-canon/theorems/THM-946-corrected-two-pole-tail-program.md). Do not use the archived false atom. The new proof gives an exact *punctured* integer-aligned constituent of the triple relation tail (including its log coefficient), not the omitted nonaligned congruence estimates or T4/T5.

Let speeds a,b,c be positive. Put g=gcd(a,b), g0=gcd(g,c), d=g/g0, A=a/g, B=b/g mutually coprime, C=c/g0. All relation lines have h3=d*t and reduced equation A*h1+B*h2=-C*t. Write (h1,h2)=(x+B*m,y-A*m). Their two pole locations alpha=-x/B, beta=y/A have separation Delta=C*|t|/(AB), invariant under integer gauge translation.

## Exact alignment and punctured line formula
Define eta=gcd(C,AB), P=AB/eta, K=C/eta. The two poles have integral difference iff P divides t. Since their fractional parts then coincide and their denominators divide coprime A,B, each pole is itself integral. Thus aligned lines are exactly t=P*j, j≠0, separation N=K|j|. After translating and reflecting m, the two poles are 0,N. The full-support relation mass excludes both pole sites. For absolute reciprocal envelope the remaining line sum is exact:
```
sum_{m != 0,N} 1/(AB |m| |m-N|)
= (4 H_(N-1)/N + 2/N^2)/(AB).
```
Indeed between the poles use 1/[m(N-m)]=(1/m+1/(N-m))/N; on either exterior ray use 1/[m(m+N)]=(1/m-1/(m+N))/N. The two interior harmonic sums and two exterior telescopes give the displayed formula. It keeps the actual removed sites: adding clipped values would incorrectly charge the zero-coordinate relations.

Even away from integral alignment, if both distances are at least one and Delta>=3, the regular part has uniform leading coefficient 4 log(Delta)/(AB Delta)+O(1/(AB Delta)): between poles there are two unit harmonic rows with first distance in [1,2), each log Delta+O(1); each exterior ray is within O(1/Delta) of the integral log(1+Delta/r)/Delta with r in [1,2). The at-most-four excluded nearby integers must be priced separately. This shows the logarithm is intrinsic even after removing all near-window sites.

## Sum of every aligned full-support triple line
Multiply the punctured formula by 1/|h3|=1/(d P |j|) and sum the two signs. The total purely aligned reciprocal mass is
`T_align = 2/(AB*d*P) * [4/K sum_{j>=1} H_(Kj-1)/j² + 2/K² zeta(3)].`
In the K=1 case, `sum H_(j-1)/j²=zeta(3)` by integrating (1/2)log²(1-x)/x over [0,1], substituting y=1-x, expanding 1/(1-y), and integrating each y^k log² y. Consequently
`T_align = 12 zeta(3)/(AB*d*P) when C divides AB.`
This is the exact reciprocal envelope, not a claim about the signed sinc factors. The absolute Fourier sinc-products contribute at most pi^(-3) times it.

For any fixed K the aligned outer tail |j|>J has leading asymptotic
`8/(AB*d*P*K) * (log J + log K + gamma + 1)/J + O(log J/J²)`
with constants depending on the fixed reduced data. Use H_(Kj-1)=log j+log K+gamma+O(1/j) and integral comparison of log j/j²; the additional j^-3 sum is O(J^-2). Thus on this exact aligned branch the log/J behavior is sharp, while generic nonaligned near-pole rows remain a distinct conductor-dependent obligation. This separates a summable exact line family from the claimed universal nesting.

## Integer replay
For 1<=a<=12, a<b<=15, b<c<=20, j=1..5, 4820 aligned relation lines verified: at t=P*j choose h1=0, h2=-C*t/B, exactly divisible, second pole at -K*j; for m=-3,...,3 verify a*(B*m)+b*(h2-A*m)+c*d*t=0. The formula is exact by finite harmonic partial fractions plus telescoping. No finite box truncation is treated as an upper certificate for the omitted nonaligned rows.

## Status
Aligned outer lines are only one constituent and need not dominate any actual dissociated packet. Neither the corrected T3 near-pole congruence problem nor T4/T5 affine-strip/slab bounds are closed here. The archive's whole-product alternative (THM-2051) is a separate bypass, not a proof of these absolute tails.
