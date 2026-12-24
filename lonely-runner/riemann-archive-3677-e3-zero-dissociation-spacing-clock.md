# S263: E3=0 does not imply cancellation; exact missing-coefficient clock at every spacing

Rotation 113/5047, index 3677. [Opus S263](https://github.com/eliottcassidy2000/math/commit/abc4ed0524c2d418265250ca8a1b78d0310b83d2) emphasizes ±1 additive/Schur relations as an empirical predictor of conditional overlap. We give an exact primitive DC family with NO Schur triples and even no signed subset relation involving the core, yet persistent conditional discrepancy. Its entire spacing clock admits a closed rational table, with uniform actual-height error. This is a counterexample to E3 sufficiency, not to LRC.

## 1. Strong dissociation of the core from all ±1 subsets

Fix integer K>=2, Q=360360, g>=Q+1 with g=1 mod Q. Define
```
V_(K,g)={g} union { (K*d-1)*g+1 : d=3,...,14 }.
```
There are 13 distinct speeds. Every noncore w_d is divisible by d because g=1 mod Q. Thus all denominators 2..14 are killed; g itself is a unit mod30030 and gcd(g,w_d)=1 for every d. The common gcd is1. Every sum of two noncore speeds is 2 mod g and neither g nor any noncore speed has that residue. Adding g to a noncore speed would need the slope gap 1, whereas all noncore slope gaps are multiples of K. Hence the whole row has E3=0 (even with repeated summands).

In fact an arbitrary integer relation
```
h_0*g + sum_d h_d*((K*d-1)*g+1)=0
```
with |sum_d h_d|<g forces sum_d h_d=0 by reduction modulo g; hence h_0=-K*sum_d d*h_d. Every nonzero participating core frequency is divisible by K. In particular NO signed subset relation with core coefficient +/-1 and other coefficients in {-1,0,1} exists, regardless of support. More generally for coefficients bounded by H with 12H<g, every participating core coefficient with magnitude <K is impossible. So this family defeats an E3 or ±1 dissociation criterion, not merely a pairwise coprime heuristic.

## 2. Exact limiting clock in K

Use u=g*t mod1 and conditional grid t=(u+j)/g as in S260. Noncore phases are (K*d-1)*u+t. The common shift drops from the interval-union measure, so the limiting safe length for fixed u is F(Ku), where F(v) is the complement measure of the twelve circle arcs of radius rho=1/14 centered at -i*v, i=0,...,11. Explicitly,
```
F(v)=sum over cyclic gaps delta_j(v) max(0,delta_j(v)-1/7).
mu=int_0^1 F(v)dv = 3427/24255.
```
The limit of the conditional core bad density is
```
p_K = (2/(K*mu)) int_0^(K/14) F(v) dv
    = 1/7 + C_(K mod14)/K
C_h = (2/mu)[int_0^(h/14) F(v)dv - (h/14)*mu].
```
The first equality uses symmetry F(v)=F(1-v); the second uses periodicity. Exact integration uses the center collision and gap breakpoints v=(m+e)/|i-j| for e=0,+/-1/7, together with multiples of 1/14. There are 151 cuts including 0,1. The gap-length formula is affine inside each cell, so midpoint integration is exact.

The COMPLETE signed spacing clock C_h, h=0,...,13:
```
0,
31337/95956,
4486/23989,
2211/23989,
836/23989,
1621/23989,
-948/23989,
0,
948/23989,
-1621/23989,
-836/23989,
-2211/23989,
-4486/23989,
-31337/95956.
```
In particular K=2 has exact limiting conditional bad density **1/7+2243/23989=.23635833090166325...**, despite E3=0 and complete ±1 core dissociation. K=3 gives .1735795573. K=6 is BELOW the uniform 1/7, while K=8 is above; the sign is not determined by Schur count, which is identically zero throughout. K=7 or14 gives equality in the limit, and if g=1 modulo K then all noncore speeds are divisible by K; the physical K-grid lift with gcd(g,K)=1 gives exactly 1/7 a.e. for K divisible by7.

## 3. Uniform actual-height bound and a fixed-Fourier-bank obstruction
The endpoint correction from S260 applies to each safe gap of F(Ku) on each base segment. At one v-period the 151-cut sweep contains exactly 192 positive safe-gap segments. Over K periods there are 192K such segments; near the circle seam use the unwrapped endpoints and the common shift -(3K-1)u. Both endpoint slopes are negative, of magnitude at least 3K-1. The interval boundaries u=1/14,13/14 occur at our subdividing cut set (since v=Ku crosses a multiple of 1/14 there), so restricting to the core-bad region requires no extra segments.

For each endpoint e(u)=s*u+b, the exact integrated shifted-grid error on [L,R] is
```
[P((gs-1)R+gb)-P((gs-1)L+gb)]/[g(gs-1)],
P(x)=frac(x)*(1-frac(x))/2.
```
Each costs <=1/[8g*(g*(3K-1)+1)], so the actual good mass and the actual joint bad mass each differ from their two-torus limits by <=192K/[4g*(g*(3K-1)+1)] <20/g^2, uniformly K>=2. Dividing by actual good mass gives
```
|p_actual(K,g)-p_K| < 300/g^2  for g>=360361.
```
Indeed mu=3427/24255>0.14, the ratio difference is at most (20+20p_K)/(g^2*(mu-20/g^2)), and p_K<=1. Thus the K2 excess .093501188... is certified for every g in the progression, at arbitrarily large physical speed. All these families are safe: p_K<=1/7+max|C_h|/2<1 and the error is tiny, while their noncore good mass stays positive.

A further consequence: for each fixed K the limiting conditional phase profile depends on Ku, so its Fourier coefficients in u are EXACTLY zero at h=1,...,K-1. Actual coefficients at every fixed h in that range tend to zero by the same finite-grid convergence (multiply the endpoint integrals by e(-hu), or use bounded grid discrepancy and integrate). But for K=57, all first fifty core-harmonics vanish in the limit while p_K=1/7+(31337/95956)/57=.14858655977556964..., strictly biased. For every prescribed fixed harmonic bank choose K larger, with K=1 mod14; the omitted bias is explicitly positive and of order 1/K. This does not refute an absolute error bound decaying in the cutoff; it refutes a claim that a fixed low-degree truncation captures the entire discrepancy uniformly in relative accuracy.

Exact replay: build C, all rational base intervals; sort centers with their integer lift labels at each midpoint, retain each adjacent gap >1/7 and integrate its linear length after removing the two collar widths. For actual g repeat the base segments K times with u=(v+q)/K and add the primitive endpoint formula. Exact rational computations at g=360361 and K=2,3,7,14,15,57,100 match the limiting clock within the stated bounds; at K2 actual ratio .23635833090285707, at K57 .1485865597755137. No physical grid of size comparable to g*K is necessary.

## Fresh dictionary probes
* [Affine mask versus marked return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/affine-mask-versus-marked-return/README.md): a multiplier mask may preserve the quotient yet hide the translation mark. Here E3 and the first K-1 frequencies miss the named K-period phase; they are not the actual joint return observer.
* [Prime covering menu to multiplicative overlap moment](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/prime-covering-menu-to-multiplicative-overlap-second-moment.md): cancellation over a full CRT box is not pointwise cancellation on a fixed arithmetic ray. The exact spacing clock shows the difference in a continuous conditional observable.
* [14 depth-sum two-prefix words](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s142-depth14-two-prefix-words.md): a fixed coarse address can be shared by distinct marked phase numerators; here mod14 resolves the entire coarse spacing dependence while actual height still pays a separate endpoint correction.
* Peer [S268 entire Rule90 Hamilton chronicle collisions](https://github.com/eliottcassidy2000/each-problem/commit/038b8f425311253956ea48443882d4cbce036620) demonstrates that many fixed reads need not recover the hidden physical data. The analogy here is explicit: the K-period Fourier support lies outside the fixed low bank despite the real clearance bias.

S263's proposed E3/dissociation sufficiency is false; a relation with core coefficient K survives even though ALL signed subset relations involving that core are absent. An effective certificate must retain weighted relation lengths (or the actual joint phase law), not just ±1 Schur counts. General anti-concentration and LRC remain open.
