# S239: six normalized binary digits of A000568 at every odd order

Source [S239](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S239.md), THM-5098. The modulo-16 odd-order formula is already proved in [November 3 FOUR_BITS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paired_recursions_20261103/FOUR_BITS.md); credit that priority. This extension keeps two more bits, including the first five-cycle stratum. Here cycles mean cycle lengths of Burnside permutations, not directed cycles of a tournament.

Write U_n=A000568(n)/2^((n-1)/2) for odd n. For n>=5 define
- S(n)=sum (abc)^(-1) over positive distinct odd a<b<c, sum n, pairwise gcds 1, computed mod16.
- D(n)=number of the same distinct triples with gcd(a,b)+gcd(a,c)+gcd(b,c)=5, computed mod4.
Then inverses are in Z/64 unless lower modulus is indicated:
```
U_n = n^-1 + 2(n-2)^-1 + 4 S(n) -16 n D(n)
      +8 [n>=7,3∤n] (9(n-6))^-1
      +32 [n>=11,5∤n] +32      (mod64).
```
U_1=U_3=1. The guards mean a term is zero unless condition holds.

## Proof
For an odd partition with r cycles, multiplicities m_j, normalized valuation delta=sum gcd-(r-1)/2-sum v2(m_j!). Its odd denominator is product of cycle lengths times odd parts of multiplicity factorials. The source lower bound (r-1)^2/2-v2(r!) excludes r>=7 (increasing and already 14 at r=7). One cycle contributes 1/n.

For 3 distinct lengths, delta is the odd gcd sum minus 1, an even integer. Only gcd sums 3 and 5 survive mod64. Sum3 gives 4S(n); sum5 gives 16/(abc). Since three odd numbers satisfy abc = -(a+b+c) mod4 (check the parity of the number of entries 3 mod4), the latter contributes -16nD(n).

For two equal lengths a,a,b (a!=b), delta=a+2gcd(a,b)-2. Below6 only a=1 (delta1), a=3 coprime to b (delta3), or a=5 coprime to b (delta5). These give the corresponding reciprocal and guarded terms above. For three equal lengths a>=3 delta=3a-2>=7; a=1 occurs only at n=3.

For 5 lengths, sum gcd>=10 and v2(product multiplicity factorials)<=3, so delta>=5. Equality requires every pair gcd1 and multiplicity valuation3. The sole possibilities are (1,1,1,1,n-4), including five 1s at n=5. Regardless of the odd denominator these contribute exactly32 mod64. Every other five-cycle term is zero. This completes the formula at every odd n.

D(n) vanishes identically when 3 divides n: exactly one pair has gcd3, forcing its entries to be multiples of3 and the third to be a nonmultiple. For 3∤n it has a particularly direct pair-board interpretation: choose distinct coprime positive odd u<v, set a=3u,b=3v,c=n-3(u+v)>0, and require gcd(c,uv)=1. The third entry is automatically distinct and coprime to3. This counts each D triple once, with no factorial adjustment. It is a new local factor gate, separate from the 5-repeat correction.

## Replay and complexity
1,633,211 direct odd-partition contributions with r<=7 at n=5,7,...,151 using the exact valuation and odd denominator, checking against the displayed weighted triple and repeat formula. Higher r excluded analytically. Mod64 evaluation visits O(n^2) triples, a fixed-precision result rather than reading all binary digits or counting without calculation. At mod16 it specializes to the already known F1 formula; modulo8 and 4 recover source THM-5098.

## Structural crosswalk
Gilbreath's first-hit boundary appears as a precision-dependent cycle cutoff: five-permutation-cycles first appear at bit six, not whenever the physical order first reaches five. Odd-modulus wedge CRT separates the gcd3 obstruction from new gcd5 repeat. S223 signed square-sum graph uses the same 1/3/5 shifts but in a different number family. Littlewood S184's exact distinct-slot triangular tariff likewise distinguishes repeated and distinct slots. Nemenyi's archived even-order six-bit formula has a genuinely different four-body statistic; this odd-order computation remains a three-body weighted sum plus repeat corrections. No Chan–Pak or Gilbreath proof follows.
