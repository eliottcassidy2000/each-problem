# S241 continuation: polynomial-cost coprime tournament bank and exact marked chart addition

Status: proved for the explicitly specified union of inherited plus-endpoint and minus-fan gadgets; and a uniform physical amalgam on the marked strong repunit chart. No global optimal size lower bound or unrestricted Chan–Pak claim.

Source [S241](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session241_prime_relations_20261110/README.md), which proves the Fermat-only bank optimum 2^k−1+2k and asks whether a different coprime bank beats it, and [chart proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session241_prime_relations_20261110/repunit_chart/PROOF.md), which asks for a physical addition gadget. Both are resolved in the following scoped senses.

## 1. The exact mixed-bank optimum

Use two available actual strong tournament families from [THM-4748](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4748-two-reversed-arcs-exact-path-counts-the-seven-mod-eight-lines-and-the-mersenne-side-three-arcs-from-transitivity.md):
- plus gadget with H=2^e+1, e≥1, prescribed order e+2 (one reversed extreme arc);
- minus gadget with H=2^e−1, e≥4, prescribed order e+2 (Fibonacci fan), and minus exponent 2 represented by the triangle of order3. Exponents 1 and 3 do not furnish nontrivial allowable minus generators.

Among these gadgets, the minimum total prescribed order of any k-element pairwise coprime bank is obtained by taking the k cheapest members of the infinite, pairwise coprime list
```
positive Fermat weights 2^(2^i)+1, costs 2^i+2, i≥0;
negative Mersenne weights 2^p−1, costs p+2, p an odd prime ≥5;
one extra weight 2^9−1=511, cost11.
```
All weights are actual Hamilton counts, not assumed prime. Fermat primality is irrelevant; no Mersenne prime conjecture is used. As S241 proves, pairwise coprimality makes the prime-index ordinal-sum encoding faithful for multiplication, divisibility, numerical gcd/lcm and coprimality.

**Proof of pairwise coprimality.** Distinct Fermat numbers coprime; every prime factor of F_i has order of 2 exactly 2^{i+1}, incompatible with an odd Mersenne exponent. The negative exponents (odd primes ≥5 and 9) are pairwise coprime, and gcd(2^a−1,2^b−1)=2^gcd(a,b)−1.

**Proof of optimality within the union.** Start with any pairwise coprime bank. For each plus exponent e, replace it by 2^{v2(e)}: its weight divides the original plus weight, and cost cannot increase. Two such reduced weights cannot coincide, because the original bank was coprime. If there is an even minus exponent, its weight is divisible by3, so replace it by the plus exponent1/triangle at cost3. There can be at most one such exponent and no plus-F0 already; this replacement also preserves pairwise coprimality. Remaining minus exponents are odd. They are pairwise coprime by the repunit gcd identity. For each odd exponent e, if 3 divides e replace it by9 (e≥9, since 3 is forbidden); otherwise replace by any prime divisor p≥5, reducing cost. The new odd exponents are still pairwise coprime because their prime supports lie in the supports of the old exponents. They are automatically coprime in weight to the reduced Fermat bank, by the order argument above. Thus the original bank is mapped to a subset of the displayed infinite bank with no increase in prescribed total order. Selecting the k cheapest members now gives both a lower bound and a realizing bank. All costs in the displayed bank are distinct, so the minimizing weight multiset is unique except for the two identical triangle descriptions. (Changing tournament families or allowing a smaller realization of the same weight is outside this optimum.)

First fifteen total costs (compare Fermat-only):
```json
[{"kind":"+","e":1,"cost":3,"k":1,"total":3,"old":3},{"kind":"+","e":2,"cost":4,"k":2,"total":7,"old":7},{"kind":"+","e":4,"cost":6,"k":3,"total":13,"old":13},{"kind":"-","e":5,"cost":7,"k":4,"total":20,"old":23},{"kind":"-","e":7,"cost":9,"k":5,"total":29,"old":41},{"kind":"+","e":8,"cost":10,"k":6,"total":39,"old":75},{"kind":"-","e":9,"cost":11,"k":7,"total":50,"old":141},{"kind":"-","e":11,"cost":13,"k":8,"total":63,"old":271},{"kind":"-","e":13,"cost":15,"k":9,"total":78,"old":529},{"kind":"+","e":16,"cost":18,"k":10,"total":96,"old":1043},{"kind":"-","e":17,"cost":19,"k":11,"total":115,"old":2069},{"kind":"-","e":19,"cost":21,"k":12,"total":136,"old":4119},{"kind":"-","e":23,"cost":25,"k":13,"total":161,"old":8217},{"kind":"-","e":29,"cost":31,"k":14,"total":192,"old":16411},{"kind":"-","e":31,"cost":33,"k":15,"total":225,"old":32797}]
```
The mixed bank already beats the old cost at k=4 (20 instead of23), at k=10 costs96 instead of1043, and at k=15 costs225 instead of32797. By the prime number theorem the k cheapest costs sum to (1/2+o(1)) k² log k, since odd prime exponents have prime-counting asymptotics and Fermat costs contribute only O(log x) entries up to x. This gives a polynomial rather than exponential arithmetic carrier. There is no reliance on unknown prime-value distributions of tournament counts.

## 2. Exact marked repunit addition as a physical amalgam

For n≥2, the archived Q_n has an apex v and chain consisting of
```
W^(n−1) L L W^(n−1) L
```
where W means v beats the vertex, and L means the vertex beats v. All spine arcs point forward. The axis frame is v and the three L's, in their displayed order. Keep that frame and the two ordered W gaps as marks.

Given marked Q_a,Q_b with a,b≥2, identify their two copies of the four-vertex frame, preserving its orientations. In each of the two gaps concatenate the W vertices from A and B with **one** fresh W vertex between the lists. Orient all spine edges forward and all frame-to-apex edges according to the displayed labels; both input charts embed inducedly. The new gap sizes are (a−1)+1+(b−1)=a+b−1. The resulting tournament is exactly Q_{a+b}, strong by the original fan cycle, and has
```
H(Q_{a+b})=H(Q_a)H(Q_b)+H(Q_a)+H(Q_b).
```
The order precisely equals |Q_a|+|Q_b|−4+2=2(a+b)+2; in this frame-preserving chart merge the two fresh spine vertices are necessary, since each gap would otherwise have one fewer vertex. The operation is associative on canonical marked isomorphism classes: gap sizes compose by shifted addition, and repeated concatenations retain each operand's ordered gap as an induced list. The chart's n=1 triangle is a special smaller carrier; successor n→n+1 is obtained by inserting one W in each gap when n≥2, and Q2 is a direct base case. No universal two-input gluing for arbitrary tournaments with the same H is asserted.

This is not just a scalar identity: the identified four-vertex frame, two independent ordered gaps, and two new vertices are the exact physical data specifying the glued tournament. Ordinary multiplication still uses ordinal sum; shifted multiplication now uses the frame amalgam. Neither realizes arbitrary numeric sums of odd path counts.

## Connections and limits

S218's valuation support / Fermat exponent bank, S219's prime-factor escape, and S232's independent subgroup bank give the arithmetic contrast: using both signs of the powers of two drastically reduces the total physical cost of faithful arithmetic. The recent neutral-gadget short-gap factorization (KPS Nov10 S22) supplies the structural analogue for the two-gap chart amalgam, while the peer's multi-port clock shift (137,504,76 on Slack around p179806...; source peer S181) reinforces preserving the named frame rather than total H alone. The combined bank uses only ordinary primes as exponent labels, so no assertion about five Fermat primes is needed. This settles the specific bank-cost and marked-chart construction questions under the stated family constraints, not the existence of every odd target.
