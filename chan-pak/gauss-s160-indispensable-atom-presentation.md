# S160: exact indispensable factorization calculus for the two prime lanes

Source [S160](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S160.md), whose five notes establish ordered priority scanning on decorated paths, a finite actual metagraph hub, adaptive count/triangle codes, encoded integer instructions, and the conditional atomic spectrum. We extend its factorization-length/elasticity note, not the unresolved existence of the two prime lanes. S160 credits THM-4094 for prime-lane equivalence and known 49,63,343 examples. All results below about M are exact arithmetic; claims about actual tournaments use the finite prime-support condition stated explicitly.

Let M be the abstract monoid of positive odd integers with 7 and 21 omitted. Fix a finite set P of r primes other than 2,3,7. Let M_P be the submonoid supported on {3,7}∪P. Its atoms, as in S160, are
D=3, P_i=p_i, A=49=7², B=343=7³, U_0=63=7*3², U_i=7p_i.
Write c_0=D², c_i=P_i, so U_i=7 c_i for i=0,...,r. Here c_i is an atom word, not necessarily one atom. In particular U_0 is special because it retains two factors of 3.

## The unique minimal unordered presentation

The following relations, in exponent/factorization words, generate every equality in M_P:
1. U_i U_j ↔ A c_i c_j (0<=i<=j<=r).
2. U_i B ↔ A² c_i (0<=i<=r).
3. B² ↔ A³.
4. A U_i ↔ B c_i (0<=i<=r).
5. U_i c_j ↔ U_j c_i (0<=i<j<=r).

Each is an equality of cardinality-independent strong-component count products. Crucially there are exactly (r+2)² indispensable relations, not just an upper bound on a presentation.

**Completeness by normalization.** Given any atom word of total 7-adic exponent a, relations 1–3 reduce the number of odd-7-exponent carriers U_i or B by two until it is zero or one. If a even the resulting factorization uses only A and the ordinary primes, and is unique. If a odd>=3, a sole U_i must be accompanied by at least one A; relation 4 converts it to B, with all other factors ordinary primes or A. Again unique. If a=1 the word contains one U_i and no A,B. Choose U_0 whenever the total 3-exponent is >=2; otherwise choose the smallest p_i dividing the ordinary part. Relation 5 changes the carrier to this canonical choice, since the desired c_j is present among the ordinary factors when j is not already the current carrier. This covers every allowed a=1 member: 7 and 21 alone would have no available carrier and are omitted. Thus all equal words have a common normal form by the displayed finite relation bank.

**Indispensability.** At the degree of each displayed relation there are exactly two atom factorizations, and they have disjoint supports. To see this, solve the 7-adic budget with the available ordinary-prime supply. For types 1,2,3,4,5 the 7-adic exponent is respectively 2,4,6,3,1. For type1, two carriers must consume just both supplied c's (or one A and the c's remain ordinary); for type2, only one B and one U or two A's; for type3, only 2B or 3A (no ordinary supply); for type4, one A with one U or one B; for type5, exactly one carrier with one of the two supplied c's. c_0 requires two D, so it cannot be partially replaced by a competing carrier; there is no other prime supply. The two factorizations share no atom. Any rewriting path at such a degree must therefore include the entire displayed equality as a generating relation, since a strictly smaller relation used in context would leave a common atom. All five relation classes are disjoint in degrees except for the intentional symmetry i↔j in type1. The count is
[
 \binom{r+2}{2}+(r+1)+1+(r+1)+\binom{r+1}{2}=(r+2)^2.
]
This proves uniqueness of the minimal presentation up to orienting/ordering the relations. The infinite-prime monoid M is the directed union of these finite support charts; each individual relation remains indispensable.

## Sharp length and transition invariants
The standard factorization distance between two words is max of the number of atoms removed and added after canceling their gcd; the catenary degree asks for the least uniform step bound connecting any two equal words. The presentation above has steps at most 5, because even the largest right-hand side is A D^4. For degree 3969=63²=49*3^4, there are exactly two disjoint factorizations of lengths2 and5, hence distance5 is compulsory. Thus catenary degree is exactly 5 for every r>=0.

The delta set is the union over all degrees of gaps between consecutive attainable factorization lengths. Every displayed relation changes length by at most3, and a path between any two factorization lengths must cross each intermediate gap. So no gap exceeds3. The values are actually:
- gap1 at B²=A³, lengths2,3;
- gap2 at BU_0=A² D² (length2,4);
- gap3 at U_0²=A D^4 (length2,5).
All three examples use no p_i and have exactly those two factorizations. Thus delta set = {1,2,3} even at r=0. S160's elasticity 5/2 is consistent but does not by itself give either result.

For arbitrary n with v7=a,v3=b,v_(p_i)=d_i, direct exact length formula: choose nonnegative x,y,z,w_i with 2x+3y+z+Σw_i=a, 2z<=b,w_i<=d_i. The length equals b+Σd_i+x+y−z (A,B,U0 multiplicities x,y,z, U_i multiplicities w_i). The full length enumerator is the corresponding finite sum over these choices, with no quotient by ordering. This makes the exception mechanism intrinsic to the single prime 7 and the 3-exponent threshold 2.

## Actual-tournament interpretation, precise scope
If all p_i and 7p_i for the chosen finite P have actual witnesses, then every atom above is actual because 3,49,63,343 are already established, and the product construction realizes every element of M_P. No other actual count supported on those primes can occur by the 7/21 exclusions and Rédei. Therefore the factorization results apply **unconditionally to the actual spectrum restricted to such a certified support**, including P empty. S150's finite witnesses yield many such supports. Every atom factorization produces an actual ordinal sum of strong witnesses, and each relation gives a replacement of finitely many whole strong components with the same total H. Nontrivial components may change size and number. These are equal-count graph replacements, not native single metagraph edges, nor do differing factorizations mean a single graph has different SCC decompositions. On the full actual spectrum we get unconditional catenary degree at least5 and delta containing 1,2,3 from the 3/7 support; the upper bounds for *all* primes require the still-open two-lane theorem. No new proof of Chan–Pak is claimed.

## Exact controls and connections
Enumerated 4,223 nonempty fibers of a,b<=12,d1,d2<=4 for a two-prime support: 105,104 factorizations, maximum fiber219. All fibers connected under the exact 16 indispensable relations. Every presentation degree had exactly the two stated words; delta 1,2,3 occurred. The proofs above are all-order.
Three archive roots: S160 hypothetical atoms, S159 partition budget, S158 two-slot multiplicative state. The old p,p³,p²qr dividend-board tradition and F=U+S distinguish atom budgets from repeated-prime carries; here a single exceptional prime supplies carrier types and one compulsory two-to-five move. Shannon's SCC row-divisor peel and Fermat S6062 immutable-core walk explain why these legal *whole-component* arithmetic rewrites must not be confused with actual local arc moves.
