# Shifted blocks: exact maximum, unique peak, and a full upper-tail phase law

Transfer 366, index 2648, [mac-mini S43](https://github.com/eliottcassidy2000/math/commit/b1d3070ef0158b8a99bbc669a8172583bb938a85). The taxonomy conjectures shifted consecutive blocks are easy and that large/spread primitive speeds are automatically far from tight. The first statement has an exact formula; the second fails even among covering sets.

## 1. Shifted block theorem
For integers m>=1,d>=1, S={m,m+1,...,m+d},
M(S)=m/(2m+d).
For m>=2 the only maximizing phases mod 1 are ±1/(2m+d). For m=1 the maximizers are exactly a/(d+2), gcd(a,d+2)=1.

Set Q=2m+d, h*=m/Q. The phase 1/Q attains h*. Every positive local maximum of the folded-tent minimum has reduced rational denominator q<=2(m+d): at an apex or crossing of opposite slopes of two tents, q divides a sum of two retained speeds (including the same speed twice).

Case m<=d+1: any q<=d+1 has a multiple among the block; any q in (d+1,m+d] is itself in the block. Such phases have zero clearance. Therefore m+d<q<=2(m+d). A reduced numerator is a unit mod q. If the minimum numerator distance is r, the residues from S union −S must avoid the 2r−1 central forbidden residues, even after multiplication by that unit. For q<=Q the union is the interval [q−m−d,m+d] with 2(m+d)−q+1 sites, so r<=q−m−d. For q>=Q the union is [m,q−m] with q−2m+1 sites, so r<=m. (The intervals overlap since q<=2(m+d) and q>m+d>=2m−1.) Thus clearance <=min(m/q,1−(m+d)/q) <=m/Q, with equality only q=Q and r=m. If m<d/2, the complementary interval [−m+1,m−1] modulo Q must be invariant under the unit numerator. For m>=2 test 1 to see that its least positive absolute representative p<=m−1. If p>=2, choose j=floor((m−1)/p)+1<=m−1; then m<=jp<=2m−2<Q/2, contradiction. Hence numerator ±1. For m=1 every unit works.

Case m>=d/2: h*>=1/4. Reflect t into [0,1/2]. If h>1/4, all consecutive fractional phases occupy an interval of length <1/2, so their successive difference cannot be t−1, only t. At h=1/4 the only possible wrap is t=1/2, which gives an integer among any two consecutive speeds and is excluded. Thus d t<=1−2h and mt>=h (since ||mt||<=mt), giving h<=m/(2m+d). Equality forces t=1/Q. The two cases together cover every m,d.

## 2. Exact upper-tail safe measure and moving boundary

Write mu(h)=Leb{t mod1: min||vt||>=h}. For m>=2, all h*>=h>m/(Q+1) have exactly the two reflected peak intervals (at h=h* singleton peaks), and
mu(h)=2(m−Qh)/(m(m+d)).
Indeed in the rational-denominator case any q≠Q gives height <=max(m/(Q+1),(m−1)/(Q−1))=m/(Q+1); at q=Q a nonmaximizing numerator distance is <=m−1. For m>d+1, the threshold m/(Q+1)>1/4 and the no-wrap argument below shows all later peaks are below it. The primary interval is exactly [h/m,(1−h)/(m+d)], where all phases are between h and 1−h; crossing either boundary violates its named endpoint. The reflected copy is disjoint except the trivial measure-zero case, and no other component can have a peak above the barrier.

More generally for every h>1/4 the no-wrap condition makes the lifted first phase mt=j+fraction, with common integer j>=0 throughout the block. Exact intervals are [(j+h)/m,(j+1−h)/(m+d)]. Therefore
mu(h) = 2/[m(m+d)] sum_{j>=0} (m−Qh−jd)_+.
All intervals lie in [0,1/2] by dt<=1−2h. For fixed d and m→infinity, mu(h)→(1−2h)²/d for fixed h in (1/4,1/2). At a top deficit c/Q (fixed c>=0),
m² mu(h*−c/Q)→2 sum_{j>=0}(c−jd)_+.
This is an exact boundary-layer staircase, not a general Farey-distribution formula. It distinguishes shifted blocks even where a scalar max is an insufficient observer. Compare [the AP Farey boundary-layer law](https://github.com/eliottcassidy2000/each-problem/commit/627104795c46adfd07d29647d8f70fb4c7c6dd0e) and the peer [midpoint spline jump identity](https://github.com/eliottcassidy2000/each-problem/commit/6f69b5d5ca131022a57c000e6a3473674449c3cf).

## 3. Spread is not a reduction
For n>=4 and arbitrary K>=3 divisible by lcm(2,...,n), put
S_K={K,2K,...,(n−2)K,(n−1)K+1}.
It is primitive (gcd(K,(n−1)K+1)=1) and covering (K covers every q<=n). Both its min speed and its minimum gap tend to infinity, yet M(S_K)=1/(n−1). Upper bound is the consecutive AP subcore, by the circle packing of 0,t,...,(n−2)t. For equality choose t=(a+1/(n−1))/K within 1/(2K) of 1/2 by choosing a nearest integer. Then the first n−2 distances have minimum 1/(n−1); the final speed's phase is t mod1 because (n−1)K t is integer. As K>=3, t in [1/3,2/3], so its distance is also >=1/(n−1). This exact primitive family has margin only 1/[n(n−1)] over the Lonely Runner threshold. Consequently large speeds and spread alone do NOT isolate the hard core. The source's n=14 finite classification is not a general partition proof.

## Exact replay
3,800 pairs (n=3..40, m=1..100, d=n−2) checked by enumerating all candidate j/(a+b), comparing integer rational distances; zero failures for M=m/Q. The formulas and upper-tail proof are all-height, not an extrapolation.

## Three archive lenses
- [S532 independent-pair CRT channels](https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b): the union of positive and negative velocity marks matters, not just individual phases.
- [S5 three-case criterion](https://github.com/eliottcassidy2000/math/commit/2a17e5ac05157b3d685302416f0c81721bea8cf6): clustered first-gap intervals are valid but large min speed alone is not an analytic reduction.
- [S29 exact wall transfer](https://github.com/eliottcassidy2000/math/commit/b2ac779dca7682f0ac1cf5bd03605b508f6c5d4d): preserve the literal endpoint and signed window rather than infer global optimality from a scalar maximum.

This proves the shifted-block family and supplies a hostile covering family, not unrestricted LRC or Hardy's conjecture.
