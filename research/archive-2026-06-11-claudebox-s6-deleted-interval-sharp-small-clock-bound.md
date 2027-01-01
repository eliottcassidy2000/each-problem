# Sharp small-clock bound for deleting one runner from an interval

Source: [claudebox S6 freed-clock and ramification session](https://github.com/eliottcassidy2000/math/commit/549a4ef140da2ce801bc511543c95d6122f0bedf). Its large-clock result on [1,n] minus j has a complementary sharp small-clock bound, including every equally shared divisor obstruction.

Let V={1,...,n}\{j}, n≥3, and M(V)=max_t min_(v∈V)||vt||. Then:
- j>n/2: M(V)=1/j.
- 1≤j≤n/2: **M(V)≤2/(n+j+1)**, with equality iff gcd(j,n+1)=1. When equality holds the EXACT optimizing times modulo one are t≡±j^(-1)/(n+j+1), where the inverse is modulo n+j+1.

Proof of the first case: the speeds 1,...,j−1 force M≤1/j by the ordinary circle-packing bound applied to j points 0,t,...,(j−1)t. At t=1/j no remaining speed is divisible by j, so all distances are at least 1/j. This also isolates the precise scope of the archived freed-clock formula.

For the small-clock case, write r=min_(v∈V)||vt||>0, a=||jt||. If a≥r then all n+1 points 0,t,...,nt are pairwise separated by r, hence r≤1/(n+1)<2/(n+j+1). Otherwise a<r; because 2j≤n and 2j survives, ||2jt||≥r, so a≥r/2 and a>0. In either case all points are distinct at positive r. The only pairs of points at distance <r are the n+1−j pairs of indices differing by j, each at distance a.

Crucial literal adjacency: a short arc of length a between indices i and i+j contains no third marked point. If it did, that point would be at distance <r from BOTH endpoints, forcing its index to differ by j from each endpoint. No distinct index can satisfy those two equations. Thus every exceptional pair is an actual consecutive cyclic gap of length a. They are all distinct gaps; there are n+1−j of them. Each of the remaining j gaps is at least r. Summing around the circle,
1 ≥ (n+1−j)a+jr ≥ (n+j+1)r/2.
This gives the bound.

For equality put D=n+j+1. Then a=1/D and ALL remaining gaps are 2/D. Starting at the marked point zero proves that t itself is p/D for some integer p; the exceptional gap equation is jp≡±1 mod D. This forces gcd(j,D)=gcd(j,n+1)=1 and p≡±j^(-1). Conversely if this gcd is one take either such unit p. Of the integer speeds 1,...,n only j maps to either residue ±1 because the other preimage is D−j=n+1, just outside the interval. Every surviving speed therefore has distance≥2/D and equality follows from the bound. No other time can attain equality.

## Examples and exact replay

For n=14 the central drop j=7 has gcd(7,15)=1, so its blocked 1/7 clock is repaired exactly at 2/(14+7+1)=1/11. For all n=2j, gcd(j,2j+1)=1, yielding the universal central-deletion formula M=2/(3j+1). An explicit optimizer is t=3/(3j+1) because 3j≡−1. At n=19 the upper bound is strict for j=2,4,5,6,8, etc. whenever gcd(j,20)>1; the large clocks j=10,...,19 are exact 1/j.

Independent exact candidate-time replay for all n=3,...,40 and each j (817 cases) verified both bound and iff equality classification. Every maximum occurs at a kink or intersection of two piecewise-linear distance functions; its time denominator is ≤2n, since slopes are ±v (individual kink 2v, or crossing v±w), so enumerating all rational times p/d with 1≤d≤2n is exhaustive on this finite bank.

This is a sharp family-specific LRC bound, not a proof of general LRC(14), LRC(19), or the ramification-based difficulty conjecture. The missing-multiple case gives a strict upper barrier; it does not give the full smaller optimum when the gcd obstruction binds.

Archive lenses: [actual freed-clock source](https://github.com/eliottcassidy2000/math/commit/549a4ef140da2ce801bc511543c95d6122f0bedf), [named shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [actual Fibonacci clock Smith law](https://github.com/eliottcassidy2000/each-problem/commit/7a5269b1ab76d3c4aa5454c7f6b5da2a6c1eb18a). The key to the upper bound is counting actual consecutive short gaps, not treating the missing runner as an independent resonance.
