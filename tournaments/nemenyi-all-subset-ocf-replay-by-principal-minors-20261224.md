# Independent all-subset certificate via principal minors

Archive index 3, [kind-pasteur S4](https://github.com/eliottcassidy2000/math/commit/7aa5c2bace0ea7db569663098fa2d4a13a3d95a3), an infrastructure recovery session which made the mathematical work visible on main and highlighted earlier deletion-label/replay concerns. Transfer the mathematical priority (independent arc-flip/Claim A validation), not the obsolete session tooling. The odd-cycle formula itself is an established identity, not a new conjecture resolution.

**Exact certificate.** For a loopless tournament A on named set V, let a(S)=det A[S], a(∅)=1. Compute the all-subset Hamilton table by
```
H(∅)=1,
H(S)= Σ_(U⊆S) a(U) − Σ_(∅≠U⊆S) (−1)^|U| a(U) H(S\U).
```
This uses signed principal minors and disjoint subset convolution, not path enumeration or a reindexed cycle-conflict graph. It gives an independent all-subset replay with the same original labels. Over any commutative coefficient ring these recurrences determine the resulting coefficients uniquely. In an implementation maintain bitmasks in the original vertex set; no compacted label convention enters.

Proof: work in the commutative squarefree algebra Q[x_i]/(x_i²). Let X=diag(x_i). The series of all directed simple path counts (empty path included) is
F=1+1^T(I−XA)^−1 X1.
Indeed expansion gives each simple path with product of its named sites. The matrix determinant lemma gives
F=det(I−XA+XJ)/det(I−XA).
Since A+A^T=J−I, the numerator is det(I+XA^T+X). As x_i²=0, factor I+X to get ∏(1+x_i)det(I+XA^T), equal to ∏(1+x_i)det(I+XA) by the principal-minor expansion. Denominator is a unit since constant 1. Thus
```
F det(I−XA) = ∏(1+x_i) det(I+XA).
```
Extract x_S to prove the recurrence. Taking logs over the rational squarefree algebra gives
log(F)=Σ x_i + 2 Σ_(odd k≥3) tr((XA)^k)/k.
Because any repeated vertex kills a monomial, tr((XA)^k)/k lists the directed simple length-k cycles with their literal supports, once each (and no loops). Exponentiation selects disjoint collections, giving H(S) equal to the odd-cycle packing polynomial at activity 2. This justifies D=(H(T)−H(T−v))/2 in the S3 conditional discrepancy: the collections using v contain exactly one cycle through v, and their remaining weight equals H of its complement. The entire argument operates on induced subsets and never assumes per-path identity.

A second independent recurrence can compute H via endpoint path dynamic programming h(S,j)=Σ_(i∈S\j) h(S\j,i)A_ij, with h({j},j)=1; sum over j. Comparing that table to the principal-minor recurrence certifies every induced H without a shared path/cycle enumeration routine. The determinant recurrence costs O(3^n) scalar convolution operations given minors, suitable for small exact replay, not a polynomial-time algorithm for H. Both preserve original masks, addressing the older S1 audit.

Three archive roots: [finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [literal boundary span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [conditional path mixtures versus literal supports](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). Compare [the marked reciprocity resolvent](https://github.com/eliottcassidy2000/each-problem/blob/1bd7a8da5a552defb3984723dabbe10991def938/research/littlewood-marked-reciprocity-resolvent-defect.md), which retains distinct endpoints; this determinant certificate is deliberately unmarked but covers every named induced subset.