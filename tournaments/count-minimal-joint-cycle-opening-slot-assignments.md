# Counting minimal joint cycle-opening assignments

The [one-feedback-vertex cut packing theorem](https://github.com/eliottcassidy2000/each-problem/commit/13f109da69ca677be6e559f95fd177dd29867963) constructs m labeled rankings satisfying simultaneous arc vote lower bounds. Here count the associated labeled **opening-slot assignments**: in each slot an inclusion-minimal feedback edge set to omit, with edge e omitted in at most c_e=m-r_e slots. This does not count all topological orders extending each opening, and distinct openings may permit the same final ranking.

## Theta or common-path multi-cycle bank: exact coefficient formula

Let P be a common directed path from u to v, and A_1,...,A_k be internally vertex-disjoint directed private paths returning v to u. Minimal feedback sets are exactly one edge of P, or one edge of every A_i. These are the only inclusion-minimal possibilities, since keeping every edge of P requires hitting each private return path, and one cut in P already hits every cycle.

For path Q define the bounded occupancy count
```
B_Q(t)= t! [z^t] product_(e in Q) (sum_(j=0)^c_e z^j/j!),
t=0,...,m.
```
This counts functions assigning each of t distinct slots one omitted edge of Q, using edge e at most c_e times. The factors in the exponential generating polynomial record the exact multinomial weights.

If q slots open the common path, choose those q labels, assign one edge of P to each, and independently assign one edge of every A_i to each of the other m-q labels. Thus the total number of inclusion-minimal labeled opening-slot assignments is
```
N_m = sum_(q=0)^m binom(m,q) B_P(q) product_(i=1)^k B_(A_i)(m-q).
```
No overcount occurs because the common-open slots and all omitted edges are recovered from the assignment itself. All positive terms give actual topologically extendible rankings. In particular positivity of N_m is equivalent to q<=sum_(e in P)c_e and m-q<=min_i sum_(e in A_i)c_e for some integer q: precisely the earlier cycle tariff.

If “minimal” means minimum *total number of omitted edges* across all slots, for k>=2 the total is q+k(m-q); it is minimized by the largest feasible q, namely q*=min(m,sum_P c_e) whenever the tariff passes. Then only the q* term of the displayed sum is retained. If k=1 every opening has exactly one omitted edge, so all terms are minimal in total number as well.

Exact polynomial-time integer DP for each B_Q avoids rational factorials. Start B_empty(0)=1 and B_empty(t>0)=0. On adjoining edge e with capacity c,
```
B_new(t)=sum_(j=0)^min(c,t) binom(t,j) B_old(t-j).
```
This chooses the j slots assigned to the new edge. Computing all path arrays takes O(|E|m²) integer arithmetic operations; the outer sum takes O(km). All counts are for labeled slots. Unlabeled multisets of openings require a different quotient, not division by m! when openings repeat.

## General one-feedback-vertex DAG: exact capacity polynomial

Split the feedback vertex into source and sink as before. Every inclusion-minimal feedback set corresponds to an inclusion-minimal s-t edge separator C of the split DAG. Let
```
P_D(x)=sum_(C inclusion-minimal separator) product_(e in C) x_e.
```
The exact number of labeled minimal opening assignments is the sum of the coefficients of P_D(x)^m whose exponent vector is coordinatewise <=c. Equivalently truncate after each multiplication in the quotient by (x_e^(c_e+1): e in E); then evaluate the remaining polynomial at x_e=1. This is an exact finite algorithm, not a claim of polynomial complexity for arbitrary DAGs: both the separator family and capacity state space may be exponential. To count minimum total omission assignments, add a variable z^|C| to each separator term and keep the first nonzero degree after truncation.

At a tight s-t path of capacity exactly m, every feasible opening-slot assignment must use exactly one edge of that path in each slot and must saturate every capacity on the path. The multiset of path openings alone therefore has exactly m!/prod_(e on path)c_e! distinct labeled slot allocations before compatibility with other paths. This sharply separates a local path count from a fully joint count.

## Check example

For theta P of two edges, and A,B each two edges, each capacity one, take m=3. Then B_Q=(1,2,2,0). The q=1 term is 3*2*2*2=24 and the q=2 term is 3*2*2*2=24. Total 48 inclusion-minimal assignments; exactly 24 minimize total omissions (q=2 gives four rather than five). Counting linear ranking extensions is a separate problem.

This is a combinatorial counting refinement of the [named cycle support tariff](https://github.com/eliottcassidy2000/each-problem/commit/dbb3e88263d6dff84eaed9e125f994a6d166e401), not a ranking distribution or LRC claim.
