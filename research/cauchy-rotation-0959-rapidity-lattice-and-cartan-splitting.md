# Transfer 959: rapidity carries and the sharp first Cartan splitting defect

Source [Opus S94](https://github.com/eliottcassidy2000/math/commit/82195bf9ea49fdb2b7d25e7d817bca653d851b19) asks whether new primes enter the rapidity lattice at n=6,7 and whether heat-factorization error is monotone. Both can be answered exactly in the stated rational-logit and matrix models.

## 1. Integral rapidity lattice
For rational z=k/D, 1≤k<D, twice arctanh(z)=log((D+k)/(D−k)). By unique factorization, all rational logarithm relations are precisely relations of prime valuation vectors. Their lattice L_D is the row span of V_{kp}=v_p(D+k)−v_p(D−k). Columns with zero entries may be omitted. This requires no transcendence conjecture. In particular every prime D<p<2D appears in just one numerator and never in a denominator, so those rows are independent. If D itself is prime, its column is zero.

Here are exact matrices (columns ascending prime names, rows k=1,...,D−1):
```json
{"3":{"ps":[2,5],"mat":[[1,0],[0,1]]},"5":{"ps":[2,3,7],"mat":[[-1,1,0],[0,-1,1],[2,0,0],[0,2,0]]},"7":{"ps":[2,3,5,11,13],"mat":[[2,-1,0,0,0],[0,2,-1,0,0],[-1,0,1,0,0],[0,-1,0,1,0],[1,1,0,0,0],[0,0,0,0,1]]},"15":{"ps":[2,3,5,7,11,13,17,19,23,29],"mat":[[3,0,0,-1,0,0,0,0,0,0],[0,0,0,0,0,-1,1,0,0,0],[-1,1,0,0,0,0,0,0,0,0],[0,0,0,0,-1,0,0,1,0,0],[1,0,0,0,0,0,0,0,0,0],[0,-1,0,1,0,0,0,0,0,0],[-2,0,0,0,1,0,0,0,0,0],[0,0,0,-1,0,0,0,0,1,0],[2,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0],[-1,0,0,0,0,1,0,0,0,0],[0,2,0,0,0,0,0,0,0,0],[1,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1]]},"21":{"ps":[2,3,5,11,13,17,19,23,29,31,37,41],"mat":[[-1,0,-1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,-1,1,0,0,0,0],[2,-1,0,0,0,0,0,0,0,0,0,0],[0,0,2,0,0,-1,0,0,0,0,0,0],[-3,0,0,0,1,0,0,0,0,0,0,0],[0,2,-1,0,0,0,0,0,0,0,0,0],[1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,-1,0,0,0,1,0,0,0],[-1,0,1,0,0,0,0,0,0,0,0,0],[0,0,0,-1,0,0,0,0,0,1,0,0],[4,0,-1,0,0,0,0,0,0,0,0,0],[0,-1,0,1,0,0,0,0,0,0,0,0],[-2,0,0,0,0,1,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,0,0,0,0,0,0,0],[0,0,-1,0,0,0,0,0,0,0,1,0],[-1,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[2,0,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1]]}}
```
D=5: L is the index-two sublattice in Z³ of even total coordinate sum. Indeed first two rows are successive differences, last two are doubled basis vectors. Thus the three named logarithms generate an ambient lattice, not the exact rapidity lattice.
D=7: first three rows of the (2,3,5) columns have determinant 3. All rows satisfy the one mod-3 relation x_2+2x_3+x_5+2x_11=0, with x_13 unrestricted, and rows 4 and 6 supply the remaining unit pivots. So index exactly 3 in Z⁵.
D=15 (order six): full Z^10, from the basis extraction k=5,3,6,7,4,8,10,11,2,14 respectively producing units at 2,3,7,11,19,23,5,13,17,29 by subtracting previously known units.
D=21 (order seven): full Z^12; k=7,14,3,1,18,13,17,2,8,10,16,20 produce units at 2,5,3,11,13,17,19,23,29,31,37,41 similarly. Thus not only does ln5/2 enter, but the exact coordinate lattice expands to ranks 10 and 12, with no hidden index in these two cases. These statements concern the rational grid; an archive Markov process must separately establish that every grid point is an actual eigenvalue.

## 2. Exact first trace correction for skew/symmetric splitting
Let Aᵀ=−A and Sᵀ=S be real matrices, E(t)=exp(t(A+S)), F(t)=exp(tA)exp(tS). The Taylor difference of traces vanishes through cubic order. At degree four, only words containing two A's and two S's can differ. Cyclic grouping yields
tr F−tr E = t⁴(tr A²S²−tr ASAS)/12 + O(t⁵) = −t⁴ ||[A,S]||_F²/24 + O(t⁵),
since [A,S] is symmetric. The exact sign at sufficiently small nonzero positive t is therefore strict negative unless the matrices commute. With U=||A||+||S||, absolute remainder at most 2n exp(|t|U)(|t|U)^5/5!, by the two exponential Taylor tails. A trace-normalized product is divided by n.

An all-time bound independent of skew exponential growth is
||E(t)−F(t)|| ≤ t² exp(t||S||) ||[A,S]||/2, t≥0.
Indeed F'−(A+S)F=(exp(tA)S exp(−tA)−S)F and the difference in parentheses is the integral of orthogonal conjugates of [A,S], bounded by t||[A,S]||. The propagator E(s) has norm at most exp(s||S||) by its quadratic energy derivative, as does F(s). Variation of constants integrates t||[A,S]|| to t²/2. This is a genuine universal certificate, not a monotonicity statement for an unspecified normalization.

## 3. Failure of monotonicity even at prime times
Take n=2, A=[0,−a;a,0], S=diag(a,−a), a>0. Then (A+S)²=0, hence tr E=2 for every t. But tr F=2cos(at) cosh(at). Choose x in (3π/2,2π) with cos(x)cosh(x)=1 by the intermediate value theorem, and a=x/log7. The trace factorization error at log7 is zero, whereas at log3 the cosine argument x log3/log7 lies strictly between π/2 and 3π/2, making the product negative and the error nonzero. Therefore monotonic prime-time factorization error is false in the general Cartan splitting model, even with symmetric trace-zero and skew sectors. This does not refute a separately specified finite empirical dataset.

The exact rank and heat formulas complement [S93 Cartan transfer](https://github.com/eliottcassidy2000/each-problem/commit/00dcc3598379a120c7beaab27e5fde0353e87951). No LLM confidence or convergence theorem is inferred.
