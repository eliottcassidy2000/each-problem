# Math archive transfer 434–436: Kaprekar staircase versus base geometry

Pinned source rows in the [session manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv):
- 434, [KPS S116j6: 6174 and the exponent staircase](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902).
- 435, [KPS S116j7: triangular-charge dimension ladder](https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5).
- 436, [KPS S116j8: object, structure, and depth](https://github.com/eliottcassidy2000/math/commit/a4ad4118853a69066842edfe9fc0dcd8665b281e).

The archive observes 6174=2·3²·7³ and proposes the formal ladder 2·3^j·7^(j(j+1)/2). That ladder increases a parameter in the factorization, not the number base of the digit map. The following calculation separates the fixed word, its base, and its prime valuations.

## Four-place fixed word, with leading zeros allowed

The classification of bases is classical (Hasse–Prichett; see [the 2021 account](https://math.colgate.edu/~integers/v97/v97.pdf)). Here is a short independent check of the fixed-word possibilities.

For sorted digits a≥b≥c≥d in base B, put x=a−d,y=b−c. For y>0 the next digits are (x,y−1,B−1−y,B−x). For y=0 and x>0 they are (x−1,B−1,B−1,B−x). In the latter case a fixed point requires three top equal digits, hence x=1 and B=2; the result is 0111.

For y>0 a fixed word requires that its sorted outer and inner differences are exactly x and y. Call the four displayed digits A,C,D,E in their original order. There are three pairings of outer/inner roles.
- Pair (A,E),(C,D): the unordered differences are |2x−B|,|2y−B|. Solving with x≥y>0 gives either x=y=B/3, which is not the sorted outer span (it is B/3+1), or x=3B/5,y=B/5. The latter is realized at every B=5k by (3k,k−1,4k−1,2k).
- Pair (A,C),(D,E): the larger difference is x−y+1, so y=1 and |x−2|=1. Direct sorting gives (x,B)=(1,2),(3,4),(3,5).
- Pair (A,D),(C,E): with z=x+y−B, the two differences are |z+1| and |z−1|. If z=0 then x=y=1 and B=2. Otherwise x+y=2|z|; z>0 forces x+y=2B (impossible), while z<0 leads to B=3k and (x,y)=(k+1,k−1). The actual outer span is at least 2k−(k−2)=k+2, so this case fails.

Besides 0000 this gives 0111 and 1001 at B=2, 3021 at B=4, and the family above at B=5k. The second base-two word is the unique nonzero fixed point of exact digit length four in that base.

## Exact valuation ownership of the actual base family

As an ordinary integer the base-5k fixed word is

    N(k)=k(5k−1)(75k²+20k+3).

This follows by substituting the four digits into their place values. For every prime p>5, the three factors have disjoint zero sets modulo p: the quadratic takes values 3 and 10 at the two linear roots 0,1/5, respectively. Its discriminant is −500=−5·10². Therefore for every a≥1 there are exactly

    3 + (−5/p)

residue classes k mod p^a with p^a | N(k), where the symbol is the Legendre symbol. Both linear roots lift uniquely, and each quadratic root is simple and lifts uniquely. For p=7 the four initial classes are 0,1,2,3. Decimal k=2 sits on the quadratic branch and Q(2)=343 exactly, giving 2·9·343. Thus the observed exponent staircase is one base's exact valuation, not an invariant of the digit recursion.

This provides a literal bridge from the three archive entries without identifying arbitrary numerology with an implication. The valuation calculation is for a fixed, explicit integer polynomial family, not a factor search on a general input.
