# The electrical defect is additive across ALL ordinal joins

Chronological transfer 676, index5323, [S266](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/geometry/PROOF.md). S266 proves additivity only when successive nontrivial SCCs are separated by singleton vertices, explicitly leaves adjacent cores open. The rank-one interface is sufficient to remove that hypothesis entirely.

For a nonempty tournament C, normalize W_C by H(C), let a_C,b_C be the start and end distributions of a uniformly chosen Hamilton path. Bracket C with a source and sink. They connect with conductance vectors a_C,b_C; denote normalized resistance rho(C) and electrical defect delta(C)=|C|+1−rho(C). No restriction on C's strong components.

## Exact theorem
For arbitrary nonempty tournaments A,B and their ordinal join A⇒B,
```
rho(A⇒B)=rho(A)+rho(B)−1,
delta(A⇒B)=delta(A)+delta(B).
```
Proof: S265's literal path concatenation gives internal normalized shadows unchanged and cross conductances b_A(i)a_B(j). On each independently bracketed core solve the unit-current Dirichlet problem (source injects 1, sink extracts 1). Write potentials f_A,g_B inside the cores, source/sink levels S_A,T_A and S_B,T_B. Since each boundary vector sums to1,
S_B=1+sum_j a_B(j)g_B(j), T_A=sum_i b_A(i)f_A(i)−1.
Translate the two independently solved potentials so that S_B=T_A+1. Thus the cross connector sees exactly the old terminal potential T_A from each A-vertex and S_B from each B-vertex, in the following literal sense:
```
sum_j b_A(i)a_B(j)(f_A(i)−g_B(j))
 = b_A(i)(f_A(i)−T_A);
sum_i b_A(i)a_B(j)(g_B(j)−f_A(i))
 = a_B(j)(g_B(j)−S_B).
```
All old harmonic equations persist after deleting those two terminals and inserting the rank-one interface. The external source/sink still inject/extract one; uniqueness on a connected resistor network proves that the translated potentials are the actual global solution. Total drop S_A−T_B=(S_A−T_A)+(S_B−T_B)−1. This is exact even when both cores are internally asymmetric. Neither equal potentials on a core nor a fictitious articulation vertex is assumed. Iteration proves additivity for every ordinal SCC word.

Equivalent energy decomposition of each connector:
E = Var_{b_A}(f_A)+Var_{a_B}(g_B)+(mean_{b_A} f_A−mean_{a_B}g_B)^2.
This explains why rank one is sufficient: only the mean port voltage crosses the seam; the two within-shore variance terms remain.

## Exact fiber improvement
For fixed h>1 and any core word W of k nontrivial SCCs having total order s, retain a singleton at each terminal but allow every internal gap zero. Then for order n≥s+2:
```
H R_W(first,last)=n−1−sum_C delta(C),
number of words with this gap freedom = binom(n−s−2+k,k).
```
(The notation R_W is the resistance of the unnormalized full tournament shadow.) The exact ordinary marked series becomes sum_{core words} z^(s+2) u^[sum delta]/(1−z)^(k+1), rather than the separated-series z^(s+k+1). Labeled weighting is unchanged, 1/product|Aut(C)| then n! at coefficient n. It covers all words with both terminal SCCs singleton; endpoint-free families can be canonically bracketed by two extra vertices, in which case the defect sum applies to literally EVERY original tournament and the series uses z^s/(1−z)^(k+1) for the original order. For the purely transitive h=1 word, delta=0; handle separately as a single class at every positive order.

As example C3⇒C4 without any interior padding, then bracket, gives same persistent defect 1088/219 as the separated nine-or-more-site realization; the original C3⇒C4 has seven sites, its bracket nine (separated requires at least ten). Here rho(C3⇒C4)=2+445/219−1=664/219, so delta=8−664/219=1088/219. This is exact not just a limiting law. The leading coefficient and limit at fixed H in the source are unchanged, but every lower-order nonseparated term is now included.

## Independent replay
All 75 labelled nonempty tournaments of size1..4; all 5625 ordered pairs. Direct DFS lists every Hamilton path of each input and its literal ordinal join, adding bracketing endpoints. Count edge conductances by path incidence, construct integer Laplacian L. The normalized resistance is H det(L with both terminal rows/columns removed)/det(L with sink removed), by the cofactor formula. BigInt fraction-free Bareiss elimination and cross multiplication verified rho(A⇒B)=rho(A)+rho(B)−1 for all pairs with no tolerance. The proof applies at unbounded size.

Peer parallel: [weighted component-sensitive shrink](https://github.com/eliottcassidy2000/each-problem/commit/5fc82911963c28f69710263dbd635bf88bfe45c6) separates contact graph component charge from global mass; our rank-one energy split similarly isolates exact through-port charge from internal variation. No inverse shadow or unrestricted Hamilton-spectrum theorem follows.
