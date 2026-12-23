# S239 continuation: eight normalized bits of A000568 using at most three free parts

Status: exact uniform congruence at every odd n≥11, with independent finite controls. This is a precision refinement of the archive, not a full-value formula or a proof of a tournament path spectrum.

Source [S239 precision proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session239_sequence_engines_20261110/precision/PROOF.md). It gives the normalized value U_n=A000568(n)/2^{(n−1)/2}, the cutoff L(r)=(r−1)^2/2−v2(r!), and explicit mod4/mod8 formulas. Here the entire first **eight** bits are reduced to pair/triple arithmetic, despite five-cycle strata entering the generic cutoff at bit six.

For n odd≥11 define:
- For g=3,5,7, A_g(n) is the sum of (abc)^{-1} over distinct odd a<b<c, a+b+c=n, whose three pairwise gcds sum to g. All inverses are in Z/256.
- C(n) is the number of distinct odd a<b, a,b≥3, a+b=n−3, gcd(a,b)=1.
- D(n) is the number of distinct odd a<b<c, all ≥3, a+b+c=n−2, pairwise coprime.
- For x∈{1,3,5,7} put y=n−2x and delta_x=x+2gcd(x,y)−2 if y>0. Include x only if y>0, y≠x and delta_x<8.

Then the uniform formula is
```
U_n = n^{-1} + 4 A_3(n) + 16 A_5(n) + 64 A_7(n)
      + sum_{included x} 2^{delta_x} (x^2 y)^{-1}
      + 32 (3(n−4))^{-1} + 128(C(n)+D(n))   mod 256.
```
The g=3 class is pairwise-coprime triples; g=5 is exactly one gcd3, the rest1; g=7 exactly one gcd5, the rest1 (two gcd3's force all three divisible by3, which would raise the sum to at least9). Only reductions mod64,16,4 of A3,A5,A7 respectively are needed. C,D need only parity. The repeated-part sum has at most four terms. Thus a direct calculation is O(n²) candidate triples instead of the O(n^4) general five-cycle cutoff; no A000568 full integer is constructed. This remains polynomial in numeric n, not log n.

## Proof: exact five-cycle strata

Use S239's Davis contribution 2^delta/z_odd with delta=G−(r−1)/2−v2(z_lambda). For r≥7, L(r)≥14 and all terms vanish modulo256. The single-cycle term is n^{-1}.

For three distinct parts, G is odd, v=0, so delta=G−1. The surviving G are exactly 3,5,7, contributing the first three weighted sums. For a repeated part x,x,y with x≠y, delta=x+2gcd(x,y)−2, as in S239. Because gcd≥1, the only possible repeated x are 1,3,5,7. With all three equal, n≥11 forces x≥5 (or no such partition), so delta=3x−2≥13. The small exceptional n=3,5,9 are intentionally excluded from the statement.

For five parts, G≥10 is even. The denominator valuation v≤3. Contributions surviving delta=G−2−v<8 require:
1. If G=10, all pairs are coprime. Repeated parts can only be ones. With exactly four ones and one part n−4, v=3, delta=5, odd denominator 3(n−4), giving the explicit 32 term. Five ones would require n=5. With exactly two or three ones, v=1, delta=7; these are precisely the D and C counted patterns, respectively. The odd denominator disappears modulo256 because each contributes 128. With at most one one the parts are distinct, v=0, delta=8, so the contribution vanishes.
2. If G=12, surviving requires v=3. The only multiplicity patterns of five parts with v=3 are four equal plus one other, or all five equal. If the repeated part is1 then G=10, not12; if it is≥3 then the six pairs among four repeated parts alone already contribute at least18, forcing G>12. Hence no contributions.
3. If G≥14, delta≥9 even with v=3, so none survive.

This exhausts every odd partition, proving the formula.

## Independent controls

Compared the formula at every odd n=11..201 (96 values) against an independently implemented truncated Davis sum with all nondecreasing odd partitions into at most five parts, explicitly including denominator valuations and gcd costs. Then used the *full* Burnside integer sum n! times each term for all ten odd n=11..29, divided exactly by n! and the normalization, and checked the same residues. Results:
```json
[{"n":11,"s":113,"counts":[1,0,0],"C":1,"D":0},{"n":13,"s":159,"counts":[1,1,0],"C":1,"D":0},{"n":15,"s":149,"counts":[3,0,0],"C":1,"D":0},{"n":17,"s":203,"counts":[3,1,0],"C":2,"D":1},{"n":19,"s":17,"counts":[3,2,0],"C":3,"D":0},{"n":21,"s":43,"counts":[6,0,1],"C":2,"D":1},{"n":23,"s":241,"counts":[6,1,0],"C":3,"D":3},{"n":25,"s":215,"counts":[6,4,0],"C":4,"D":2},{"n":27,"s":253,"counts":[10,0,1],"C":3,"D":3},{"n":29,"s":255,"counts":[9,3,0],"C":5,"D":5}]
```
The formula and cutoff proof supply all n≥11. The values above are residues, not full isomorphism counts.

## Archive and user connection

This is the concrete binary-reading refinement requested for A000568. S224's parity-smooth self-converse coefficients, S235's four-mark Boolean projection, and S237's exact low-bit observer quotient provide separate historical routes to the same discipline: retain only the cycle strata that can actually affect a chosen bit. The recent peer grade-multiplicity / three-mark gate (ff5a0bb9221fc25600c1c172519f54af34516dd6) suggests carrying the exact low-bit atoms rather than brute forcing five-part partitions. Rule 90/Gilbreath share the notion of local binary information moving through a triangular array, but we do NOT infer prime-gap behavior from this Burnside congruence. The new C,D parity counts and gcd-restricted triple sums are the retained arithmetic information needed for further sequence simplification.
