# Oracle S19: exact shallow gate product and protection tariff

2026-12-30. Transfer of [HYP-1892, adelic gap-debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1892-lrc-n16-adelic-gap-debt-product.md), [S19 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/rapidity-supersingular-two-and-n16-adelic-product-s19.md), and both the S19 and S360 endpoint programs. The explicitly requested first shallow class is solved exactly; the unrestricted product lower bound remains open.

## 1. Named endpoint tariff (all n≥3)

The labeled endpoints of a speed v>0 are t=(nm+ε)/(nv) mod 1, 0≤m<v, ε=±1. Let w>0 be a candidate protector, g=gcd(v,w), V=v/g, W=w/g. Its exact number of strictly protected endpoints of sign ε is

    g * ( floor((V-1-εW)/n) - ceil((-V+1-εW)/n) + 1 ).

Proof: in the reduced denominator nV, the residue W(nm+ε) ranges over every residue congruent to εW modulo n exactly g times. This uses gcd(V,W)=1, not gcd(W,n)=1. Strict protection selects the representatives r∈[-V+1,V-1], which are unique modulo nV. Count the integers in the indicated congruence class in that interval. The two signs have equal counts by reflection. This gives a local exact load and, retaining the residue support, the actual covered endpoint set.

The depth for n=2^s is precisely s+v₂(v), as the endpoint numerator is odd. The odd part is not necessary for a lower-valuation protector to work: at n=16, v=16, w=1 protects t=1/256. An argument from the smallest POSSIBLE residue cannot establish protection of a given endpoint. The formula above is the corrected named register.

## 2. The one-gate all-lower shallow class

The 15-element speed sets studied by the stated shallow next step are exactly S_d={1,...,16}\{d}, 1≤d≤15. For d≤14 let q=31. Choose a inverse to d modulo 31. Because 31 is prime, every speed in S_d is a unit. By the first fine-band law for n=16, its only forbidden antipodal numerator is the inverse speed class. No v∈S_d satisfies v≡±d mod31, since 31-d≥17. More strongly every distance at a/31 is at least 2/31>1/16; hence a strict gap exists. For d=15 use t=22/47, where all named speed distances are at least 3/47>1/16 (calculate residues for v∈{1,...,14,16}). Thus all fifteen instances have strict positive gaps, not just isolated boundary witnesses.

In fact the corresponding all-n observation is: if a prime p=2n−1, removing any d≤n−2 from {1,...,n} gives a strict witness at d⁻¹/p. This does not handle the last missing class d=n−1, whose opposite representative n remains.

## 3. Sharp product within the shallow class

Let D be the number of distinct endpoints surviving every protector, G the maximum safe open interval length. The archived product is nGD. Exact values:

| removed d | D | G | 16GD |
|---:|---:|---:|---:|
| 1 | 4 | 7/256 | 7/4 |
| 2 | 4 | 13/960 | 13/15 |
| 3 | 8 | 1/112 | 8/7 |
| 4 | 8 | 11/1664 | 11/13 |
| 5 | 16 | 1/192 | 4/3 |
| 6 | 8 | 3/704 | 6/11 |
| 7 | 24 | 1/280 | 48/35 |
| 8 | 16 | 7/2304 | 7/9 |
| 9 | 12 | 7/640 | 21/10 |
| 10 | 8 | 3/364 | 96/91 |
| 11 | 20 | 5/768 | 25/12 |
| 12 | 8 | 1/140 | 32/35 |
| 13 | 24 | 1/192 | 2/1 |
| 14 | 12 | 1/264 | 8/11 |
| 15 | 16 | 1/416 | 8/13 |

Minimum exactly 6/11, attained by removing 6. This is strictly below the dyadic ladder floor 34/33 suggested in the reflection. It does not refute the weaker conjecture that some positive universal floor exists. It disproves the claim that the measured ladder products give the global floor, even at the first shallow class. The textbook rational product formula for a *single rational number* is not an identity between an endpoint count and an unrelated interval length.

Reproducible exact census, using only small rational integer arithmetic:
1. For d=1..15, put all endpoint values (16m±1)/(16v) mod 1 in a set of reduced fractions, v∈S_d, m=0..v−1.
2. Sort by cross multiplication. The safe predicate for p/q is 16 min(vp mod q,q-vp mod q)≥q for all v∈S_d.
3. Count safe endpoint values for D. For each consecutive pair, including the wrap, the sign predicate is constant on the open arc; test its exact rational midpoint and take the largest safe length G. An interior arc cannot contain a further listed endpoint by construction.
4. Fractions are reduced to compute 16DG exactly. The tariff formula was separately checked on 3,952,800 labeled endpoint tests for n=3..20 and v,w=1..60, zero disagreements.

For arbitrary n, if B positive-length safe components and I isolated safe points occur, D=2B+I (the circle contains forbidden open arcs). Consequently nGD≥2n·safe measure. This is an exact topological lower bound, but it is not uniform when safe measure tends to zero. A universal lower bound needs further arithmetic control, not merely the formal analogy with rapidity.

## Cross-index
[Prior first fine doubling edge cover](https://github.com/eliottcassidy2000/each-problem/commit/ebb97903e335816dbebcd3d907fec036f6f0b1d1) identifies the literal numerator register. [Seven-sector association](https://github.com/eliottcassidy2000/each-problem/commit/e77b165eb2e9b1e830c317dd4ed63209a514a50b) illustrates the separate roles of physical intersections and scalar bounds. [Primitive failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md) warns against extending numerical certificate minima from special families. [Direct moment LP](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) retains an independent live-mass gate; the new count provides exact pairwise input, not the missing triple correlations.
