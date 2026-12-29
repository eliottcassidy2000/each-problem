# The many-anti-cycle balance criterion and the narrow-window parity law

Extend [the two-cycle score law](https://github.com/eliottcassidy2000/each-problem/commit/386461db7b2c85cade9d37aa1e1b1776d51f8d22). Let the prescribed anti-permutation have nontrivial cycles of lengths 2d_i, d_i odd, and zero or one fixed site.

## Exact integer criterion, arbitrary cycle sizes

For each unordered pair i<j let g=gcd(d_i,d_j). Choose signed integers x_ij,y_ij satisfying
```
 |x_ij|+|y_ij| <= g,   x_ij+y_ij odd.
```
Pay d_j x_ij/g into row i and d_i y_ij/g into row j. The required regularity (one fixed site) or near-regularity (no fixed site) exists iff all row totals have magnitude at most (d_i+1)/2. Indeed in the two parity orbit sums E,O of the peer's formula, x=(O+E)/2 and y=(O−E)/2. Both E=x−y and O=x+y must be odd and in [−g,g], giving precisely the diamond above. The original score contribution is twice the new payment. The internal score support from the peer's formula is consecutive in the needed parity, so it can independently cancel any admissible row total (or leave absolute score one without the fixed site). This retains both pair coordinates; replacing them by independent intervals would not be exact.

One consequence: if every pair passes the two-cycle disjunction, the whole type passes. For each pair choose the allowed single receipt of magnitude one, and then sign the incoming weights independently at each row. Greedy signing keeps the row total within its largest incoming weight. Pairwise feasibility is not necessary, as the next result shows.

## A parity classification for pairwise-coprime narrow types

Take k≥2 half-lengths pairwise coprime in [D,D+W]. If
```
 W <= (D+1)/2,   D − floor((k−2)/2) W > (D+W+1)/2,
```
then balance exists iff k is 0 or 1 modulo 4. For g=1 each pair pays exactly one endpoint: orient the quotient edge toward that endpoint, with a free sign on the payment. If a row receives 2h+1 edges, at least one sign occurs h+1 times. The magnitude is at least D−hW, which is larger than its budget by assumption. Thus every indegree must be even and binom(k,2) must be even. Conversely, if the edge count is even, start with any orientation and pair up its odd-indegree vertices, reversing the connecting edge of each pair. This makes every indegree even. In each row, sort its incoming weights and give adjacent weights opposite signs. The sum of the paired gaps is at most W (disjoint intervals in the same weight window), within budget.

For any fixed k choose d_i=1+(m+i)B, where B is even and divisible by all primes up to k. Distinct d_i are coprime: a common prime divides B(j−i) but cannot divide d_i. For large m the narrow hypotheses hold. In particular (61,67,73,79) balances collectively although every two-cycle sub-type fails; (61,67,73) does not balance. This is a statement about the specified anti-permutation, not existence of regular tournaments without that prescription.

Independent check: exhaustive signed routing at every sampled k=2..5, D odd in 5..91, W even in 2..12, with min half-length D and satisfying both inequalities: 2,420 distinct (D,W,tuple) checks, no failures.