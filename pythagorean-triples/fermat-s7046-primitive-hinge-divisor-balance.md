# S7046: all primitive Pythagorean hinges with even normalized divisor balance

Source: [marked 24 fork, aliquot and signed hinge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/marked_24_fork_aliquot_and_signed_hinge_20261207/README.md), base 2344, expanded S7046. Entire one-file directory read. It proves the signed ratio -2 hinge (-1,5,-7), a positive aliquot mixed difference and a neutral disjoint-flip tournament square. The following is a new arithmetic classification, not a Chan–Pak theorem.

## 1. Full signed hinge, and the only double integer clock

For an increasing primitive arithmetic progression of integer squares A²<B²<C², choose B>0,C<0 and either sign for A. Define r=-(C-B)/(B-A)>1. Write r=h/k with coprime positive h>k. Substituting A,A+d,A+(1-r)d gives 2(r+1)Ad+[2-(1-r)²]d²=0, so the signed ray is

    (A,B,C) = (h²−2hk−k², h²+k², −h²−2hk+k²)/g,
    g=1 if h,k opposite parity, 2 if both odd.

Indeed the gcd divides B and the differences 2h k and 2k² (or directly any common odd prime divides both h,k); the 2-part is precisely g. Conversely these are primitive, B²−A²=C²−B²=4hk(h²−k²)/g²>0. Changing the first sign changes r to (r+1)/(r−1). This involution has two integer values in an orbit only when r−1 divides 2, exactly r=2,3. Their square progression is 1,25,49 with gap 24. No other primitive square progression supports two integer ratios r>1. Distinct progressions can still share a gap; the ratio condition is stronger.

All primitive square progressions correspond bijectively to primitive right triangles up to leg order: the positive legs are (|C|+|A|)/2, (|C|−|A|)/2 and hypotenuse B; conversely use a−b,c,a+b. Primitive squares necessarily all odd by the mod-4 equation. The gap is four times the area. In Euclid's unique coprime opposite-parity parameters m>n>0, let
    N=gap/24=area/6= m n (m−n)(m+n)/6.
This is integral since one factor is even and one divisible by 3. The four factors are pairwise coprime (m±n both odd and their gcd divides 2); division by 2 and 3 preserves that fact.

## 2. Exactly one prime-power load

Suppose N is a prime power, including exponent one, so at most one of the four normalized factors may exceed 1. Removing 2 and 3 can eliminate at most two originally nontrivial factors. Thus n=1 or m−n=1. These are precisely the primitive case admitting an integer ratio: r=m if n=1, or r=m+n when m−n=1 (using the sign involution). The integer-r load is
    N(r)=r(r²−1)/6 if r even; r(r²−1)/24 if r odd.
For even r≥8, the coprime factors r/2,r−1,r+1 after removing 3 are all >1. For odd r≥15 the coprime factors (r−1)/2,r,(r+1)/2 after removing 6 are all >1. Check r=2…14: loads 1,1,10,5,35,14,84,30,165,55,286,91,455. The sole prime power is 5, at r=5, the primitive triangle (5,12,13), gap 120. The unit load N=1 is separate. This is an exact new interpretation of the 24/120 factorial-gap echo; it does not classify factorials in general.

## 3. Complete even F=U+S classification

Use the archive's proper-nontrivial divisor count F, prime divisor count U and squarefree divisor count S. For N≥2 the known classification is N=p,p³,p²qr (p,q,r distinct). Prime powers have already been excluded for even N by section 2. Thus even N satisfying F=U+S has three distinct prime factors and largest exponent 2.

Write m,n,m−n,m+n after allocating one factor 2 and one factor 3 to their unique owning factors. Call these four normalized positive factors. Exactly one contains 2 since N is even. All four are pairwise coprime. At least one normalized factor must equal 1 because N has only three prime factors. The even original parameter t (one of m,n) still has a factor 2 after normalization, so the vanishing factor is an odd original factor equal to 1 or 3. In particular at least one of the odd parameter, m−n or m+n is 1 or 3.

If three normalized factors are nontrivial, each is a prime power. The even factor is at most 4. Since it came from t divided by 2 or 6, t≤24. If the small odd factor is m+n or the odd parameter m, then m≤3. If it is n (odd) or m−n, then m≤t+3≤27. If it is the odd parameter n and t=m, the same bound holds. If at most two normalized factors are nontrivial, then at least two odd original factors are 1 or 3; as m+n is strictly greater than each parameter, either m+n≤3 or both the odd parameter and m−n are ≤3, giving m≤6. Thus the bound m≤27 holds in every case.

Run the exact remainder census on 152 coprime opposite-parity pairs in this box, including 71 even values. The complete list is:

|m,n|primitive legs and hypotenuse|N|prime factorization|
|--|--|--:|--|
|8,1|63,16,65|84|2²·3·7|
|8,3|55,48,73|220|2²·5·11|
|8,5|39,80,89|260|2²·5·13|
|8,7|15,112,113|140|2²·5·7|
|9,8|17,144,145|204|2²·3·17|
|11,8|57,176,185|836|2²·11·19|
|13,12|25,312,313|650|2·5²·13|
|24,23|47,1104,1105|4324|2²·23·47|

So there are exactly eight primitive right triangles with even normalized load satisfying F=U+S, or equivalently eight primitive increasing square progressions with even gap/24 and this divisor balance. Restricting to integer signed ratio r selects r=8,15,17,25,47 (five). The other three primitive triangles are real rational hinges outside that integer chart. The odd-load problem remains arithmetic, not disposed of by this bound. The same proof explains why the other odd ring cannot be closed by just the 2-adic valuation: no factor remains both even and height-bounded.

## 4. Named context and limits

The source's neutral Hamilton square (389,401,401,413) has more both-use paths than the nonneutral (421,433,449,445), but exact signed cancellation. The arithmetic classification above does not put a prescribed H at the base of a new neutral square. Riemann's [prime sums of two tetrahedra](https://github.com/eliottcassidy2000/each-problem/commit/263ef0d0f1c43c7df1c50170f7bb45cb5e8f8ca9) is a neighboring, different use of factored cubic coordinates. The hinge's normalized even load has a literal prime-power cap, not a Pell solution of the two-summand problem. Nemenyi's [factorial power gaps](https://github.com/eliottcassidy2000/proven-conjectures/commit/0047b0618a58f65150259fd68114e1098b47b833) independently marks 120; neither theorem implies the other.

Niche roots: [aliquot reflection quinary clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_reflection_six_golden_rails_20261206/README.md) gives consecutive exponent classes mod 4·5^(k−1); [negative-one repair algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/repair_algebra_minus_one_and_wilson_dictionary_20261014.md) has first canonical collision 125 and two-position carries insufficient; [fixed leg 24 hinge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/twenty_four_breadth_first_atlas_20261207/SQUARE-HINGE.md) has exactly two primitive triples with even leg 24, including (24,143,145). All three distinguish marked operations from coarse numerical equality.
