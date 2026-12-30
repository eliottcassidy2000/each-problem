# Universal bounded-profile formula for the sixth normalized local Burnside bit (mod64)

2026-12-30. Uses [all-arity normalized sector tariff](https://github.com/eliottcassidy2000/each-problem/commit/2f566b976e034675845350f43e4dccea902f35e4) and the peer's mod32 extension. Retain odd n>=k>=3, normalize by the same sector power b, and call the leading profile L. Let l>=2 be number of nonunit odd parts a_i>=3, m=k-l, A=prod a_i, c_l=v2(k!/m!), o_l=oddpart(m!). Contribution of a profile is exactly 2^(c_l+h)/(o_l*A*prod oddpart(t_a!)), where h=sum_(i<j)(gcd(a_i,a_j)-1)-sum_(a>=3)v2(t_a!). All inverses are modulo64. (The normalized Burnside factor depends only on these gcd exponents and factorial/length denominators.) This gives a compact uniform alternative to listing every k congruence class.

Modulo64 only l<=7 can contribute since v2(8!)=7. For l=2,3 use c_l=v2(k−1)≥1, for l=4,5 c_l>=3, for l=6,7 c_l>=4 (for odd k). The complete list of profile types that can have c_l+h<6 is:
  N: all distinct and all pair gcds1, h=0.
  E: one duplicate3, all other pair gcds1, h=1.
  G: all distinct, exactly one gcd3, other gcds1, h=2.
  F: one duplicate5, all other pair gcds1, h=3.
  Q: all distinct, exactly one gcd5, other gcds1, h=4.

There is no missing simultaneous multiple-gcd profile at this precision. If l<=3 (base>=1), two gcd3 pairs with distinct factors force either three multiples of3 (then three gcd3 pairs, total≥6) or, with repetition, one duplicate3 and another multiple of3 (again ≥6 minus1=5). Triple duplicates cost≥5 as well. The only different two-pair possibility would be disjoint pairs, requiring l>=4 whose factorial base is already≥3. For l>=4 only h<=2 can enter, so two independent gcd surcharges or repeated patterns exceed budget. A duplicate7 costs5 and cannot enter even the cheapest l=2,3. Two duplicate3 pairs impossible (would be four identical 3's); a duplicate3 and duplicate5 costs≥4, but requires l>=4. Thus the above five classes cover all surviving profiles, with no odd multiplicity factorial remainder except 2! whose odd part is1.

Define for any profile class C the marked sum S_C(d)=sum_(profiles C of arity l and sum n-k+l) A^(-1) mod2^d, with d<=0 interpreted as zero contribution. Then the sixth bit formula is simply
  V = L + Σ_(l=2)^min(7,k) Σ_(C,h) 2^(c_l+h) S_C(6−c_l−h)/o_l  (mod64),
where only the five classes above are needed. In particular the new profile class is exactly-one-gcd5, while the duplicate5 needs one further odd inverse bit at c_l=1. This formula needs no separate simultaneous multiple-gcd register until mod128 (then duplicate3 plus a third multiple of3 may enter).

## Named elementary reads
The lowest denominator read modulo2^d can be computed without multiplying all factors explicitly via elementary symmetric sums of t_i=(a_i−1)/2. A=∏(1+2t_i)=Σ 2^j e_j(t); with d≤5 retain j≤d−1, then invert by the finite geometric sum in the even element A−1. The exact sum e1=(n−k)/2 is fixed across profiles, so at the sixth local bit only pair/triple/quadruple marked symmetric reads are needed even for class N at base1. This generalizes prior mod16 inverse product formulas without natural-number casework.

## Check of classification
The list was independently enumerated for arities2..7, odd parts up to31, and all relevant odd k up to15, against exact tariff c_l+h<6. Every surviving profile had exactly one of the five signatures. The proof above removes the finite part-size cutoff. This is a bounded local-bit formula, not full A000568 read without enumeration and not a Chan–Pak proof.
