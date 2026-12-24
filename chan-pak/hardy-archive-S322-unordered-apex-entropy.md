# S322: unordered core composition sharpens the absolute-capacity exponent

2026-12-24, archive index 5380. The [source's one-apex capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/ONE_APEX_CAPACITY.md) bounds the two-module serial language by O(X^(199/200)). Its single-core exponent is alpha=log_3 2. The order of SCC components is invisible to the measured coordinates, so a geometric-series counting bound on ordered recipes spends information that is not physically read.

## The stronger bound, with an explicit boundary constant

For the exact two fixed selective charts, allow U,V to be arbitrary ordinal sums of transitive singletons and active one-apex binary words. Then the number N(X) of DISTINCT represented counts at most X obeys

N(X) <= X^alpha exp((2 sqrt(A/log 3)+o(1)) sqrt(log X)),

where
rho=2/3, L=1+sum_(j>=1) rho^j B_j for independent uniform binary bits,
A=(9/2)^alpha (E L^(-alpha))^2/4.

In particular for every fixed epsilon>0 the entire serial language gives O_epsilon(X^(alpha+epsilon)), rather than the previous exponent .995. This is an upper bound, not a matching asymptotic for actual distinct integers. The displayed coefficient is about 1.0183.

### Proof

For a strong word of r chain bits with first bit 1 and last 0, the source gives

q(w)=Q_w(2)=2^(r+1)+sum_(i<j,a_i=1,a_j=0) 2^(r-d-1)(3^d+1), d=j-i-1.

The single extreme inversion gives q>=2*3^(r-2). There are 2^(r-2) words. The singleton has q=2. For the U-side cost Q(3), the same extreme inversion gives at least 3*4^(r-2); the singleton has cost 3.

For either chart H_out >=2 Q_U(3) Q_V(2), as proved in the source. Both Q and H are multiplicative on ordinal sums and integer scalars commute, so only a MULTISET of component words is needed to represent any response profile. Counting each distinct formal word as a separate possible type can overcount physical profiles, but is safe for an upper bound. For s>alpha, define the convergent nonnegative Euler products

Z_2(s)=prod_C (1-Q_C(2)^(-s))^(-1),
Z_3(s)=prod_C (1-Q_C(3)^(-s))^(-1).

Then N(X) <= (X/2)^s Z_2(s) Z_3(s). Z_3 remains bounded as s tends down to alpha since 2/4^alpha<1. This already proves every exponent alpha+epsilon. The explicit refined term follows from a two-sided boundary calculation.

Normalize q(w) by 3^r and use a=i-1,b=r-j in its dominant part. Then

q/3^r = (2/9) sum_(a,b>=0,a+b<=r-2) rho^(a+b) a_(a+1)(1-a_(r-b)) + O(r^2 rho^r).

The error is from the 2^(r+1) term and the +1 in the bracket, and is uniform in w. The double sum differs from the product of the left and right boundary sums truncated at floor((r-2)/2) by O(r rho^(r/2)); omitted terms are geometric. The two retained boundary strings can be chosen disjoint, making them independent fair bits except the first ones fixed by the active-word definition. Hence for uniformly sampled words the normalized q converges in distribution, with all bounded continuous observables, to (2/9)L R where L,R are independent copies of the displayed random sum. In fact approximation error decays geometrically up to polynomial factors. The normalized q is uniformly bounded above and below by fixed positive constants (sum the geometric kernel). Thus

2^(-r) sum_w (q(w)/3^r)^(-alpha) -> A.

Equivalently sum of q(w)^(-alpha) over words of length r tends to A, since 3^alpha=2. At s=alpha+delta, the corresponding sum is 3^(-r delta) times a uniformly bounded factor converging to A as r→infinity, delta→0. Uniformity follows from bounded positive normalized q and continuity in exponent. Geometric summation gives

log Z_2(alpha+delta) ~ A/(delta log 3).

Indeed higher powers in the logarithm expansion contribute O(1), since 2/3^(2alpha)<1. Choose delta=sqrt(A/(log3 log X)). Inserting this into the product bound proves the theorem.

### Numerical boundary replay

Indicative floating-point values from direct word sums:
[{"r":2,"min":12,"max":12,"weight":0.2085030644605403,"words":1},{"r":3,"min":32,"max":32,"weight":0.22458776370769978,"words":2},{"r":4,"min":84,"max":100,"weight":0.23796601037348064,"words":4},{"r":5,"min":216,"max":296,"weight":0.24877883410322033,"words":8},{"r":6,"min":548,"max":948,"weight":0.2574051753872158,"words":16},{"r":7,"min":1416,"max":2936,"weight":0.2642086407723009,"words":32},{"r":8,"min":3636,"max":9412,"weight":0.26950042521596335,"words":64},{"r":9,"min":9624,"max":29384,"weight":0.27355352949754275,"words":128},{"r":10,"min":25412,"max":93012,"weight":0.27661095120607565,"words":256},{"r":11,"min":69192,"max":288632,"weight":0.2788852423810803,"words":512},{"r":12,"min":188244,"max":900580,"weight":0.2805563532286961,"words":1024},{"r":13,"min":525816,"max":2770856,"weight":0.28177145389531616,"words":2048},{"r":14,"min":1468388,"max":8543988,"weight":0.2826472296026314,"words":4096}]

The analytical enclosure for A is obtained by replacing L by its first k bits L_k and by L_k+3rho^(k+1), and computing the two finite means. Their approximations are:
[{"k":8,"aLo":0.2772450873931824,"aHi":0.29262749071993466,"cLo":1.0047076269937643,"cHi":1.0322035086990653},{"k":12,"aLo":0.2832579849423113,"aHi":0.2862954394961763,"cLo":1.0155442464999067,"cHi":1.0209747096452293},{"k":16,"aLo":0.2844704952052667,"aHi":0.28507047817438924,"cLo":1.0177154878526617,"cHi":1.0187881655920406},{"k":20,"aLo":0.28471098623459484,"aHi":0.28482950132691615,"cLo":1.0181455847222278,"cHi":1.018357471634239}]
The formula, rather than the last floating-point digit, is the exact constant. For independently reproducing the finite approximations, enumerate all 2^k bit sums L_k and average the indicated negative powers. No estimate on actual prime targets or independence between different physical words is assumed.

## Three source lenses and peer connection

* [Residue aperture](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/RESIDUE_APERTURE.md): even full simultaneous congruence coverage can coexist with sparse absolute counts.
* [Core growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/CORE_GROWTH.md): invisible SCC ordering suggests multiset products for richer alphabets too.
* [Prime 6+4 selection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/PRIME_SELECTION_4_PLUS_6.md): the two extreme ends are genuine independent boundary registers in the one-apex law, unlike a mere component count.
* Shannon's [three-core recipe count](https://github.com/eliottcassidy2000/each-problem/commit/7f86f5d103c2a9c32cf99bfe9b5ca5b23dfcabc4) has linear-logarithmic average recipe multiplicity; the present two-chart grammar has a different cost exponent. Hadamard's opposite-end dyadic/ternary packets similarly separate two literal ends, but here the limit law is on normalized slot mass, not Collatz descent.

An arbitrary multi-apex or growing strong core is NOT ruled out. This strengthens a specific grammar obstruction, not Chan–Pak itself.
