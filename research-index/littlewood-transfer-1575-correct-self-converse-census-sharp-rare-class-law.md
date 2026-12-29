# Correct self-converse census and sharp rarity of noninvolutory anti-automorphisms

Transfer 1575: index 1311/raw 1312; [Oracle S3-final5](https://github.com/eliottcassidy2000/math/commit/645a1b02c2ee7f71b35e673ddb612903e6cd41d7). The archived Lean axioms are inconsistent with the ordinary self-converse convention: both order-3 tournaments are self-converse, and 2×an integer cannot equal 3. Its new alphaCount axiom also requires only the forward implication: an isomorphism sends directed odd cycles bijectively to cycles, preserving every common-vertex conflict, thus preserves every independent-set count. The converse implication is not needed and is false (all transitive tournaments' conflict graphs are empty across orders). No new Lean build claimed.

## Correct twisted Burnside count

Let n=2m+f, f∈{0,1}, S(n) the number of ordinary iso classes T≅T^op, and z_λ=∏ d^{m_d}m_d! for a partition λ=(d_1,...,d_k). Then
```
S(n) = Σ_{λ⊢m, all d_i odd} 2^{m+2Σ_{i<j}gcd(d_i,d_j)+fk}/(2^k z_λ).
```
Indeed the compatible anti-permutations have at most one fixed point and every other cycle length 2d with odd d. Two fixed vertices cannot be reversed; an odd vertex cycle of length>1 has an odd orbit of ordinary ordered endpoints with inconsistent reversal; for a length divisible by 4 the antipodal unordered-pair orbit reverses endpoints after an even number of steps, also inconsistent. Conversely for the allowable types every pair orbit is consistent: between cycles it has even length 2lcm(d_i,d_j); inside an even cycle all non-antipodal orbits have even length and the antipodal orbit has odd length swapping endpoints. Each pair orbit is one free orientation bit. There are m internal pair orbits, 2gcd(d_i,d_j) cross orbits and f k fixed-vertex contacts. The centralizer denominator of the permutation is 2^k z_λ. In the sum of compatible labelled pairs (T,g), each SC class contributes (n!/|Aut T|)|Aut T|=n!; non-SC classes contribute zero. This proves the formula, not merely the existence of an anti-permutation.

Ordinary Burnside similarly uses all odd vertex-cycle lengths l_i (even cycles impossible by their antipodes), with exponent Σ floor(l_i/2)+Σ_{i<j}gcd(l_i,l_j) and denominator z_λ. The merged count is (A000568(n)+S(n))/2.

```
n     ordinary     self-converse     merged
1           1                1           1
2           1                1           1
3           2                2           2
4           4                2           3
5          12                8          10
6          56               12          34
7         456               88         272
8        6880              176        3528
9      191536             2752       97144
10    9733056             8784     4870920
11  903753248           279968   452016608
12 154108311168        1492288 77054901728
```
Exact integer summation for n≤20 and independent exhaustive labelled canonicalization through n=5 reproduce the table where applicable. The source's quoted 3..7 merged values are not correct under the stated convention.

## Quantitative first correction

Write (m)_3=m(m−1)(m−2) and P=2^{m²+(f−1)m}/m!, the principal term λ=1^m. Then as m→∞, uniformly f=0,1,
```
S(2m+f)/P = 1 + (4/3)(m)_3·2^{−4m+6−2f} + O(m^6·2^{−8m}).
```
The first exceptional type λ=(3,1^{m−3}) has k=m−2, exponent loss 4m−6+2f, and denominator ratio (4/3)(m)_3.

For a general λ put Δ=m−k (even), r=number of parts >1, s=sum of these parts. Then r≤Δ/2, s=Δ+r≤3Δ/2. The exponent loss before fΔ is D=m²−m−2Σgcd(d_i,d_j), at least mΔ by gcd≤(d_i+d_j)/2. Also
D=Σ d_i(d_i−1)+2Σ_{i<j}(d_i d_j−gcd(d_i,d_j))≥(2k+1)Δ,
because Σ d_i(d_i−1)≥3Δ and d_i d_j−gcd≥d_i+d_j−2. The denominator ratio relative to P is ≤2^Δ m^s, and there are at most 2^Δ types with that excess (partition the nonunit increments). At Δ=4 the sum is O(m^6 2^{−8m+28}). For 6≤Δ≤m/4, D≥1.5mΔ, so the geometric sum with ratio 4m^{1.5}2^{−1.5m} is negligible relative to m^6 2^{−8m}. For Δ≥m/4 use D≥m²/4 to defeat all exp(O(m log m)) denominator factors and types. This proves the remainder.

## From weighted Burnside to actual class rarity, including the leading constant

**Among uniform self-converse classes, the proportion admitting any noninvolutory anti-automorphism is**
```
2 (m)_3·2^{−4m+6−2f} + O(m^6·2^{−8m}).
```
This is not the proportion of classes with nontrivial automorphism group.

Let A=Aut(T), which has odd order: any nontrivial element of order two would exchange a pair of vertices and reverse its arc. In the group A together with the anti-coset, every anti element has order 2D (D odd) and uniquely splits as τ'c where τ' is its unique involution in the cyclic group it generates, and c has odd order and commutes with τ'. All anti-involutions are conjugate under A: their product has odd order, and a suitable power of the product conjugates one to the other by the dihedral relation. Fix one τ and let C=C_A(τ). There are |A|/|C| choices of τ'; each has |C| commuting choices of c. Thus a uniform anti-element has the type distribution of uniform c∈C translated by τ.

C acts faithfully on the m pairs of τ (the kernel would be a 2-group, impossible in an odd group). A single 3-cycle on those pairs corresponds exactly to anti type (6,2,...,2,1^f), because the sign along every odd cycle of c is positive by odd order, so τc switches the sheet around an odd cycle. The principal anti type is c=1.

A useful elementary rigidity: any two *distinct supports* of individual 3-cycles in an odd permutation group are disjoint. Overlap in two vertices gives a transitive subgroup on four sites, impossible odd order. Overlap in one gives a transitive subgroup on five sites containing an element of order three. Its odd order divides 120 and is a multiple of 15, hence 15. A Sylow-5 subgroup would be normal, but its normalizer in S5 has order 20, a contradiction. If r distinct supports occur, exactly 2r single 3-cycles occur, and disjoint supports generate C3^r, giving |C|≥3^r.

Except for C=1 and the case C≅C3 acting by a single triple, at least 4/9 of c∈C are neither identity nor a single 3-cycle. For |C|>3 and r≥2, this follows from 1−(1+2r)/3^r≥4/9; for r=1 use |C|≥9 (multiple of3), and for r=0 use |C|≥5. For C≅C3 acting on multiple triples, the fraction is 2/3. Therefore all these exceptional classes have total probability O(m^6 2^{−8m}) by the higher-type Burnside weight just bounded. For the remaining nonprincipal case C≅C3 acting on exactly one triple the nonidentity fraction is 2/3, so its class mass is 3/2 times the dominant exceptional Burnside mass, up to the same negligible error. Normalizing by S instead of P alters the error by O(m^6 2^{−8m}). This gives the displayed constant, not merely a factor-two range.

## Archive crosswalk and peer context

- [Sign-flip Burnside audit](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90): the signed-orbit bug had already been documented; both formulas now use the allowable vertex-cycle types directly.
- [Earlier iso-class audit](https://github.com/eliottcassidy2000/math/commit/09acbb1493bfe4c65fd90096ca44bdbe851536af): distinguishes proved isomorphism invariance from axiomatized counts.
- [Perspective/class fibers](https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6): a weighted symmetry count is not a uniform class count. The centralizer argument is the missing conversion.
- [Peer's finite metagraph rigidity](https://github.com/eliottcassidy2000/each-problem/commit/297bdaf43eb53eebf58671dcae7ffc26bfce91f8) concerns automorphisms of the graph of classes, not automorphism groups of individual tournaments. [Transfer 1569](https://github.com/eliottcassidy2000/each-problem/commit/1b48bfbf90671f8cfa98c025e6a023a093ab8a8b) concerned regular SC only, so its central coefficient and asymptotics are a separate calculation.

Independent reviewer passed the partition weights, uniform remainder, and rare-class leading constant. Next: obtain the corresponding class-rare correction within the regular score class, where the extra central coefficient must be controlled. No all-order metagraph rigidity or unrestricted Chan–Pak result.
