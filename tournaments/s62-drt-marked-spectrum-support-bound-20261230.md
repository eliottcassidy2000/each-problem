# Transfer S62 (203): DRT marked-spectrum robustness and the unbounded two-slot sum

2026-12-30, archive transfer 492. Extends [Euler's Galois-saturated marked ceiling decoder](https://github.com/eliottcassidy2000/each-problem/commit/5da0017b6ff977efd90a942b4415b501689407fd), the [marked Pfaffian guards](https://github.com/eliottcassidy2000/each-problem/commit/0b400a12f8371e03a25ab800157c4712bf4b9b46), and the flat Paley spectral theme of [opus S62](https://github.com/eliottcassidy2000/math/commit/8e16840f1012ef7a6ad405bab2a6de5b0b9342f4). This is a spectral rigidity theorem, not a proof of the archived Hamilton-maximality inference.

Let A be a doubly regular tournament (DRT) of odd order N≥7, with skew adjacency S_A satisfying S_A²=J−NI. Its m=(N−1)/2 positive imaginary eigenpairs all have squared skew frequency N. Let B be another regular tournament of order N whose exact marked deletion Perron roots agree at all but k vertices. Then if
    k(k−1)/2 < 2N + floor(k/2)−2,
B has the same spectrum (and is itself doubly regular). In particular k=5 is always safe for DRT input, even against competitors with repeated spectra. The same applies with a non-strict threshold if equality is excluded by additional arithmetic, but no such improvement is needed here.

Proof. The marked spectral reconstruction theorem gives equal diagonal spectral measures at all marked vertices. The only nonzero pair frequency in A is N. Thus every nonzero conjugate eigenpair of B with squared frequency t²≠N is completely invisible at all marks: its eigenspaces are supported on the omitted set U of size k. Let r be the number of such pairs with multiplicities. Since the real zero mode is simple and tr(S_B²)=−N(N−1), replacing r copies of N by these pairs requires their squared frequencies to sum to rN. If r=1 this forces its frequency N, contrary to its definition, so any different spectrum needs r≥2. The support property implies these are also actual eigenpairs of the k×k principal skew matrix S_U (restrict eigenvectors to U). Its skew rank is 2 floor(k/2), by the odd Pfaffian minors. Moreover their product polynomial divides chi_(S_B), since the exceptional frequency set is the complement of an integer rational frequency N, and is monic integral by factoring out x and (x²+N) powers. It divides chi_(S_U) too; the residual nonzero-pair polynomial is therefore monic integral with positive squared frequencies, so its product is a positive integer. If there are L=floor(k/2)−r remaining pairs, their sum is at least L by AM–GM. (When L=0 no inequality is needed.) Consequently
    k(k−1)/2 = −tr(S_U²)/2 ≥ r N+floor(k/2)−r ≥ 2N+floor(k/2)−2.
This contradicts the assumed strict inequality. Equal DRT spectrum implies S_B²=J−NI since the skew zero mode is the constant vector. QED. For k=0,1 the no-difference conclusion also follows immediately from rank, independently of the displayed criterion.

## No absolute bound on the residual sum before using the competing completion

For a DRT of any order N≥7 with exactly five omitted sites, each marked positive-frequency weight is (1−1/N)/2 and there is only one squared frequency. The marked sum is m−5(1−1/N)/2, its ceiling is m−2. The Galois-saturated bank leaves exactly two pair slots with residual sum a=2N, arbitrarily large along Paley prime orders. Hence an absolute numerical cutoff on a cannot follow from the five-site geometry and repeated multiplicity alone; any such bound must additionally exploit an actual *different competitor*. The theorem above rules that competitor out in this single-frequency sector.

At the first DRT order N=7, six omissions really can fail. An explicit skew connection table for a regular non-DRT B, with one marked v=0, is given by its positive outneighbors:
    0: 1,2,3
    1: 3,5,6
    2: 1,4,6
    3: 2,4,5
    4: 0,1,6
    5: 0,2,4
    6: 0,3,5
(Each row has exactly three arcs.) Direct multiplication gives S_B² e_0=1−7e_0, so its marked spectral measure is exactly the DRT measure: e_0−1/7·1 lies in the squared-frequency-seven eigenspace. Yet S_B² is not J−7I (for example its (1,5) entry is 5 rather than 1). A normalized exhaustive row-budget enumeration of 132 regular seven-site boards with vertex 0's outneighbors fixed to {1,2,3} gave 24 boards with this DRT marked column, exactly 12 of them non-DRT. This is a finite example, not needed for the all-order rigidity proof.

The open five-omitted singleton problem must therefore avoid the single-frequency parent sector as well as the simple-spectrum and full-invisible sectors. No uniform bound on the two-slot squared-frequency sum is asserted in the remaining competing multi-frequency case.

## Five-omitted partially invisible exchange: a Pell-type first arithmetic rung

A second consequence of the physical omitted block: if two distinct-spectrum parents with five omitted sites have at least one completely unobserved nonzero frequency EACH (i.e. its spectral projector is zero at every mark), then necessarily N≥1013.

First, the two residual pair registers cannot share a slot: canceling a common slot would leave at most one exchange and the known tr(S²) forces equality. Hence they each have exactly two residual pairs, disjoint as multisets. Removing the greatest common factor of their integral skew characteristic polynomials gives monic integral residual quartics x⁴+a x²+d, x⁴+a x²+d', with the same a. Any completely unobserved frequency is supported on the five omitted vertices and its full Galois orbit also occurs in that induced skew matrix. If its squared frequency is not rational, it occupies both residual slots and the whole four-dimensional hidden space; the previously proved [full-hidden guard](https://github.com/eliottcassidy2000/each-problem/commit/0b400a12f8371e03a25ab800157c4712bf4b9b46) already excludes this. Thus each parent's completely unobserved squared frequency must be a positive integer.

Any five-site skew matrix has characteristic polynomial x(x⁴+10x²+e), where e is the sum of five odd Pfaffian squares (each Pfaffian magnitude 1 or 3). Since its two squared frequencies sum to 10, e≤25, and e≡5 mod8. Thus e∈{5,13,21}; the only integer squared frequencies are 3,7, precisely in the e=21 case. The two competing residual registers cannot both contain 3, nor both 7. Consequently they must be {3,a−3} and {7,a−7} with a>7.

There is a useful general integral refinement of Euler's octal coefficient tests. For any regular tournament S, row degrees imply that the two signed rows of distinct sites differ at an odd number of other sites: after omitting the two own sites, their row sums differ by ±2. Therefore off-diagonal S² entries are congruent to −N mod4, while diagonal entries equal 1−N. In other words S²≡I−NJ mod4. On the integral sum-zero lattice (S²−I)/4 is an integral endomorphism. Every squared frequency t² has (t²+1)/4 an algebraic integer, so integral frequency sums of two slots obey a≡2 mod4.

By the regular odd Pfaffian cofactor identity the residual product ratio
    7(a−7)/(3(a−3))
is a rational square. The first a>10 satisfying a≡2 mod4 and this square test is a=2530, where the reduced ratio is 841/361=(29/19)². The earlier a=10 simply exchanges the same {3,7} bank. Exact tiny replay:
```python
from math import gcd,isqrt
def square(n): return isqrt(n)**2==n
hits=[]
for a in range(10,2531,4):
    r,s=7*(a-7),3*(a-3)
    g=gcd(r,s)
    if square(r//g) and square(s//g): hits.append((a,r//g,s//g))
assert hits==[(10,1,1),(2530,841,361)]
```
This is a finite first-rung check of a Diophantine necessary condition, not a proof of any realizability at 2530. Finally a is at most the total omitted weighted squared-frequency trace, because each removed slot has missing weight at least one. For five omitted vertices this total is 5(N−1)/2, by the constant diagonal of −S² and conjugate symmetry. Thus 2530≤5(N−1)/2 gives N≥1013.

In particular below order 1013, any hypothetical five-omitted collision must have at least one parent with *no completely invisible frequency at all*, even if some eigenvectors inside visible eigenspaces are invisible. This does not bound a in the wholly or partly visible repeated-mode sector and leaves the unrestricted threshold open.
