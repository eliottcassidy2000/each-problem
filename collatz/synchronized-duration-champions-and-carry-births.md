# Synchronized Collatz joins: exact carry births and an all-depth condition

Use the accelerated odd map T(n)=(3n+1)/2^{v_2(3n+1)}. For a p-step odd history let E be the sum of its positive halving exponents. A synchronized rival has the same terminal odd value, the same p and also the **same E**. Thus it meets at the same shortcut time E, or at the same ordinary Collatz time E+p. This strengthens the conclusion of the [equal-depth champion quota](https://github.com/eliottcassidy2000/each-problem/commit/7b04046c571f61d79deba59134b1c5d7b57ff1b8), not the claim about a hypothetical counterexample's convergence.

For every p the odd-start density s_p of starts with no smaller synchronized rival exists and satisfies
```
s_p = O(p^(-0.3689789787...) exp(-0.0393926772... p)).
```
In particular density-one odd starts have a smaller synchronized rival at some finite p. Conversely the smallest positive odd seed of any component must have maximal carry at its actual duration for **every** p, without any reciprocal-height estimate or depth cutoff. This only imposes a necessary condition; the density-zero infinite survivor set need not be empty.

## Exact residue and duration bank

For a p-step word with total E, write its start as (2^E y−C)/3^p. Its admissible odd targets are exactly one residue modulo 3^p. All such positive odd targets give positive ancestors: each inverse operation (2^e y−1)/3, when integral, is a positive odd integer for positive odd y and positive exponent e. The residue condition ensures integrality of all reverse steps by affine concatenation. Fix p,E and target residue. Larger C is exactly a smaller input at every target, with no exceptions. The maximum C is unique as a word: equal E and C would give the same start and deterministic forward path. This winner occupies one dyadic cylinder of odd density 2^-E. Each native word has a disjoint cylinder from every other word at the same p. The infinite E sum gives the natural density: after E≤M the omitted mass is at most the probability that a sum of p fair-geometric positive exponents exceeds M, tending to zero, since each parity cylinder has weight 2^-E.

Let Q_p(E) be the carry residues C modulo 3^p realized at exact duration E, and write b_p(c) for the first E realizing each carry residue. Increasing the last **forward** exponent changes E but leaves C unchanged. Thus Q_p(E) is nested after the rotation from target residues to carries. More precisely, Q_1(E)={1} for E≥1 and, for p≥2,
```
Q_p(E) = Q_p(E−1) union [3 Q_(p−1)(E−1) + 2^(E−1)] modulo 3^p.
```
The new term comes exactly from appending a last exponent of one. If the last exponent is larger, decrement it to belong to the previous cost bank. Hence the exact synchronized champion density is
```
s_p=sum_E |Q_p(E)|2^-E = 2 sum_c 2^(-b_p(c)).
```
For p≥2 every unit carry eventually occurs. Fix the last p−1 exponents; as the first exponent a varies, C=3^(p−1)+2^a C_rest with C_rest a unit. Powers of two generate the unit group modulo 3^p (2 is primitive modulo 9 and the order lifts by three per added trit, by the binomial expansion). Translation by 3^(p−1) preserves the unit set.

The exact recurrence saturates at durations 18,20,22,25,27,29 for p=7,...,12. The exact densities are respectively
```
79083/2^17, 286944/2^19, 1043898/2^21,
7616586/2^24, 27859713/2^26, 102163419/2^28.
```
These are significantly larger than the minimum-duration champion densities, as they should be. A synchronized failure can nevertheless never heal: carry a smaller rival through the identical actual later suffix, retaining equality of p and E and a strictly smaller source. Thus these banks form a decreasing sequence of actual start conditions.

## Exponential bound without affordability assumptions

At any given cost E, there are at most min(binomial(E−1,p−1), 2·3^(p−1)) survivors, the latter being a per-cost residue quota. Let alpha solve F(alpha)=log 3 for F(x)=x log x−(x−1)log(x−1) and set E0=floor(alpha p+log(p)/(2F'(alpha))). Below E0 the weighted composition count is backward dominated by a geometric progression since alpha<2. Stirling's estimate gives binomial(E0−1,p−1)=O(3^p). Above E0 sum the residue quota against the geometric weights 2^-E, not against a count of all durations. Both terms are O(3^p 2^-E0), with exponent alpha log 2−log 3 and power log 2/(2F'(alpha)). Thus the same exponential rate applies without throwing away the higher duration layers.

Three sources: [origin-nest max law](https://github.com/eliottcassidy2000/math/commit/730a24bc094029248e2a6b15d35fd5d74be3fc69) motivates a first-birth representation; [Joukowski circular reparametrization](https://github.com/eliottcassidy2000/math/commit/77e7be0c1ffc57a6be10151399d67260ed19af1a) distinguishes a rotating target chart from the stationary carry chart; [seven-site phase table](https://github.com/eliottcassidy2000/math/commit/21887fdb263ac06550964f439369495b3b83d4b2) is an independent example where an occupied-cell profile is finer than its capacity bound.
