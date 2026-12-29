# S58 transfer: primitive witness triangles and the fixed-radius strip-area hierarchy

Source [Mac-mini S58](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e). The archived triangular count is a count of formal missing residue pairs, not actual lonely witnesses. Nonunits cannot be inverted and the killer can itself have zero or ±k residue. The higher-level closure was not proved; here is a corrected count and an all-fixed-radius formula.

## Exact first-level triangle

For n≥4 put m=n−2, c=n(n−1), H=c+1, h=n/H. At the reduced grid t=a/D, gcd(a,D)=1, the danger radius for clearance >h is r=floor(hD). The radius-one band is exactly n≤D≤2n−2. Delete one speed k from [1,m]∪{c}. A witness at this grid whose uniquely bad **core** speed was k exists exactly when
1≤k≤min(m,D−n+1), gcd(k,D)=1, and c mod D is not 0,±k.
There is then one reflected pair of times ±k^{-1}/D; these are strict witnesses because every retained speed avoids residues 0,±1.

Let Φ(X)=Σ_{j≤X}φ(j), φ(1)=1, and U(n) count just the primitive pairs before testing c. Then

U(n) = Φ(2n−2)/2 − Φ(n−2).

Indeed write j=D−k. The raw triangle consists of 1≤k≤n−2<j, k+j≤2n−2 (size n(n−1)/2−1). Count coprime unordered positive pairs with sum at most 2n−2: (Φ(2n−2)−2)/2. Subtract the coprime pairs with both entries ≤n−2: Φ(n−2)−1. There is no remaining pair with both entries ≥n−1 and coprime (n≥4).

Define B_D=Σ_{k=1}^{min(m,D−n+1)}1[gcd(k,D)=1] and let z_D=min(c mod D, D−(c mod D)). The actual reflected witness count is

V(n)=U(n)−Σ_{n≤D≤2n−2,D|c}B_D−Σ_{n≤D≤2n−2,D∤c}1[1≤z_D≤min(m,D−n+1), gcd(z_D,D)=1].

The second correction removes at most one pair per modulus. The exact results (raw, primitive, after c) are n=10: (44,29,19); n=12: (65,43,34); n=14: (90,60,50); n=16: (119,75,63). In particular the n=14 per-k actual counts are 11,4,7,5,6,3,4,3,3,1,2,1, not decreasing. Uniformly for 1≤k≤m,

V_k(n) = (n−k) φ(k)/k + O(2^{ω(k)}+τ(c)+τ(c−k)+τ(c+k)).

This follows by counting units among the n−k consecutive D and subtracting divisors of c,c±k; all error terms are n^{o(1)} uniformly (standard divisor bound). Hence count for k=3 eventually exceeds count for k=2 by n/6+o(n), reversing the claimed ordering infinitely often. The total V(n)∼3n²/π², i.e. 6/π² of the raw triangle, by the elementary summatory totient estimate Φ(X)=3X²/π²+O(X log X).

## All fixed levels: one strip area, no internal chamber cuts

For any fixed integer r≥2, let V_r(n) count all reflected strict witnesses at reduced moduli in the band floor(hD)=r, across all single deletions k (a witness is counted only if exactly one original core speed is bad and c is safe). Define ℓ_r(y) as the length of points x∈[0,y] lying in exactly one of the r sets
S_j(y) = { x : |jx−l y|≤1 for some integer l }, j=1,...,r.
Here r≤y≤r+1. Let A_r=∫_r^{r+1} ℓ_r(y)dy.

**Theorem.** For every fixed r≥2,

V_r(n) = (3 A_r/π²)n² + O_{r,ε}(n^{1+ε}) for every ε>0.
Moreover ℓ_r(y) is affine on [r,r+1], so A_r=(ℓ_r(r)+ℓ_r(r+1))/2 is a rational number calculated by sorting a finite set of rational strip endpoints. The r=1 version uses ℓ_1(y)=2(y−1) and A_1=1. The first twelve coefficients of n²/π² (3A_r) are
3, 3, 5, 13/2, 77/10, 97/10, 739/70, 422/35, 492/35, 534/35, 6084/385, 7239/385.

Proof. For n sufficiently large relative to r, the band is D∈[rn−r+1,(r+1)n−(r+1)] and D>2m. Write b=a^{-1} mod D. Possible bad core speeds are the representatives ±jb mod D in [1,m], j=1,...,r. All those 2r residues are distinct, and no pair can have both signs in the core (D>2m). Thus exactly one bad speed iff exactly one j satisfies ||jb/D||≤m/D. With y=D/n and x=b/n this is membership in exactly one strip set S_j, but with the strip centers rescaled: equivalently |j b−lD|≤m for some l, which becomes |jx−ly|≤1−2/n. Replacing 1−2/n by 1 changes the length of the finitely many interval endpoints by O_r(1/n) in x, hence changes counts by O_r(1) per D (or by the unit-count discrepancy below).

The endpoints of S_j(y) are affine functions (l y±1)/j, plus 0,y. Within [r,r+1], each j contributes intervals with disjoint interiors. Any intersection of two endpoint lines lies at y=(±j±k)/(lk−mj) for integers l,m, with denominator nonzero; if y∈(r,r+1), the absolute denominator must be 1 because the absolute numerator is ≤2r. Then y is an integer, impossible. Boundaries 0,y give no extra interior intersections either (a nonzero slope difference has crossing magnitude at most r). Hence ordering is constant in the open band, and the length covered exactly once is affine, continuous including the endpoints. This is a literal chamber-free interval; it is not an assumption of random independent danger bits. Evaluating by rational sorting at the endpoints gives the listed coefficients. E.g. r=2 the two strip sets cover the circle, each length 2, so ℓ₂(y)=2y−4, area 1. For r=3 the triple overlap has length 2/3 on 3≤y≤4, by restricting x/y≤1/y and reflection; hence ℓ₃(y)=2y−6+2/3, area 5/3. Circle coverage in these examples follows from the pigeonhole principle applied to 0,x/y,...,r x/y.

For any fixed D the number of units in each interval of b-values is its length times φ(D)/D plus O(2^{ω(D)}), by inclusion-exclusion on prime divisors. Dividing by 2 for reflection and using b=n x gives (φ(D)/(2y)) ℓ_r(y)+O_r(2^{ω(D)}+1). Summed over the band the error is O_r(n log n), using 2^{ω(D)}≤τ(D). The weighted sum is (3n²/π²)∫ℓ_r by summatory totient and summation by parts; the O(r) endpoint shifts cost O_r(n). The killer c excludes at most O_r(1) unit residues per D except when D|c: indeed c a≡l mod D for nonzero |l|≤r can have solutions only if gcd(c,D)|l, and then has at most r solutions; zero requires D|c. Those exceptional moduli cost at most O_r(nτ(c))=O_{r,ε}(n^{1+ε}), proving the stated result. For r=1 the first-level proof supplies the count directly; the continuous one-sign region has length 2(y−1).

## Exact checks and limitation

- Raw first-level triangle, primitive filter and killer corrections enumerated for n=4..400: 10,666,199 pair checks. n=400 gives raw 79,799, primitive 48,545, actual 47,633.
- Independently compared direct a-grid speed loops and the inverse b-grid r-contact enumeration for n=6..45, r≤min(12,n−1): 452 band checks, 24,287,723 direct speed comparisons, no discrepancies.
- For n=240, r=1..8, actual witness counts 17357,17348,28951,37530,44559,56327,60869,70000; predicted π²V_r/n² approaches the coefficients above. Four-size inverse contact replay 5,104,018 comparisons.
- The strip-wall calculation reduces to two endpoints for every fixed r, not just the computed twelve. It does not uniformize error in r.

**Why even several levels cannot prove lowness by counting alone.** For a fixed n and any finite modulus cap Q, a speed w=k+u·lcm(1,...,Q), arbitrarily large, reproduces every named grid read of k for D≤Q, at every radius. Thus a finite multi-level budget without a physical height bound cannot force the literal speeds. The exact S57 high-speed peak analysis or another off-grid/height constraint is essential; noncanonical ties already refute unrestricted uniqueness for many n. This is a count of deletion witnesses before adding a replacement, not an unrestricted Lonely Runner bound.

## Archive lenses and peer
- [Codex S504 endpoint-labeled pressure DAG](https://github.com/eliottcassidy2000/math/commit/5f8768621ee47cf49a70b9e5bba8e5f7b47fa438) suggests keeping named walls; our strip endpoints cannot cross within a band.
- [Opus S163 circle dilation](https://github.com/eliottcassidy2000/math/commit/cbda08899bce07127e54b6ae1302553c1259a65c) motivates changing to x=b/n before measuring; unit density must then be included.
- [KPS S128c100 Pisano clock](https://github.com/eliottcassidy2000/math/commit/71d54bd8fc1150df722babf9250f7c039d99db98) distinguishes a common polynomial identity from arithmetic iteration; the raw triangle and its primitive correction likewise differ.
- [Peer finite live-strand transfer](https://github.com/eliottcassidy2000/each-problem/commit/f2e973890924fca40816f577d11b43c06450f9d8) keeps just the physical endpoints needed for future forbidden contacts. Here the number of active strip walls depends only on r, not n; no interior crossings need to be scheduled.

Next: obtain a joint height budget for killing these named witnesses at several radii, not merely add the scalar counts.
