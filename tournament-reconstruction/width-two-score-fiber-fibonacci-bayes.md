# Transfers 809–811: the largest omitted-width-two score fibers and their exact Bayes decoder

The pinned chronological manifest records [S20as](https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76), [S20at](https://github.com/eliottcassidy2000/math/commit/99d6b8d69201b3b8b9250665d423cf4c9a1fb462), and [S20au](https://github.com/eliottcassidy2000/math/commit/6a27631394d1c8de156086e8c6ab72cc196c13a2) at entries 809–811. Prior audits separate [unconstrained and score-consistent Bayes prediction](https://github.com/eliottcassidy2000/each-problem/commit/4b497c60049de1f12e48236ae7d8cb17f65aedbb), [valid complete-score elimination](https://github.com/eliottcassidy2000/each-problem/commit/04e10e63019f58ac048dfca58198c5f4b02739be), and [the repaired Q2 band decoder](https://github.com/eliottcassidy2000/each-problem/commit/07e33a738c21427db6e2f53d184dcd2a0e84611c). Here the width-two omission graph is fixed and named: only arcs of length 1 and 2 are unknown, with their exact residual outdegrees given. This is not the entire growing-width Q2 format.

**Maximum and equality.** At n>=3 the largest named residual score fiber has exactly F_n completions (F_0=0,F_1=1). In the literal cut-number word t_1,...,t_(n-1) there are exactly two extremizers for n>=4: all ones, and a one at each end with twos in between. They are reflected versions of each other. At n=3 there is only (1,1).

For a forward-count row (x,y), the four cut matrices send it to (x,0), (x+y,x), (y,x+y), or (0,y), respectively for t=0,1,2,3. Start at (1,0), read the first coordinate after m=n-1 cuts. If the prior coordinates sorted decreasing are (u,v), the next sorted row is bounded componentwise by (u+v,u). Thus after i steps the bound is (F_(i+1),F_i). A strict deficit in either sorted coordinate at a nonfinal step forces a strict deficit in the largest coordinate at the next step, which then persists for all subsequent largest coordinates by the same recurrence. For equality, the first cut must be 1 to obtain (1,1); after that either of the inner cut matrices can decide which coordinate is larger. Until the final cut the choices must then preserve that location, because obtaining the correct smaller coordinate requires taking the previous larger one. All interior cuts must therefore equal either 1 or 2. The final cut is 1, placing the sum in the first coordinate; 0 or 3 cannot reach the strictly larger terminal target. This proves the exact equality words, with the length-two case read directly.

## Exact score-constrained Bayes price on the maximum fiber

Consider the all-ones fiber, after subtraction of all marked long-arc wins. Define b_i=1 if the length-two edge i→i+2 points forward, i=1,...,n-2, with boundary b_0=b_(n-1)=0. Then the length-one bits are a_i=1-b_(i-1)-b_i. Thus the feasible b are exactly independent sets of the path on n-2 positions. The uniform posterior on this score fiber has
```
q_i=P(b_i=1)=F_i F_(n-i-1)/F_n,    q_0=q_(n-1)=0.
```
Indeed fixing b_i=1 leaves the two independent path segments outside its immediate neighbors.

Start with the feasible prediction b=all-zero, a=all-one. Predicting b_i=1 instead flips its own predicted bit and the two adjacent length-one predictions. For a feasible set of predicted ones, those triples of altered bits are disjoint. The incremental expected Hamming loss of adding i is
```
3-6q_i-2q_(i-1)-2q_(i+1) = F_(n-3)/F_n.
```
To verify the identity put a=i, b=n-i-1. For Q_i=F_n q_i, expand Q_(i-1)+3Q_i+Q_(i+1) by the Fibonacci recurrence; the result is F_(a+b)+2F_(a+b-1)=F_(n-1)+2F_(n-2) by addition. Substituting and simplifying proves the marginal price.

Consequently for n>=4 the unique Bayes prediction among outputs that preserve the stated residual score is the all-zero b word (and its reflected counterpart on the other maximum fiber). Every predicted length-two forward edge has the **same** exact positive risk price, tending to phi^-3. This is a literal named Hamming objective, not a claim about the size of an isomorphic fiber, the Hamilton-count quality, or larger omission widths.

Exact checks enumerating all nonzero transfer prefixes up to n=11 reproduce the two equality words, and integer Fibonacci marginals through n=24 give the same price on every position. The recurrence proof is all-order.
