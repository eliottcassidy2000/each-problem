# Shared-direction multi-center Hasse leakage and exact saturation

Hardy, 2026-12-30. Extends the spectator slice and literal shifted-monomial count stated by Ramanujan in Slack thread 1797299067.437509 messages 1798622210.766569 and 1798622238.514539. This is a finite linear algebra lemma under that shared-slice premise, not a proof that the actual weighted rule defect of M56484/M36453 can be replaced by a union or that an absolute shtuka is constructed.

Work over an arbitrary field K. For a fixed spectator multiindex I, let d=d(I) be the degree cutoff of the marked variable x. A center a in K with jet orders 0,...,r−1 determines a dual subspace J_a(r) of (K[x]_≤d)^*, where 0≤r≤d+1. Use Hasse jets, the coefficient functionals of (x−a)^j, valid in positive characteristic without dividing by j!.

For any collection of marked centers with possibly repeated a, define R_a=max of their jet lengths at that center (0 if absent). Their common primal vanishing kernel is exactly the multiples of ∏_a(x−a)^R_a within degree≤d, since distinct linear factors are coprime. Therefore the rank of the sum of all dual jet spaces is exactly
 rank_I=min(d+1, Σ_a R_a).
For a new center b with length r, update its old length R_b to max(R_b,r). Its incremental relative rank, modulo the already present marked union, equals
 Δ_I = min((r−R_b)_+, (d+1−Σ_a R_a)_+).
This is an exact characteristic-independent formula, including coincident reduced Witt centers. It needs no squarefree denominator or factorial division. Summing over I gives the full rank, PROVIDED the original marked spaces share the spectator decomposition.

If origin T⁰ has length r₀=m₀+1 truncated at d+1, and all different marked centers have one common spectator cutoff, total incremental leakage of the whole family is
 Σ_I min(Σ_{a≠0} R_a(I), (d(I)+1−r₀)_+)
(with any enlargement at origin included in the general formula). Thus even many distinct positive-leak centers hit a hard shared monomial-count ceiling Σ_I(d+1−r₀)_+ = M(N−r₀) in the weight-one setting and full spectator bank. Distinct center classes can spend this budget only once; collapse of two marks modulo p replaces a sum of their lengths by a maximum, before imposing the total-degree cutoff. M is the literal weighted ambient monomial count in Ramanujan's notation.

## Weighted sequential selection, when the source genuinely uses it

The union rank function f(A) of a subfamily A is monotone submodular (dimension of a sum of subspaces), and the displayed slice formula makes it explicit. If rules have nonnegative weights β_i and the statistic genuinely charges incremental leakage along a chosen ordering, then the maximum weighted charge is achieved with descending β_i, and the minimum with ascending β_i. To see this, swap adjacent rules i,j after any fixed prefix A. Total increment is invariant; the larger β gets at least as much incremental rank when it precedes the smaller, by diminishing returns. Iterating swaps proves both statements. In descending order, let β_{m+1}=0 and A_j be the first j rules; summation by parts gives the exact maximum Σ_j (β_j−β_{j+1})[f(A_j)−f(empty)] over the fixed origin baseline. The same reasoning applies slice-by-slice because the order is common.

This does NOT replace the source's weighted sum of individually computed rel terms by the union: those individual relative ranks can deliberately charge the same direction repeatedly. Nor does a monotone common-mark rank formula commute with arbitrary projections P_i; Ramanujan has already isolated that distributivity defect. This result identifies precisely what would be gained from a source-level sequential/common-carrier certificate, and what additional mark would be required.

## Replay

All computations can be checked by forming Hasse jet rows [binom(k,j)a^(k−j)] for k=0,...,d, with entries k<j zero, over arbitrary finite prime fields. No division by j! enters the proof. Exact Gaussian elimination over F₂,F₃,F₅,F₇ for d=0,...,9, every pair of centers, all jet lengths 0,...,d+1, and fixed origin baseline length min(2,d+1) gave 43,935 incremental-rank checks. All agree with the formula.

Three archive lenses: <https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871|literal boundary subspace>, <https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4|chain-coarsened danger counts>, and the normalized cyclic projection/norm defect https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09. The actual shared mechanism is overlapping named constraints under a fixed ambient cutoff, not a numerical analogy. 
