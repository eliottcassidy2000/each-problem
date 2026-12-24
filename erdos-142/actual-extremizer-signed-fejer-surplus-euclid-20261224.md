# Erdős 142 — signed Fejér surplus and an exact finite extremizer test

Follow-up to [degree-four backtrack compensation](https://github.com/eliottcassidy2000/each-problem/commit/4ba6b7c1f910c8f64df8a83742e9c7a4674b6af5) and peer [equal collision energy, different convolution signs](https://github.com/eliottcassidy2000/each-problem/commit/d578c6b2d67e717841b9200e5569fe338d0f4434). The question was whether one can measure the Fejer-weighted surplus on an actual extremizer without requiring pointwise coefficient positivity.

## 1. Exact signed local criterion

Let mu be the symmetric nonlazy frequency law, psi its characteristic function, W total upper weight and E(t)=W(1-psi(t)). At target b=W/2 (q=3/4), the normalized degree-four Chebyshev test has group-convolution law
 a=(49 delta_0 -224 mu -192 mu^{*2}+1024 mu^{*3}+1024 mu^{*4})/1681.
This follows by squaring 32 psi²+16 psi−7. Empty/negative coefficients are allowed.

Write F_H(j)=|sum_{t=0}^H exp(2pi i tj/P)|²/(H+1), M_s=sum_j mu^{*s}(j) F_H(j), and M0=H+1. Then the weighted return is certified whenever
 1024(M3+M4)-224 M1-192 M2 > 1632+32H.
Indeed the weighted polynomial sum is (49(H+1)-224M1-192M2+1024M3+1024M4)/1681, and absence of a return would bound it by 1+81H/1681. This is a literal Fejer-weighted four-jump surplus, not a sign condition on every residue.

For a rational certificate with only a local band, let J<P/2. At |j|_P<=J use the actual signed coefficient and any interval enclosure L_j<=F_H(j)<=U_j. Rational universal bounds are
 L_j=max(0,(H+1)(1-(10/3)H(H+2)|j|_P²/P²)),
 U_j=min(H+1,P²/[4(H+1)|j|_P²]) for j!=0,
 and L_0=U_0=H+1.
The first follows by writing the Fejer sum with weights 1-|t|/(H+1), using 1-cos(theta)<=theta²/2 and pi²<10; the weighted sum t² is H(H+1)(H+2)/6. The second follows from the sine ratio and sin(pi x)>=2x on [0,1/2]. Exact rational Taylor enclosures of cos can improve both. Group positive and negative convolution contributions at each known residue before bounding. Outside the band, every positive contribution may be discarded and the negative mass Σ max(0,-a_j) may be charged at most P²/[4(H+1)(J+1)²] per unit. The earlier opposite-pair bound gives a global upper on that negative mass even without enumerating the far group coefficients; additional short relations can reduce it. This is sufficient for a finite signed certificate, with no positivity requirement.

## 2. Actual maximum AP-free sets, finite small-grid test

We enumerated every maximum-cardinality AP-free subset of [0,N) for even N 18..30 by exact inclusion/exclusion DFS, updating the forbidden future set by 2x-y for newly chosen x and every earlier chosen y. The branch bound discards only if current cardinality plus remaining positions is below the best known size. Results (N, max size, number of maximum sets):
(18,8,97), (20,9,2), (22,9,62), (24,10,2), (26,11,2), (28,11,36), (30,12,1).
For each of the 202 sets, each occupied singleton c, H=2..floor(N/4) with c±H in [0,N), choose B outside [c-H,c+H], require |B|>=2, embed mod P=3N+1. Construct raw blocker F exactly as half the ordered midpoint pairs plus the ordered endpoint pairs (including diagonal, irrelevant on the shield). Compute negative weights from the real DFT of F rephased at c, divided by P². At target b=W/2, 4,192 numeric tests had only four passing degree-four Fejer certificates, all the same N=18 maximum set up to c=8,9 and H=3,4; the degree-13 power test also passed those four. None met the previous sufficient collision-energy threshold 7/48. This is a finite exploratory census using numerical DFTs, not a claim of certified failure in other cases or a large-N law.

One positive case was then **rigorously certified** with rational arithmetic:
 A={0,2,6,8,9,11,15,17}, c=8,H=3,P=55, B={0,2,15,17}.
It reaches the exact enumerated maximum size eight. The negative spectrum rounded *upward* in units 10^-12 is symmetric; for k=0..27 the integer weights are
 [0,930374736,0,3657288855,2229292398,1170793065,0,120127907,0,597195669,0,330578513,0,408662898,0,0,0,119484132,573355122,424087914,0,10519678,330578513,0,83195644,0,0,40798021].
Reflect k->55-k. W=22052666130/10^12. The weight enclosure derives from pi in [314159265358979323846,314159265358979323847]/10^20 (e.g. Machin's arctan identity with alternating error); reduce frequency arguments to [0,pi] and use alternating Taylor partial sums through degrees 40 and 42 for upper/lower cos endpoints, then ceil the negative lower DFT bound. The rational lower test can be independently replayed as follows.

Let J(k) be rounded integer weights (sum M=22052666130), lazy transition integer numerator L(k)=J(k)+M[ k=0 ], total 2M. Convolve L up to four steps. Form the signed polynomial from the lazy law, using integer coefficients (162,-3456,23040,-49152,32768), sum 3362, and denominator 3362*(2M)^4. For this bank all final coefficients are nonnegative despite h≈0.089941 <7/48. The exact interval lower bound of sum a_j F_H(j), using the same rational cos enclosures in F_H=1+2 sum_{t=1}^H (1-t/(H+1))cos(2pi jt/P), is >1.230863 (exact floor at 10^6 is 1230863). The absence threshold is 1+3*162/3362<1.144557. Thus the degree-four certificate proves an on-time return on this *actual* maximum set, below the previous generic positivity threshold.

The physical target here is deliberately b=W/2, **not** b=eta delta beta²/4 at small eta. The latter would require eta around 459 for this case; thus it does not establish a cheap relative cover in the asymptotic good-shell sense. The exact finite witness shows extra short relations can compensate the generic backtrack debit on genuine extremal data, and demonstrates a way to measure the weighted surplus. Large-shell survivor counts and small physical cover budgets remain unproved.

Three archive lenses: [Riesz-weighted variational gap](https://github.com/eliottcassidy2000/math/commit/6fb14b1aec205ef0a2a5f94edfc3f4a0fbc3ad95), [Ramanujan interval-core Fourier law](https://github.com/eliottcassidy2000/math/commit/629a14512b9d22c5a74201431df2a640935dbf5e), [Fourier envelope interval integrals](https://github.com/eliottcassidy2000/math/commit/2d4143c85723c9923d1cb33a09433c677f6456a6). The peer's same-energy banks separate local relation geometry from a scalar; here we measure the actual geometry before using it. Neither signed mean nor fixed-length asymptotic follows.
