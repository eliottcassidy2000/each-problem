# S326 extension: sharp first incomparability at base-four carry slack 12

Source [slot carry inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/SLOT_CARRY_INVERSE.md) proves total order of all nonempty-slot coordinates at slack 1. The arithmetic relaxation has a much deeper exact threshold: **every relaxed same-(n,H,Q2) fiber at slack t<=11 is totally ordered componentwise in all nonempty-slot responses; at slack 12 this fails.** This improves the obstruction to a signed common homogeneous repair. The threshold concerns the explicitly stated polynomial relaxation; physical realizability of the first incompatible pair is NOT asserted.

## Setup and full ordering

Recall bounded greedy digits a_j for the base-four representation of W, with 0<=a_j<=3 below the top r, and arbitrary a_r>=0. Split counters u_j satisfy 0<=u_j<=a_j+4u_(j+1), u_(r+1)=0, sum u_j=t. The response is
```
Q_u(z)=z^n+2z^delta sum_j (a_j+4u_(j+1)−u_j) z^(2j),
u_0=0, delta=1 or2.
```
Choose distinct feasible u,v with v lexicographically larger read from the highest-level carry down. Let d_j=v_j−u_j, K highest nonzero, d=d_K>=1. Since sum d_j=0, K>=2. Then
```
Q_u−Q_v=2 z^delta(z²−4) P(z),
P(z)=sum_j d_j z^(2j−2)=(z²−1)R(z),
R(z)=sum_(j=1)^(K−1) c_j z^(2j−2),
c_j=sum_(i=j+1)^K d_i.
```
R leading coefficient is d. Therefore Q_u−Q_v=z(z−1)(z−2) g(z), where g(z)=2 z^(delta−1)(z+1)(z+2)R(z). For ordered nonempty slot counts F_m, binomial differencing gives
```
F_m(u)−F_m(v) = m(m−1)(m−2) Delta^(m−3) g(3),   m>=3.
```
It is enough to show R(3+y) has all coefficients nonnegative. In that basis each leading monomial z^(2K−4) dominates 9^ell times the monomial ell degrees lower in z², coefficientwise, by expanding (3+y)^(2ell).

For every lower c_j, negative magnitude is at most t−u_K−d, since the negative carry terms below K cannot exceed all u mass below K. Split into the following exhaustive cases at t<=11:
- d>=2: worst negative coefficient magnitude <=9. Their total geometric cost relative to the leading coefficient is <9/8<2<=d.
- d=1,u_K>=2: worst magnitude <=8. Its total cost is strictly <8/8=1=d because the polynomial is finite.
- d=1,u_K<=1: the first lower cumulative coefficient c_(K−2) is >=1−u_(K−1)>=1−(3+4u_K)>=−6, by the carry gate at level K−1 (which is strictly below the top). Every further lower coefficient has negative magnitude at most 10. Their total cost is at most 6/9+10/72<1. If K=2 those terms simply do not exist.

In every case the leading term strictly outweighs the entire possible negative tail coefficientwise after setting z=3+y. Multiply by the positive shifted factors of g. Every nonempty slot difference is nonnegative, strictly positive at m=3 through the degree of Q_u−Q_v, zero at higher m. Ones and twos agree by the fiber definition. Hence lexicographic order of carries is a complete componentwise order on the fiber. The proof applies for every r and every permitted greedy digit vector, not a finite search.

## Sharp relaxed counterexample at t=12

Choose r=4, delta=1 (n=11), greedy digits a=(0,3,3,3,3). Then W=1020, G=12, S=48, H=97, Q2=6128. The two feasible split vectors, in levels 1..4, are
```
u=(0,0,10,2),    v=(7,2,0,3).
```
Both have slack12, and all carry inequalities hold (notably 10<=3+4·2, 7<=3+4·2). Their lower polynomial coefficient vectors are (0,3,43,1,1) and (28,4,1,15,0). Both have identical (n,H,Q2), while Q3(u)=241947 and Q3(v)=243627. The differences F_m(u)−F_m(v) for m=1..11 are
```
0, 0, -1680, 157920, 1207920, 3386880, 4515840, 2903040, 725760, 0, 0
```
So F3 has opposite sign to F4 and the high nonzero slot differences. No componentwise order. This proves the threshold 12 is sharp **in the nonnegative-polynomial relaxation**. It does not produce a pair of actual strong order-eleven tournaments; indeed H=97 is below the strong order-eleven bound. A physical equality fiber may have a stricter threshold, but cannot first violate order at a smaller slack.

This gives a direct necessary gate for a proposed signed homogeneous return in same-(n,H,Q2) physical fibers: if the carry slack is <=11, one chart dominates all higher unpointed nonempty-visit reads, so no positive homogeneous continuation can compensate a strict difference via another visit coordinate. Changing a named contact is not constrained by this argument.

Fresh roots: [S127 stabilizer syndrome versus tournament distance](https://github.com/eliottcassidy2000/math/commit/50c720b717e155818ce68f79afd292eb4ec68167), [S655 unit-spine slack quotient](https://github.com/eliottcassidy2000/math/commit/853b7b59f580d9c3ae8e825bfb1e8e9976d6716d), [S319 compact-cover threshold retraction](https://github.com/eliottcassidy2000/math/commit/4a18022b6d72dd2adaf70a93c335b1ffac9aa4bc). The important distinction from the bounded-search retraction is the all-r geometric coefficient domination; the first counterexample is exact but not assumed physical. The peer [seventh-trace overlap bank](https://github.com/eliottcassidy2000/each-problem/commit/d357c3aeab00fc006f022abbfbd14812f3e0dafd) retains a joint bit when one or two marginal corrections can cancel; here the carry gate prevents a signed difference until enough actual carry events accumulate.
