# Corpus passage 41: two exact basin classifications, and a modular observer impossibility

Read user-supplied convo.md lines 19420–20084 in full. It contrasts the rational quadratic orbit at −29/16 and digit-cube compression, as well as conditional arithmetic H witnesses. We derive exact basin statements in their proper domains and an all-modulus loss theorem.

## 1. Complete rational preperiodic classification

For f(x)=x²−29/16 over Q, the rational preperiodic points are exactly
```
±1/4, ±3/4, ±5/4, ±7/4.
```
Proof: for each odd prime ℓ, v_ℓ(−29/16)≥0. If x has negative valuation then v_ℓ(f(x))=2v_ℓ(x) and iterated values strictly decrease, impossible for a finite orbit. Thus x has no odd-prime denominator. At 2, if v₂(x)<−2 then the valuation doubles, while if v₂(x)>−2 the constant term dominates and next valuation is −4, after which it doubles. Hence every preperiodic x has exactly v₂(x)=−2, i.e. x=k/4 with odd integer k. The induced map Q(k)=(k²−29)/4 sends odd k to odd integers; for |k|≥9, its positive value exceeds |k| (k²−4|k|−29>0), continues increasing without bound. The remaining eight states have the explicit transitions ±1→−7, ±3→−5, ±5→−1, ±7→5. These show all eight preperiodic. This classifies rational *preperiodic* points, not all real-bounded rational orbits; a rational orbit can escape in a p-adic norm without escaping in the real norm. The unsigned four-state quotient has its stated ternary cycle and a transient, but odd mod8 is not an autonomous quotient.

## 2. Exact digit-cube basin census in a finite trap

Let C(n) be the sum of cubed decimal digits of a positive integer. For d≥5 digits, C(n)≤729d<10^{d−1}≤n (first verify d=5 then the bound grows exponentially). Hence every orbit eventually reaches ≤9999; its next value≤4·729=2916. The interval [1,2916] maps into itself (all entries at most four digits, nonzero). A functional-graph replay over precisely this finite interval gives the following exhaustive attracting cycles, with counts of seeds in that interval:
```json
{"1":45,"153":972,"370":509,"371":867,"407":105,"55,133,250":167,"160,217,352":134,"919,1459":78,"136,244":39}
```
The sorted cycle labels suffice to identify components; directed cycles obtained by C. Replay:
```
for n=1..2916:
    follow C until first repeated value
    label n by the sorted values of that final cycle
    increment count
```
Every positive multiple of 3 reaches 153. Indeed C(n)≡n mod3, and in this finite census 153 is the only cycle in residue0 (its basin contains exactly 972 seeds). There are six attracting components in residue1 and two in residue2; no other positive cycles. This is an unconditional finite-trap proof of digit-cube convergence to a finite cycle, not analogous to Collatz unless one supplies an actual global trap.

## 3. Every finite modulus hides the distinctions among all six residue-one basins

For any positive modulus M there exists one residue class modulo M which contains arbitrarily large positive integers in EACH of the six attracting components of C lying in residue1 mod3. Similarly some residue class contains arbitrary large members of both residue2 basins. Thus no finite modulus, regardless of size, distinguishes all final digit-cube components.

Proof: the following six decimal words all have digit sum22 but visit distinct final components:
```
word, attractor (sorted cycle), first cube report
499 370 1522
589 55,133,250 1366
778 1 1198
1399 919,1459 1486
1489 136,244 1306
1588 160,217,352 1150
``` For residue2 take digit sum8: words 8 and1124 lead respectively to371 and407.

Given any fixed finite collection of digit words with identical ordinary digit sum S, factor M=2^u5^v M0, gcd(M0,10)=1. Let P be any positive period with 10^P≡1 modM0 (if M0=1 choose P=1). Choose a≥max(u,v) and encode each word's digits d_j at positions a+jP (starting j=0), filling all intervening sites with zeros. The padded value X=Σ_j d_j10^(a+jP) has modulus0 on the 2,5 factors, and ≡10^a S modM0. All padded words therefore share one residue modulo M. Their C-values are unchanged by digit separation or zero padding. Increasing a by multiples of P preserves their common congruence, gives arbitrarily large values, and preserves their eventual cycles. This proves the claim.

## Scope

The source's equal-cardinality observations correspond to distinct mechanisms. Unlike the universal Collatz progression theorem, this digit-cube modular invisibility is supported by exact finite basin data and an explicit digit-position dilation; it does not imply the same phenomenon for prime gaps. The rational classification uses local denominator escape, whereas the digit cube classification uses actual global size descent into a finite trap.

Three roots: [quadratic 29/16 signed register](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/quadratic_2916_odd_pair_triangles_n4_20261102.md), [digit cube and parity-dual](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/parity_dual_cube_digits_singer_13_26_20261204/README.md), [mod9 marked carry](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md). The [all-progressions Collatz theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f88a6f69cdf7b0c661d250cc2928ad9423dd98bc) guarantees that a residue class contains predecessors of all targets but does not give bounded forward orbits; here eventual components are already finite and verified, so the modular information loss can be observed concretely.