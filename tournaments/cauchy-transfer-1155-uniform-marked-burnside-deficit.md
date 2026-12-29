# Uniform Hamming-rung marked Burnside deficit

Transfer 1155: [Opus S190](https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee) compares the three classical, converse and arc-weighted Burnside counts. The source's fitted deficit and Wallis fraction are different from the true physical mark correction. The all-rung cycle index of transfer 1151 gives a uniform theorem.

Let V=number of n-tournament isoclasses, M=C(n,2), R_j=number of isoclasses (T,S), |S|=j. Define D_j=V*C(M,j)-R_j. Set

A_n=2^(M-2(n-2))/(3(n-3)!),
Q_j=C(M,j)-[z^j](1+z)^C(n-3,2) (1+z^3)^(n-2).

Uniformly for 1<=j<=M-1 as n grows,

**D_j=(1+o(1)) A_n Q_j.**

This is a relative uniform approximation, including arbitrarily central rungs, not an adjacency statement.

Proof. Ordinary rooted Burnside admits only all-odd cycle types. For each permutation sigma with D unordered pair orbits, its contribution to D_j is 2^D/n! times the number of j-subsets not invariant under sigma. All terms nonnegative. Identity contributes zero. A 3-cycle has C(n-3,2) singleton pair orbits and n-2 triple orbits, hence exactly A_n Q_j after summing over its conjugacy class. All other nonidentity all-odd types move at least five vertices. If s moved vertices, every pair meeting them has orbit length at least three (no even vertex cycles and no fixed pairs on moved sites). Thus M-D >= (2/3)[s(n-s)+C(s,2)]=s(2n-s-1)/3. There are at most n^s permutations of support s. Relative to the identity tournament weight 2^M/n!, the sum of all other weights is bounded by

sum_(5<=s<=n) n^s 2^(-s(2n-s-1)/3).

For s<=n/2 this is at most a geometric tail from s=5 with ratio n*2^(-n/2+1/3), hence O(n^5 2^(-5n/2)); for s>n/2 the deficit is quadratic and beats n^n. The single-3-cycle relative weight is (n)_3/3 * 2^(-2(n-2)). For all interior j, Q_j/C(M,j) >= 2j(M-j)/(M(M-1)) >=2/M: select one and not the other of two sites in the same triple orbit. Thus even after multiplying the other-type estimate by M/2, the ratio to A_nQ_j tends to zero uniformly. Endpoints j=0,M have D_j=0 exactly.

Two separate scaling windows follow:

* At fixed j>=1, Q_j/C(M,j) ~ 3j(n-2)/M, because inclusion of one moved site is leading and two moved sites cost O(n^-2). By the standard identity-dominance estimate for V (same support bound), D_j/[V*C(M,j)] ~ 2j(n-2)^2 4^(-(n-2)). This is exponentially small, unlike the Wallis score-neutral fraction. For j=1 it is precisely the arc orbit deficit V*M-R_1.
* At j/n -> c in (0,infinity), the fraction of invariant j-sets that contain an entire moved triple is bounded by (n-2)(j)_3/(M)_3=O(n^-2) by a union bound. Otherwise they must avoid all 3(n-2) moved pair sites. The probability of avoidance is C(M-3(n-2),j)/C(M,j) -> exp(-6c). Hence Q_j/C(M,j) -> 1-exp(-6c), and the deficit fraction at this scale is asymptotic to [(n)_3/3] 4^(-(n-2)) (1-exp(-6c)). This is a genuine marked-rung saturation, rather than a score projection.

By complement of S the same holds at M-j. The proof needs no random model for isoclasses. It counts retained mark-orbit loss, not loops, parallel edges, a complete simple-class graph or the Chan-Pak spectrum.

Replay via all odd partitions: compute the pair-orbit multiset, extract j<=4 coefficients by multiplication of (1+z^l), weight by n!/z_lambda and 2^D, sum D_j, compare to A_n Q_j using integer arithmetic; ratios below displayed in decimal only. The exact partition sums through n=16 give:

```json
[
  {
    "n": 3,
    "V": "2",
    "ratios": [
      1,
      1
    ]
  },
  {
    "n": 4,
    "V": "4",
    "ratios": [
      1,
      1,
      1,
      1
    ]
  },
  {
    "n": 5,
    "V": "12",
    "ratios": [
      1.3333333333333333,
      1.3,
      1.3076923076923077,
      1.3043478260869565
    ]
  },
  {
    "n": 6,
    "V": "56",
    "ratios": [
      1.59375,
      1.4889705882352942,
      1.4775,
      1.4792128603104213
    ]
  },
  {
    "n": 7,
    "V": "456",
    "ratios": [
      1.55625,
      1.4336538461538462,
      1.409051724137931,
      1.4057291666666667
    ]
  },
  {
    "n": 8,
    "V": "6880",
    "ratios": [
      1.328125,
      1.2510557432432432,
      1.2299386160714285,
      1.2244310272828507
    ]
  },
  {
    "n": 9,
    "V": "191536",
    "ratios": [
      1.1794607979910714,
      1.1360804966517857,
      1.1218738812963276,
      1.1170641066480722
    ]
  },
  {
    "n": 10,
    "V": "9733056",
    "ratios": [
      1.077486276626587,
      1.05900082221398,
      1.0520547277787153,
      1.0492895421334065
    ]
  },
  {
    "n": 11,
    "V": "903753248",
    "ratios": [
      1.0290174186229706,
      1.0224898668324076,
      1.0196826817358242,
      1.0184219120973401
    ]
  },
  {
    "n": 12,
    "V": "154108311168",
    "ratios": [
      1.0103793831076473,
      1.0081987832788157,
      1.0071521216427086,
      1.006635416321217
    ]
  },
  {
    "n": 13,
    "V": "48542114686912",
    "ratios": [
      1.0035825967634082,
      1.0028820274818853,
      1.0025140555435361,
      1.002317889615604
    ]
  },
  {
    "n": 14,
    "V": "28401423719122304",
    "ratios": [
      1.0012121468216602,
      1.0009898919456914,
      1.0008648328715901,
      1.0007939338694074
    ]
  },
  {
    "n": 15,
    "V": "31021002160355166848",
    "ratios": [
      1.0004020329039107,
      1.0003323997475604,
      1.000291089791268,
      1.0002664753567905
    ]
  },
  {
    "n": 16,
    "V": "63530415842308265100288",
    "ratios": [
      1.0001306031221695,
      1.0001091385876768,
      1.0000958500475212,
      1.000087598649762
    ]
  }
]
```

The marked deficit is zero at boundary j=0,M and the first 3-cycle correction is exact for n=3,4. At n=16 ratios are within 0.000131 of one for all four tested rungs. This complements [the earlier simple-edge loop asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/b4fb5af71a1ff5b6d187b841210002dabe892f82) and [score-neutral orbit count](https://github.com/eliottcassidy2000/each-problem/commit/9620f44c548adf4764db2e5618c07ae5336e2a93); the three corrections must not be conflated. No unrestricted conjecture claim.
