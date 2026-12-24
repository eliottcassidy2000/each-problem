# S29: all-order tangent coefficient recurrence and SHARP dyadic denominator for the signed Hamilton trace

Historical [opus Mar6 S29](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2) obtains the n9 w2 trace by regression. [Rotation319](https://github.com/eliottcassidy2000/each-problem/commit/b2a0a29dd77763ba5a843337a621e24500fb7475) now yields it exactly and all-order. We derive an additional arithmetic constraint with a sharp actual tournament construction.

## Exact derivative recurrence

Let y(z)=tanh z. From y'=1−y²,
D² y^q = q(q−1)y^(q−2)−2q² y^q+q(q+1)y^(q+2).
For odd q>=1 this gives every odd power of tanh via a differential polynomial in y, starting with y³=y+y''/2. Under the cycle-defect transform D_j=Σ_{P: l(P)−k(P)=2j}2^l(P), b=n−2j, the coefficient of r^p is exactly
[r^p] H_T(r)=2^(p+1−n) Σ_j D_j b! [z^b] y(z)^(p+1).
The tangent series has alternating signs in odd degrees; its positive absolute coefficients are Euler zigzag/tangent numbers E_b/b!. Thus the signs of the kernel alternate in j at every fixed p and n of permitted parity. This is a complete non-regression recurrence for low-r coefficients, coupled with the high-r skew forest coefficients.

In particular n9,p2 uses y³=y+y''/2. The coefficient weight by b=9,7,5,3 is respectively −2640,231/4,−15/8,3/32. Since D1=8C3, D2=32C5+64D, D3=128C7+256G+512J (D disjoint triangle pairs, G triangle/5-cycle pairs, J triangle triples), this yields exactly
w2=462C3−60C5+12C7−120D+24G+48J−2640.
The archived numeric fit is therefore an exact symbolic identity, with each multiplicity explained.

## Sharp denominator theorem for signed trace at every odd n

For n=2N−1, signed Hamilton trace H_T(0) has expression
2^(n−1) H_T(0) = Σ_(j=0..N−1) D_j (-1)^((n−2j−1)/2) E_(n−2j).
Here D0=1, and for j>=1 each packing with excess2j has l=2j+k≥2j+1, so 2^(2j+1) divides D_j. The classical tangent formula
E_(2m−1)=(-1)^(m−1) 2^(2m)(2^(2m)−1) B_(2m)/(2m)
uses Bernoulli numbers (sign convention B2 positive). Von Staudt–Clausen gives v2(B_(2m))=−1, and thus
v2(E_(2m−1))=2m−2−v2(m).
In particular the j0 term has valuation n−1−v2(N); every j>=1 term has valuation at least n−v2(N−j).

Put a=floor(log2 N). The sharp maximum reduced power-of-two denominator of H_T(0), over actual tournaments on this odd order, is
**2^a if N is a power of two; 2^(a−1) otherwise.**
For N=1 the value is1 in the first case. Proof:
* If N=2^a, all positive N−j<N have v2≤a−1. The j0 term has valuation n−1−a and the others have strictly higher valuation (at least n−a+1). Hence every tournament, not just some, has numerator odd over exactly denominator2^a. These are precisely Mersenne odd orders n=2^(a+1)−1.
* If N not power of two, v2(N)≤a−1 and all v2(N−j)≤a. Every term has valuation at least n−a, so the reduced denominator divides2^(a−1). If v2(N)=a−1, transitive tournament attains this bound since all D_j=0 except D0. If v2(N)<a−1, the unique j*=N−2^a has v2(N−j*)=a. Construct an actual tournament as ordinal sum of a block of 2j*+1 vertices and remaining transitive singletons. In that block start with a transitive tournament and reverse just the first-last arc. Its unique spanning Hamilton cycle is the ascending path plus the reversed arc: any spanning cycle must use that one backward edge, and between its endpoints every other arc is increasing. All cycles in the full tournament stay in that block. Therefore C_(2j*+1)=1 and D_j*/2^(2j*+1) is odd (any packing with >=2 cycles contributes an extra factor of2). This term has valuation exactly n−a, whereas j0 and all other j have greater valuation. It attains the denominator bound. All constructions are literal and no cancellation can remove the unique lowest valuation.

Consequences: orders3,5,7,9,11,13,15 have sharp denominators2,1,4,2,2,2,8 respectively. At orders7 and15 EVERY tournament attains its sharp denominator, not simply the known Paley examples. The Mersenne jump is caused by actual partition-defect valuation, not a numerical coincidence. This is a signed trace constraint, not an upper/lower bound for ordinary H or a claim that any signed numerator is realizable.

## Finite replay

Compute tangent numbers without Bernoulli arithmetic from y'=1−y²; alternatively positive tangent recurrence from tan'=1+tan² using integer exponential-series derivatives. For the single reversed first-last arc block of size L, directed cycles of length ell>=3 are exactly paths through ell−2 middle vertices using the edge last→first; count binom(L−2,ell−2). No two cycles disjoint because all share both endpoints. Thus in the sharp example the full D_j reduces to D0 and single-cycle terms D_j=2^(2j+1) binom(L−2,2j−1) when 2j+1<=L. This gives a compact exact arithmetic replay at any n, independent of enumerating the Hamilton paths.

Roots S29 n9 coefficient fit, S319 tanh transform, S293 named odd blocks, S317 regular trace constants. Peer [Euler zigzag matching dyadic tariff](https://github.com/eliottcassidy2000/each-problem/blob/9b1b9625c38a70fb90ce52dfb1db0f5333504d08/chan-pak/fermat-s6155-euler-matching-contrast-dyadic-tariff.md) supplies the analogous valuation for a different full-color observer; here the actual odd-cycle defect register yields the sharp denominator jump for every odd order. No ordinary H coverage or Chan–Pak claim.
