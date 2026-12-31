# S664: all-modulus trace/norm branch-count theorem

Source: [actual triune cycle atlas](https://github.com/eliottcassidy2000/math/blob/5c8f59f163397085306c2d21d35ea8b52620b3df/07-reflections/triune-cycle-everywhere-s664.md); its Vieta lab over F17 records at most two ordered branches after retaining sum and product, one after a branch mark. Over the composite modular clocks central to the user's prior arithmetic structures, that bound fails in an exact, classifiable way.

For M>=2 and s,n mod M define
F_M(s,n)=#{(x,y) mod M : x+y=s, xy=n}.
Since y=s-x, this is exactly the number of roots of x²-sx+n=0. Over a field the ordered pair requires at most one branch bit, but nilpotent defects at prime powers enlarge the fiber.

## Prime-power law

For odd p and M=p^k, the bijection z=2x-s gives z²=Δ=s²−4n. Write v=min(k,v_p(Δ)).
* If Δ=0: F=p^floor(k/2), since z must be divisible by p^ceil(k/2).
* If v<k is odd: F=0.
* If v=2r<k: F=2p^r when Δ/p^(2r) is a nonzero square mod p, zero otherwise. Divide z=p^r w, then solve the unit-square congruence modulo p^(k−2r). Two unit roots lift uniquely by Hensel; each gives p^r free lift digits.

For p=2 and k>=1:
* Odd s: modulo 2 the quadratic is x²−x+n≡n, so if n is even both roots lift uniquely (derivative 2x-s odd), F=2; if n is odd, F=0.
* Even s: choose an integer representative s=2h, translate x by h. The root equation is z²=δ=h²−n mod2^k. If δ=0, F=2^floor(k/2). Odd nonterminal valuation gives zero. For v_2(δ)=2r<k, divide by 2^r. With l=k−2r, the odd-unit square root count at modulus 2^l is 1 at l=1; 2 at l=2 iff the unit is 1 mod4; 4 at l>=3 iff it is 1 mod8; zero otherwise. Multiply by 2^r for free lift digits. The usual square criterion follows from the structure of the odd units mod2^l; equivalently beyond length3 every valid pair of roots related by adding 2^(l−1) has just one member continuing to either next digit, each with two lifts, giving four roots inductively.

The even-s formula is unchanged by choice of representative h: if s is shifted by 2^k, h changes by 2^(k−1) and the translated root equation is bijectively reparametrized; for k=1 use a fixed even representative (only s=0 mod2).

These formulas give full local fiber histograms. For odd p each fixed s translates n bijectively to Δ, and at valuation 2r the squared-unit count among possible Δ is φ(p^(k−2r))/2; the zero case contributes one Δ. At p=2 the odd-s branch gives two roots for half the n and zero for the other half; each even s translates n bijectively to δ, and the unit-square proportions at lengths 1,2,≥3 are 1, 1/2, 1/4 among units. Thus distribution under CRT is determined by multiplying local fibers.

## Exact maximum branch capacity

For odd p:
* k even, maximum p^(k/2) (the zero discriminant).
* k odd, maximum 2p^floor(k/2) (discriminant p^(k−1), a square with largest nonterminal valuation).

For p=2 the maximum is 2^ceil(k/2): even k choose the zero square class; odd k>=3 choose valuation k−3 and residual unit 1 mod8; at k=1 use odd sum and even product.

For arbitrary M=product p^k, CRT decomposes both marked pairs and observations, giving
max F_M = product of the local maxima above.
The maxima occur simultaneously by choosing their s,n coordinates independently and lifting by CRT. This proves that the exact worst-case fixed-length branch register needs ceil(log2(max F_M)) bits, and that it suffices (enumerate root branches canonically). When x-y is a unit modulo M, every local branch has exactly two roots, so the full ordered fiber has 2^ω(M) points, even without nilpotent defects. They correspond to independent local swaps at each prime-power clock.

Examples:
|M|max ordered branches|bits|
|--:|--:|--:|
|14|4|2|
|17|2|1|
|21|4|2|
|27|6|3|
|42|8|3|
|80|8|3|
|125|10|4|
|140|8|3|
|1806|16|4|
|2000|40|6|

The user's 80→2000 ratio 25 gives an actual branch-capacity change: M=80 attains 8 roots at (s,n)=(0,16), while M=2000 attains 40 at (0,400). Check by CRT: both have mod16 zero-square classes, while the 5-power component increases from two to ten roots (for M=2000, x²≡100 mod125). Likewise 27 (=3³) gives capacity6, 125 (=5³) capacity10. These are exact algebraic local transitions, not claims that a numerical echo establishes the continuum geometry or π/e transcendence relations.

## Exact replay

Enumerated every ordered pair mod M and compared complete fiber tables to the prime-power formula for every 2<=M<=160: 1,378,159 (M,s,n) cells; no miscounts or maxima mismatches. Direct pseudocode:
```
for M in 2..160:
  table=zeros(M,M)
  for x in 0..M-1:
    for y in 0..M-1:
      table[(x+y)%M,(x*y)%M] += 1
  for s,n:
    assert table[s,n] == product of local quadratic-root formulas
  assert max(table) == product of local maximum formulas
```
Independent arithmetic-bridges review confirms all odd, dyadic, CRT, and maximal-capacity cases.

Three archive lenses: [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [CRT occupancy aliases](https://github.com/eliottcassidy2000/math/commit/8339f0c5a71c4842e16f22dc0ecef167291cc48b), [signed Frobenius clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md). The [primitive cotangent shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/1a252a029fe12fab7f07a4bd84240338e75dee15) has a parallel prime-power multiplicity drop; this theorem instead measures exactly how much ordered Vieta branch information reduction loses. Over the integers and fields with no nilpotent ambiguity, sum/product identify the unordered pair; over composite rings they do not.