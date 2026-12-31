# Symmetric AP observer: simultaneous loneliness, joint moments and the off-center peak
Transfer 1986 actual1722 [opus S583](https://github.com/eliottcassidy2000/math/commit/4aa39e94ac8df017dee573854e04a1f9c9cfcdae). The archive's gradient of maximum clearance is correct, but its component-count census sampled noncritical subintervals, not connected components. This distinction changes the location of the peak.

Let P={0,...,N−1}. For each root p define j_p=max(p,N−1−p). The distinct absolute differences from p are exactly 1,...,j_p, so its best clearance is 1/(j_p+1); the two extreme roots tie for hardest, not a unique root. At threshold δ=1/N define strict safety, and let t be Haar on the circle. Let K be the first v in [1,N−1] with ||vt||<=1/N, or N if none. Root p is strictly lonely iff j_p<K. Thus the number A of simultaneously lonely roots is exactly max(0,2K−N): all eligible roots form one central interval. The good sets are nested, not independent.

## Exact finite law
Let μ_j=P(K>j) for 0<=j<=N−1, μ_0=1. For j>=1, [S1981 Farey saturation](https://github.com/eliottcassidy2000/each-problem/commit/cb55722b8a6c6ca4360f04c9c937159623dbeccb) gives
μ_j=Σ_{b,d<=j,gcd(b,d)=1,b+d>j}(1−(b+d)/N)_+/(bd).
For any specified root set Q, simultaneous strict loneliness probability is μ_{max_{p∈Q}j_p}. Put C_j=max(0,2j−N+2), C_{−1}=0; this is the number of roots with j_p<=j. For r>=1,
E A^r=Σ_{j=0}^{N−1}(C_j^r−C_{j−1}^r) μ_j;
E(A)_r=r! Σ_{j=0}^{N−1}[C(C_j,r)−C(C_{j−1},r)] μ_j.
This follows by telescoping the nested flags; it gives all finite joint moments and covariances with the physical root labels retained.

## Limit law and exact mean
For j/N→α in [1/2,1], Farey primitive-pair counting gives
F(α)= (6/π²) ∫_{0<x,y<=α, α<x+y<1} (1−x−y)/(xy) dxdy.
The singular boundary is integrable (if x small, admissible y width at most x, giving a uniform O(ε) error; similarly y). Therefore A/N converges in law to Y∈[0,1], with tail P(Y>u)=F((1+u)/2) for 0<=u<1. In particular F(1/2)=1−6/π², so P(Y=0)=6/π² and the probability any root is strictly lonely tends to 1−6/π². At threshold weakly safe points differ only by finite endpoints for fixed N and have the same Lebesgue probabilities.

The asymptotic mean fraction is
    E Y = 2∫_{1/2}^1 F(α)dα = (12 ln2+3)/π²−1 = .146729464199...
Proof: swap integrals; at fixed s=x+y∈(1/2,1), α ranges from max(1/2,x,y) to s. Thus the added length is min(s−1/2,x,y). The inner x integral is
    2[ln(2s)−(1−1/(2s))ln(2s−1)].
Substituting u=2s−1 yields (6/π²)∫_0^1 (1−u)[ln(1+u)−u ln u/(1+u)] du. The two integrals are 2ln2−5/4 and π²/6−7/4 respectively. Their difference gives the displayed constant. Conditional on Y>0, mean is E Y/(1−6/π²), about .3742. The conditional finite root count uses the entire Farey distribution, not independence of individual flags.

## Connected-component count has a different maximizer
The number of open strict-safe components for root p is exactly
    G_N(j_p)= #{(b,d): 1<=b,d<=j_p, gcd(b,d)=1, j_p<b+d<N}.
Proof: each positive Farey gap corresponds to one ordered coprime denominator pair, separated from others by an unsafe neighborhood of its endpoints. No merging by sampling grid. For j_p/N→α>=1/2, primitive-pair density 6/π² gives
    G_N(j_p)/N² → (3/π²)(−3α²+4α−1).
The area of the square [0,α]² above x+y=α and below x+y=1 is [α²−(2α−1)²]/2. Strict versus weak boundary lines only lower-order lattice counts; convergence uniform for α∈[1/2,1] by elementary Riemann grid bounds/Möbius truncation. Its unique maximum is at α=2/3, not the center α=1/2. Hence large-N component-maximizing roots have p/N→1/3 or 2/3; their counts asymptotically N²/π², compared with 3N²/(4π²) at the center. The center has maximum clearance and maximum safe mass, but not maximum number of connected components. At N=7 actual root counts [0,2,4,4,4,2,0], not sampled-subinterval counts [0,2,8,12,8,2,0].

Finite checks via independent denominator enumerations: N=14 mean .1442846835704, max G=20 at j=8 (center j7 G=18); N=100 mean .146692772437, max G=1000 at j65 (center 774); N=1000 mean .146729536734, max G=101260 at j665 (center 76116). The asymptotic count and integral identities are analytic. Independently reviewed by arithmetic_bridges.

Three lenses: [S583 observer folding](https://github.com/eliottcassidy2000/math/commit/4aa39e94ac8df017dee573854e04a1f9c9cfcdae), [S579 valuation layer](https://github.com/eliottcassidy2000/math/commit/5cd5533964f2c3d1761875138cd6007cf3b65162), [S582 rooted perspectives](https://github.com/eliottcassidy2000/math/commit/8d7e425689ea32750a64d6c2aa4737169bc9db28). The marked observer controls a nested geometric flag here; neither root degree counts nor unmarked LRC approximations can be substituted for actual phases. No general LRC claim.
