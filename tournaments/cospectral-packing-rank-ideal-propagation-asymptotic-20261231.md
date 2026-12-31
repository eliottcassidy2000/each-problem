# S3 transfer: asymptotically full cospectral packing-rank, and an exact new order-twelve theorem

Source [monad-explorer June 15 S3](https://github.com/eliottcassidy2000/math/commit/b01752ac95b37df9c4b049f47dc1e160ef852e0c), [THM-505](https://github.com/eliottcassidy2000/math/blob/b01752ac95b37df9c4b049f47dc1e160ef852e0c/01-canon/theorems/THM-505-the-ocf-non-spectral-defect-H-equals-spectral-skeleton-plus-witt-defect.md), which corrects its earlier trace-basis overcount and conjectures maximal rank of length-multiset carrier differences within adjacency-cospectral fibers. We prove its leading asymptotic exactly and the next (order12) rank without searching order12 tournaments.

Let F_T be the multivariate odd-cycle packing polynomial, variable x_j for each odd j>=3, weight one per pack; the monomial x_λ records the full cycle-length multiset. Its coefficient N_λ(T) is the literal named pack count. Let V_n be the rational span of F_T−F_U over all n-vertex pairs with identical adjacency characteristic polynomials, and r(n)=dim V_n. Set w(x_j)=j. Let P(n) count all monomials of weight≤n, including 1. Since the constant, single triangle and single pentagon are spectral or trivial (tr A^3/3 and tr A^5/5), r(n)≤P(n)−3 for n>=5. This is the archive's exact rank model, not minimal arbitrary observer dimension for a single scalar H.

## 1. A graded multiplication lemma

An ordinal join of tournaments gives an upper block triangular adjacency matrix, so its characteristic polynomial is the product of the factors. Every directed cycle stays in a single factor, so the multivariate packing polynomial is the PRODUCT of the packing polynomials. Thus a cospectral difference at order m can be multiplied by F_B for any k-site board B while preserving cospectrality at order m+k. Adding singletons pads the order without changing the packing polynomial.

For each odd j>=3, use B_j, the transitive j-tournament with just its longest arc reversed (last vertex to first). Every directed cycle must use that arc, hence all cycles intersect. A cycle of length l uses a set of l−2 intermediate vertices in their forced ascending order, giving
```
F_(B_j)=1+Σ_{3≤l≤j, l odd} binom(j−2,l−2)x_l.
```
The triangular identity, with diagonal coefficient1, expresses x_j as a rational (indeed integral) linear combination of F_B from boards of order at most j. The constant can be obtained from singletons. Consequently any monomial x_λ is a linear combination of products of these packing polynomials realizable by ordinal joins of size ≤weight λ. It follows that if x_μ∈V_m then x_μ x_λ∈V_(m+weight λ), with further padding allowed.

This is the ideal-propagation principle. No spectral reconstruction assertion for individual boards is needed.

## 2. Six literal founders give the entire low-order ideal

Orient lexicographically listed pairs i<j by the corresponding bit of an unsigned integer mask (1 means i→j). Here are explicit exact adjacency-cospectral pairs; all mask numbers are decimal. Coordinates in the delta column are ordered as listed.
```
n    mask U           mask T           coordinates                  delta T−U
6    76               83               33                           1
7    586827           1952737          33,7                         2,2
8    187498613        152060910        33,35,7                      8,8,16
9    44864089652      2959413024       33,333,35,7,9                8,1,17,22,13
10   4923966980791    6180983547823    33,333,35,37,55,7,9          12,7,68,25,16,48,132
11   10167238706170754 14521231160737520 33,333,335,35,37,55,7,9,11 6,21,27,49,163,23,45,212,169
```
Equal characteristic polynomials checked independently by directed-cycle/support packing expansion; their common det(I−zA) coefficients from degree0 upwards:
```
6:  1,0,0,-4,-3,-2,0
7:  1,0,0,-12,-21,-27,-17,-4
8:  1,0,0,-12,-19,-28,-18,-4,0
9:  1,0,0,-19,-42,-79,-87,-64,-26,-4
10: 1,0,0,-26,-60,-138,-166,-158,-82,-21,0
11: 1,0,0,-46,-138,-413,-705,-1021,-974,-688,-288,-48
```
Masks were obtained by exact trace-key collision search. An independent literal directed-cycle DFS enumerates cycles with least vertex as fixed start, counts by support, and recursively combines disjoint supports in increasing length and same-length support order. This reproduced every delta and determinant coefficient above. A separate reviewer also verified the order6 founder and a different pure order7 x7 founder (masks 888003,1105050).

At every order listed, all earlier monomials are in V by singleton padding or multiplication. At order6 we obtain x3². At order7 subtract that coordinate and isolate x7. At order8 isolate x3 x5. At order9 x3³ is already a product of x3² by x3; subtract the known coordinates and isolate x9. At order10 x3 x7 already follows from x7; isolate x5². At order11 x3² x5 is already a multiple of x3²; isolate x11. Every subtraction here is a rational linear combination of actual cospectral differences, not an assumption that a single pair realizes every pure monomial.

Thus in V_n we have **every** monomial of weight≤n divisible by a generator of
```
J=(x3², x3*x5, x5², x7, x9, x11).
```
Conversely we do not assert that J exhausts V_n.

## 3. The rank sandwich and its exact leading asymptotic

The complement of J consists precisely of monomials with no x7,x9,x11 and at most one total factor from {x3,x5}. Its cumulative count Q(n) has generating function
```
Σ P(n)t^n = 1/(1−t) ∏_{j odd>=3} (1−t^j)^−1,
Σ Q(n)t^n = (1+t³+t⁵)/(1−t) ∏_{j odd>=13} (1−t^j)^−1.
```
Therefore the new rigorous all-order sandwich is
```
P(n)−Q(n) ≤ r(n) ≤ P(n)−3,  n>=5.
```
In particular Q(n)=3 for 5<=n<=12, so the archive's partition-rank prediction is now proved for every order through12 (r(12)=12), including its next open rung. The extra order12 partitions {3,9},{5,7},{3,3,3,3} are all in the propagated ideal. At n13 the only missing nontrivial coordinate in this lower certificate is {13}, so r(13) is either 14 or15; at14 the same gap of one persists in the lower certificate. It may close by a new founder, not by numerical extrapolation.

The previously cumulative partition count P(n) has a particularly simple interpretation: fill with ones to a partition of n into odd parts, then Euler's odd-parts/distinct-parts bijection gives P(n)=number of partitions of n into distinct parts. By the classical distinct-part partition asymptotic,
```
P(n) ~ exp(π sqrt(n/3))/(4·3^(1/4) n^(3/4)).
```
(Equivalently use ∏_{j>=1}(1+t^j) and its standard partition asymptotic.) Already the single generator x3² proves r(n)≥P(n−6), and P(n−6)/P(n)→1. Hence rigorously
```
r(n) ~ P(n) ~ exp(π sqrt(n/3))/(4·3^(1/4) n^(3/4)).
```
The six-generator sandwich is much stronger at finite sizes. The missing-count generating factor relative to P is the explicit polynomial (1+t³+t⁵)(1−t³)(1−t⁵)(1−t⁷)(1−t⁹)(1−t¹¹); this also gives a finite-difference formula for the remaining upper/lower gap. No equality r(n)=P(n)−3 is claimed beyond the proven finite cases, and no minimal nonlinear information dimension claim follows.

The distinction from [the support-graded conditional linear tariff](https://github.com/eliottcassidy2000/proven-conjectures/commit/e02de2b5d7eced2a1005ba7dc9967a1da904886c) is deliberate: that result supplies signed even-containing aggregates and merges length partitions by support and grade. Here the FULL multivariate packing vector varies over adjacency-cospectral boards; its genuinely unmerged rank is asymptotically the entire distinct-part partition count.
