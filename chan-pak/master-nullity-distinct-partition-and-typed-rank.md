# S29 null-space sequence: partitions, typed rank and first hidden split

**Status:** exact formal coefficient-space theorem from the established defect decomposition in [S29](https://github.com/eliottcassidy2000/math/commit/3e2ad694449a516c0e1eb47528d4f58414b4ed64). Distinguish formal independent cycle-type variables from actually realizable tournament profiles. It answers the archived null-space sequence question, not Chan–Pak.

Use a directed odd-cycle type lambda=(l_1,...,l_c) with l_i odd and >=3 and total L<=n, including the empty type. The archived master correction depends only on defect S=sum(l_i−1)=2h, so for odd n its u-factor is
 g_h(u)=(u−2)^h P_{n−2h}(u,0).
At u=2, P_k(2,0)=A_k(1)=k! is nonzero. Thus the polynomials g_h, one per h=0,...,floor((n−1)/2), have exactly distinct vanishing orders at u=2 and are independent. A nonempty h can always be represented by the singleton cycle of length 2h+1. Consequently the rank is (n+1)/2 for odd n.

## 1. The unexplained sequence is a partition identity

A type with total L<=n is exactly a partition of n into odd parts, by filling the remaining n−L vertices with 1's. The empty type corresponds to all singleton parts. Euler's elementary identity
 prod_{j>=1}(1−q^(2j−1))^(-1)=prod_{j>=1}(1+q^j)
identifies these with partitions into distinct parts (by repeated pairing of equal odd parts). If Q(n) denotes the distinct-part partition number, the formal untyped nullity at odd n is precisely
 Q(n)−(n+1)/2.
This gives the archived sequence 0,0,1,3,6,11,19,29,44,65 for n=3,...,21, with a direct bijection rather than an OEIS lookup or numerical interpolation.

At a given defect h≥1, write l_i=2j_i+1, j_i>=1. Then sum j_i=h, and the number of cycles is c<=n−2h as well as c<=h. Thus the size of the h-fiber is the number of partitions of h into at most min(h,n−2h) positive parts. The kernel on that fiber consists exactly of coefficient vectors summing to zero. An explicit integral primitive kernel basis is the difference of each nonreference type and the one-cycle type. The same argument works after arbitrary field change if the g_h retain their distinct vanishing pivots; over characteristic zero this is immediate. In bad characteristics factorial pivots may vanish, so we make no unqualified field-independence claim.

## 2. Retain the number of cycles: exact new rank

Keep the mark x^c, so that the complete typed component of type lambda has factor x^c g_h(u) (nonzero scalar weights can be absorbed into formal coefficients). Distinct pairs (c,h) now have independent factors by the coefficient of x^c and the order of vanishing at u=2. The feasible pairs are h>=c>=1, 2h+c<=n, plus (0,0). Hence the rank is exactly
 R(n)=1+sum_{c=1}^{floor(n/3)} (floor((n−c)/2)−c+1)
     =1+#{(a,c): a>=0,c>=1,2a+3c<=n},
where a=h−c. The corresponding ordinary generating function over n>=0 is
 sum R(n) q^n = 1/(1−q)+q³/[(1−q)(1−q²)(1−q³)].
In particular R(n)=n²/12+O(n), whereas the number of types is Q(n). The exact typed nullity at odd n is Q(n)−R(n).

Within the (h,c) fiber the number of types is the number of partitions of h into exactly c positive parts. It equals the number of partitions of h−c into at most c parts after subtracting one from every part. The first distinct types with both marks equal are j=(1,3) and (2,2), i.e. directed cycles of lengths (3,7) and (5,5), both with h=4,c=2,total L=10. Thus full cycle-count typing removes every formal kernel through odd order 9; at order 11 it leaves precisely this one split (Q(11)=12, R(11)=11). This does not claim there are two tournaments realizing those isolated type differences.

Higher labels such as the full multiset of cycle lengths eliminate this formal type ambiguity, while physical placement and actual Hamilton counts remain distinct tasks. This is the precise boundary between retaining a scalar defect, retaining the number of cycles and retaining the typed multiset.
