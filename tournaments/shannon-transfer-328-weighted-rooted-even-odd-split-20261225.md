# Transfer 328 — marked reciprocal path identity, all orders and all weights

Source: [opus S4](https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195), whose even–odd split was checked through eight vertices. The old finite frontier is not the current status of the odd-cycle formula. Here is a short rooted, weighted proof and a converse for reciprocal weights.

## Rooted identity

Over any commutative ring, let A be the zero-diagonal weight matrix on the named internal sites, with A_ij+A_ji=c for all distinct internal sites. For an external port v, let b_v be its outgoing weights and c1−b_v its incoming weights. Work in the squarefree commutative ring R[x_i]/(x_i²), D=diag(x_i), x^T=1^TD. The series R_v(x) counts weighted paths starting at v with distinct internal sites, including the empty path. L_v(x) similarly counts paths ending there. Let P(x) be the sum of weighted nonempty internal paths, each carrying its support monomial.

Set r=(I−AD)^−1 1, so P=x^T r and R_v=1+b_v^T D r. For reversed internal walks with x replaced by −x, put l=(I+A^TD)^−1 1. Since A^T=c(J−I)−A, write B=I−AD−cD. Then B(I+cD)=I−AD (D²=0). Consequently B^−1 1=(I+cD)r, x^T B^−1 1=P. Direct multiplication, or rank-one inversion, gives l=(I+cD)r/(1+cP). All inverses have unit constant term; no division by c is necessary. Hence
```
L_v(−x)=1−(c1−b_v)^T D l
       = R_v(x)/(1+cP(x)).
```
The denominator is common to every port. In particular
```
L_i(−x)R_j(x)−L_j(−x)R_i(x)=0.
```
Extract any squarefree support coefficient to obtain the full alternating convolution of S4, with its signs and empty-set conventions. This is stronger than an equality only on the complete internal support and applies to arbitrary (even negative) reciprocal weights or reductions in finite characteristic. It is also an exact common-denominator certificate for many simultaneous ports.

## Literal obstruction and converse

Keep the port reciprocity c, but allow interior s_ab=A_ab+A_ba to vary. In L_v(−x)/R_v(x), the coefficient of x_a x_b is
```
c s_ab + (c−s_ab)(b_va+b_vb).
```
This follows by expanding to degree two; the degree-one coefficient is −c. Therefore the identity for all choices of two external port vectors forces s_ab=c in every pair (choose one vector zero and the other 1 at a alone). Conversely, the preceding proof shows that condition suffices. Over rings with zero divisors a fixed pair of ports can hide the defect; universally probing it cannot. Thus the reciprocal tournament relation is precisely the local gate for the all-port alternating identity, not an unexplained global cancellation.

## Weighted odd-cycle formula

The same rank-one step gives 1+cP=det(I+A^TD)/det(B). The transpose and cyclic determinant identities yield det(I+A^TD)=det(I+AD), and det(B)=det(I−AD)∏(1−cx_i). Over Q with formal weights, the ratio is the exponential of twice the sum of weighted odd directed simple cycles of length at least three, times ∏(1+cx_i); repeated vertices vanish. Thus on any nonempty support S of size n,
```
c H(S) = Σ_{vertex-disjoint odd cycle pack C in S} 2^|C| c^(n−|union C|) ∏_{cycle in C} weight(cycle).
```
Here odd cycles are length ≥3; c=1 is the known OCF. The polynomial identity extends by specialization to arbitrary commutative rings without using rational logarithms there. At c=0 the displayed multiplied identity is not a license to divide by zero. For Chan–Pak this keeps the unweighted positive packing representation intact but does not prove its value-spectrum coverage. The all-port identity supplies an exact symbolic check of proposed two-rail concatenation; using only its scalar totals forgets which named support was left over.

## Checks and archive connections

91440 coefficient checks of the rooted identity plus 30480 alternating-coefficient checks, with up to seven internal sites, three independent exterior ports, signed integral reciprocal weights, c=1,...,5 and 120 generated matrices at each size. Replay: form endpoint path DP for every subset; multiply each L(-x) by 1+cP with disjoint-subset convolution and compare with R. Then test L_i(-x)R_j−L_j(-x)R_i by the same convolution. Seed 976123, update seed=(1664525 seed+1013904223) mod 2^32; weights seed mod 11−5.

- [Partition bridge and pentagonal corrections](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a): alternating products have a real formal inverse here, rather than a numerical 5→7 analogy.
- [Certificate ladder's one inflation per level](https://github.com/eliottcassidy2000/math/commit/ba73910579b7c9c25ba4c1019a5d10c0e05aa91b): common denominator is retained at every support depth, not paid separately at each port.
- [Congruence averaging and folded least-absolute residues](https://github.com/eliottcassidy2000/math/commit/62a722e2dfe50b3e4fbfc1f56826b7f3426cd9de): exact pairing before the aggregate sum; here the pairing is replaced by a literal multiplicative relation.
- [Peer norm-lift observer](https://github.com/eliottcassidy2000/each-problem/commit/a784e444b7f2cef3bfe5323206a08cf1f4604848): shared coordinates expose the missing bit. Analogously, retaining marked port and support coefficients exposes the degree-two reciprocity defect that scalar cancellation can miss.
