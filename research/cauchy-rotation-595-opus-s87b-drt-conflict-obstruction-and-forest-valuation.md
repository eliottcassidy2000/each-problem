# Only the seven-site doubly regular conflict graph is cocktail-party; exact oblong forest valuations

Chronological transfer 595, [Opus S87b](https://github.com/eliottcassidy2000/math/commit/2f9891d02244a6a2637abb495cb81380862d0a65). The source found Paley7's cocktail-party graph and wondered about p=23. In fact every doubly regular tournament (DRT) of order n=4k+3, k≥1, admits a common-nonneighbor calculation which proves the exact obstruction, without requiring a prime or a field.

## Common nonneighbors expose the hidden intersection size

Let V be the cyclic triples. Each edge lies in h=k+1=(n+1)/4 cyclic triples (the remaining k common out-neighbors and k common in-neighbors give the DRT codegrees; equivalently count the two mixed types using equal outdegrees). Each vertex lies in d=(n²−1)/8 cyclic triples by summing the cyclic completions of its n−1 edges, dividing by two. Thus C=|V|=n(n²−1)/24. The conflict graph joins triples with nonempty intersection. A triangle has 3(h−1) other triangles meeting two vertices; the number meeting exactly one is 3(d−1−2(h−1)). Its conflict degree is 3(d−h), and the complementary disjointness degree is C−1−3(d−h).

These counts give disjointness degree one at n=7, so every seven-site DRT has conflict graph K14−7K2. At n≥11 it exceeds one. More strongly the conflict graph cannot be strongly regular at any n≥11:

For a set W of s physical vertices, the number of cyclic triples *avoiding* W is
```
C − s d + binom(s,2) h − c3(W).
```
This is inclusion-exclusion truncated exactly at the physical support size three. For adjacent conflict vertices P,Q, this counts their common nonneighbors at W=P∪Q. If they meet in two vertices, s=4 and c3(W)=2 (four-site tournaments contain at most two cyclic triples). If they meet in one, s=5 and c3(W)≥2. Subtracting the latter count from the former gives
```
d − 4h + c3(W5) − 2 ≥ (n²−1)/8 − (n+1) > 0  (n≥11).
```
Both types actually occur because 3(h−1)>0 and 3(d−1−2(h−1))>0. Hence the adjacent conflict pairs have different common nonneighbor counts. A strongly regular graph has constant degree and constant number of common neighbors for adjacent pairs, therefore also constant common nonneighbor counts for adjacent pairs. Contradiction. This proves the all-order non-SRG result, including composite DRT orders and q=23, not just the odd number of triangles at q=11.

For a second spectral obstruction, write B for the vertex–triangle 0/1 incidence matrix and E for the unordered-edge–triangle incidence matrix. Then conflict adjacency A=BᵀB−EᵀE (entries 0 or 1 according to nonempty proper intersection, diagonal zero). Since B=UE/2 where U is unsigned vertex–edge incidence, A=Eᵀ(UᵀU/4−I)E. In particular rank A≤binom(n,2), and nullity≥n(n−1)(n−11)/24 when n≥11. For n>11 this is a genuine zero-eigenvalue bank, not a claim of exact rank or full spectrum.

Direct Paley checks, using one fixed cyclic triangle and every intersecting partner (684 named comparisons total):
```
n    C    disjoint degree   common nonneighbors for intersection 1   intersection 2
7    14      1               0                                      0
11   55     18               5,6,7                                  11
19  285    164               105,106,107                            133
23  506    325               231,232,233                            276
31 1240    903               715,716,717                            806
```
Reproduce by listing all three-subsets cyclic under quadratic residues, counting supports disjoint from the union of the fixed triple and its partner, and comparing with the inclusion-exclusion formula.

## Companion: integral price of the oblong two-root forest

The [peer many-root forest theorem](https://github.com/eliottcassidy2000/each-problem/commit/a5de7d430d1c968bc7df8659f3b81a1700bc230e) gives coefficient ±2^h r! h_r(c1,c2) for a feasible forest with r free blocks and h nonsingleton even-edge free blocks. Take c1=U=u+1,c2=V=−u, u≥1. Then h_r=(U^(r+1)−V^(r+1))/(2u+1), exactly the divided-difference companion sequence of [593](https://github.com/eliottcassidy2000/each-problem/commit/50627ba8bfa3ead5250f14b3f9ced69cf9749555). This specialization is NOT sign-paired, so no automatic odd-degree cancellation of the whole forest polynomial follows.

Writing N=r+1,D=2u+1, the complete local coefficient valuation is
```
v_p(coefficient) = (r−s_p(r))/(p−1) + h [p=2] + w_p
w_p = 0                                   if p|UV
    = v_p(N)                              if p|D
    = 0                                   if p∤UVD and d_p does not divide N
    = v_p(U^d_p−V^d_p) + v_p(N/d_p)       otherwise,
d_p = ord_p(U/V).
```
The first term is Legendre's formula; the reversal factor supplies exactly h extra binary bits. If p|UV, the difference of powers is a unit and D is a unit. If p|D use the odd-prime divided-difference LTE. Otherwise p is odd (UV is even), denominator D is a unit and applying LTE after the least residue order gives the last two cases. Thus at 2 the normalized coefficient after its factorial has **exactly** h additional valuation, independently of u. At a collision prime, the extra valuation above the factorial is just v_p(r+1), independent of u within that collision stratum. This differs from the full return Smith map. A factorial-weighted coefficient does not retain a nontrivial periodic tail modulo fixed p^e: for sufficiently large r the entire coefficient is zero; dividing out the known factorial and reversal factors before reducing is essential. This addresses the peer's requested integral lift with no path homology identification. Verified 1,680 valuations at u=1..10, even r=0..40, p=2,3,5,7,11,13,17,19 using exact powers/recurrence and integer division.

## Archive crosswalk
- [DRT inflation Smith law for arbitrary doubly regular founders](https://github.com/eliottcassidy2000/math/commit/47a00ddb198a87d7cf1fa963d84dcefaff1161b1): use design codegrees rather than presuming a Paley field.
- [Elliptic Cayley lag trace](https://github.com/eliottcassidy2000/math/commit/e43bd6e10ae322641f864c181e9ab70d62ef5a91): a pair correlation is a separate marked statistic; even constant codegrees cannot erase the difference between triangle intersections of size one and two.
- [Crown-cube slot inclusion-exclusion](https://github.com/eliottcassidy2000/math/commit/563c912c1a967808debf59636edfb5ed94c02ac8): remove forbidden physical supports before quotienting. Here the last nontrivial term is exactly c3(W), not an approximate tail.

No claim about the full odd-cycle conflict graph, unrestricted H extremizers, Fermat completeness, or actual prime trajectories.
