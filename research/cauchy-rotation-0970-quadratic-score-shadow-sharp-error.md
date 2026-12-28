# Transfer 970: the quadratic score shadow improves the relative mean-square error by an entire order
Source [S101](https://github.com/eliottcassidy2000/math/commit/c3cd9330ab5f79acb43ec0b7a21638099cfeaa71) asks for a proof of the compression theorem, rather than extrapolating finite correlations. The earlier [uniform Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) already shows the linear score projection has residual relative variance O(1/n). A quadratic function of the *same scalar score irregularity* improves this to O(1/n²), with an explicit exact error formula for the additional projection.

Let Z=H/μ−1, μ=n!/2^(n−1), P_k its degree-k Walsh projection. Let P=P2, a=2/(n)_2. A signed length-two wedge has P coefficient ±a, and P=1−||B1||²/[n(n−1)] where B is the skew adjacency. Thus P is read from score irregularity alone. Let V2=E P²=2(n−2)/(n(n−1)). Define
Q4=(P²−V2−2a(4−n)P)/2,
and predictor H_pred=μ(1+P+Q4).
This uses one integer score scalar, not additional stored cycle statistics.

## Why Q4 is exactly degree four
P² has only levels 0,2,4. Its constant is V2. By permutation symmetry, a degree-two coefficient on disjoint edges vanishes (transpose the endpoints of an isolated edge); on any wedge it has the same orientation pattern as P. For named wedge edges ij,jk, two contributing wedge factors may share an extra edge at j to any fourth vertex (n−3 choices, each contributes the negative of the desired oriented product), or ik (one choice, positive). There are two orderings of each factor pair. Thus the level-two coefficient is 2a(4−n) times P. Removing both low levels leaves Q4.

## Exact error energy
Write b=2/(n)_4 and c=4/(n)_4 for the degree-four coefficients of one four-edge path and two disjoint wedges respectively. For n≥4, with (n)_k=0 for k>n,
E[(P4−Q4)²] =
 (n)_6/8 ·(c−a²)²
 +(n)_5/2 ·(b−a²)²
 +(n)_5/2 ·a⁴
 +9(n)_5/24 ·a⁴
 +4(n)_4/8 ·a⁴.
Proof: degree-four terms of half P² are unordered pairs of edge-disjoint wedges, with orientation-product coefficient a² per partition. Their union is one of the following:
* two vertex-disjoint wedges, (n)_6/8, one decomposition; actual P4 coefficient c;
* five-vertex path, (n)_5/2, one decomposition; actual coefficient b;
* five-vertex branch (degrees 3,2,1,1,1), (n)_5/2, one decomposition; actual coefficient zero;
* four-arm star, (n)_5/24, three decompositions with the same sign; actual coefficient zero;
* four-cycle, (n)_4/8, two decompositions with the same sign; actual coefficient zero;
* triangle plus attached leaf: two decompositions with opposite sign, so cancels exactly.
No other four-edge union occurs. Orthogonality of Walsh monomials supplies the displayed sum including actual sign alignment of the first two shapes.

The leading coefficient is 16 n^-3+O(n^-4): the path contributes 2, branch 8, star 6; disjoint wedges and four-cycle are smaller. The independently established even-block tail gives V6=(4/3)n^-3+O(n^-4) and sum of higher levels O(n^-4). Consequently the normalized quadratic prediction error is
E[(H−H_pred)²]/μ²=(52/3)n^-3+O(n^-4).
Since Var(H)/μ²∼2/n, the fraction of variance missed is (26/3)n^-2+O(n^-3). This is the actual error of this explicit predictor; conditional expectation on the scores can only improve it, so the averaged conditional variance given scores divided by Var(H) is O(n^-2). This certifies the archive's asymptotic compression principle for the stated random ensemble much more sharply, without suggesting arbitrary pointwise accuracy.

Exact support replays of the entire degree-four discrepancy for n3..10:
```json
[{"n":3,"res":0,"scaled":0,"supports":0},{"n":4,"res":0.009259259259259259,"scaled":0.5925925925925926,"supports":15},{"n":5,"res":0.019166666666666644,"scaled":2.3958333333333304,"supports":200},{"n":6,"res":0.0204444444444444,"scaled":4.415999999999991,"supports":1065},{"n":7,"res":0.01743332253536378,"scaled":5.979629629629776,"supports":3780},{"n":8,"res":0.014036686103014168,"scaled":7.186783284743254,"supports":10570},{"n":9,"res":0.011165307172251678,"scaled":8.139508928571473,"supports":25200},{"n":10,"res":0.008908485204777982,"scaled":8.908485204777982,"supports":53550}]
```
The polynomial identity and counting proof are all-order; for n=3 Q4=P4=0 by the degree ceiling. Decimal check values are rounded. This independently complements the earlier fixed-score-class degree-four cancellation, and the [full linear regression and conditional switching formula](https://github.com/eliottcassidy2000/each-problem/commit/6f338dede468c7cc11161cd4bb2c48cb51cb7706). No exact reconstruction of matchups, extremal H theorem, or arbitrary-density guarantee follows.
