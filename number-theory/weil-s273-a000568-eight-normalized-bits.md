# S273 / transfer 643 — eight normalized bits of A000568 and the first five-cycle register

Chronological index 5290, Session239 (00-navigation/S239.md), frozen math 7aa86d85a019c1b5744e217af7c38e608234b470. [THM-5098](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5098-precision-cycle-cutoff-and-normalized-tournament-congruences.md) proves U_n=A000568(n)/2^((n-1)/2) is integral for odd n, and has mod4, mod8 formulas and a general precision-dependent cycle cutoff. [THM-5097](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5097-factorial-gauge-integral-cycle-response-recurrence.md) supplies its factorial-gauge modular evaluation. [THM-5099](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5099-value-refined-scc-recurrence-and-sharp-seven-symmetry-gap.md) separately preserves the actual path-value support. New: explicit formula for U_n modulo 256, retaining precisely the first nontrivial five-cycle register. This extends the source's derived mod8 formula; it is not a new Burnside count or general computational record.

## Register definitions and theorem

For odd n>=5 let S_g(n), for g=1,3,5, be the sum of (abc)^(-1) over distinct positive odd a<b<c, a+b+c=n, whose three pairwise gcds as a multiset are {1,1,g}. The inverses are in Z/256 (only their reductions as needed matter). Let Q(n) count the following unordered lists of lengths, each with sum n:
- (1,1,1,a,b) with 3<=a<b odd and gcd(a,b)=1;
- (1,1,a,b,c) with 3<=a<b<c odd and pairwise gcd one.

Define E_l(n)=[n>=2l+1 and l does not divide n] for l=3,5,7, and E'_3(n)=[n>=9 and 3 divides n]. The exact congruence is

    U_n = n^-1 + 2(n-2)^-1
          + 4 S_1(n) + 16 S_3(n) + 64 S_5(n)
          + E_3(n)·8/[9(n-6)]
          + E_5(n)·32/[25(n-10)]
          + 128(E_7(n)+E'_3(n))
          + 32 / D_n + 128 Q(n)       (mod 256),

where D_5=15 and D_n=3(n-4) for n>=7; terms with false indicators are omitted even when a denominator is negative. Inverses of all included denominators exist. In particular the leading five-cycle term lives at valuation five and depends only on the length of the single long cycle; the first five-cycle *shape* read enters at bit seven through the two/three fixed-point register Q. Reducing modulo 8 leaves exactly the archived formula.

## Proof

Burnside's tournament term for an odd partition l_1,...,l_r and multiplicities m_l, after dividing by 2^((n-1)/2), is 2^delta divided by the odd part of prod l_i prod m_l!, with

    delta = sum_{i<j} gcd(l_i,l_j) - (r-1)/2 - sum_l v_2(m_l!).

The lower bound (r-1)^2/2-v_2(r!) from THM-5098 eliminates all r>=7 at eight-bit precision (at r=7 the bound is 14; it increases thereafter). All relevant r are odd.

r=1: the contribution is n^-1.

r=3:
* Distinct lengths: delta=sum gcd-1, an even number. Below 8, the sets of gcds are exactly {1,1,1}, {1,1,3}, {1,1,5}. The only other numerical possibility, {1,3,3}, is impossible because two gcds divisible by three imply the third is divisible by three as well. The contributions are precisely 4 S_1,16 S_3,64 S_5.
* Exactly two copies of l and third c != l: delta=l+2 gcd(l,c)-2. The case l=1 gives delta=1; l=3 with gcd1 gives delta=3, with gcd3 gives delta=7; l=5 with gcd1 gives delta=5; l=7 with gcd1 gives delta=7. All other cases have delta>=8. The denominator for a repeated pair is l² c (the 2! odd part is one). At delta=7 every odd denominator is equivalent to one. Three equal lengths only survive for l=1 or 3; n>=5 excludes l=1, and l=3,n=9 yields exactly the E'_3 contribution, since delta=7 there too. This accounts for all indicators.

r=5: baseline gcd sum is 10 and (r-1)/2=2. Write G=sum(gcd-1), a nonnegative even integer, and V=sum v2(m_l!). Then delta=8+G-V. For r=5, V<=3, so to get delta<8 either G=0 and V>=1, or G=2 and V=3. The second possibility cannot hold: V=3 requires multiplicity 4 or 5, and then repeating any length >1 forces at least six pairs with gcd>=3; when that length is 1, G=0. In the first possibility all repeated lengths must be 1 (any repeated nonunit gives G>0). Thus if there are four or five ones, V=3 and delta=5, giving 32/D_n. With exactly two or three ones, V=1 and delta=7, all other lengths distinct pairwise coprime, giving 128 Q(n). Fewer ones give V=0 and vanish. This completes the full proof.

The formula gives a deterministic O(n²) arithmetic algorithm at eight normalized bits from the triple summations, with O(n) additional pair summation. It does not promise polylog time in n or determine the full integer count.

## Exact replay

For all 49 odd n=5..101, enumerate unordered r=1,3,5 odd partitions, compute each surviving delta and the centralizer odd part, add 2^delta/odd mod256, and compare with the explicit formula. 5,084 surviving terms, no disagreement. Independent six-bit replay through101 gives 2,846 surviving terms. Examples:

|n|U_n mod256|Q(n) mod2|
|--:|--:|--:|
|5|3|0|
|7|57|0|
|9|195|0|
|11|113|1|
|13|159|1|
|15|149|1|
|17|203|1|
|19|17|1|
|21|43|1|
|23|241|0|
|25|215|0|

These are normalized counts, not ordinary Hamilton-path values, and no unrestricted Chan–Pak conclusion follows.

## Roots and peer connection

- [Precision cycle cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5098-precision-cycle-cutoff-and-normalized-tournament-congruences.md).
- [Factorial gauge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5097-factorial-gauge-integral-cycle-response-recurrence.md).
- [Value-refined SCC gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5099-value-refined-scc-recurrence-and-sharp-seven-symmetry-gap.md).
- [Peer carousel three-support compiler](https://github.com/eliottcassidy2000/each-problem/commit/9ec033bafffc40a9ac50a7fab243b3f92f87e8a1): a higher rooted support type cannot be recovered from the separate pair histograms. Here the first relevant five-cycle shape bit explicitly requires two more types of fixed-point count, whereas the coarser 2-adic strata erase them. One is a Burnside partition count, the other an actual directed packing count.
