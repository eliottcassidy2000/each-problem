# Balanced endpoint transfer as a determinant quotient with an even-cycle denominator
2026-12-28 · chronological transfer338 from [kind-pasteur S23b](https://github.com/eliottcassidy2000/math/commit/a3265ed8f3f9011aec42759f64570272570bee28)

The archived session tested ordinary cofactors, determinants and Pfaffians without a direct match for the signed two-path cover M. It also recorded the eventual even-centered-power induction. The latter was proved later in THM-030 and our [S23 skew-component recipe](https://github.com/eliottcassidy2000/each-problem/commit/0cc72ab22b8cf6271cae467b77861f8b4aade6f6) gives an independent combinatorial explanation. Here the determinant attempt is repaired in the squarefree ring: the precise ratio has an *even*-cycle denominator, contrasting with the ordinary odd-cycle Hamilton factor.

## Setup
Take weighted c-tournament arc weights t_ij (diagonal0, t_ij+t_ji=c). Separate a set R of h named roots from interior U with squarefree variables x_u²=0. Put A=T[U], X=diag(x_u), D(X)=det(I−AX), and denote the finite resolvent W=(I−AX)^(-1). For root a define
D_a(X)=det(I−AX+1 t_(aU) X).
Let k designated roots point inward, others outward; G is the signed path-cover series, with a sign − per interior vertex assigned to an inward root. Extracting x_U gives the full-support tensor.

The [S22 complement identity](https://github.com/eliottcassidy2000/each-problem/commit/d9439bf726e858495cc0a9c4ec6110c4c5bed3be) is E_a(−x)=B_a(x)/(1+cq), q=1^T X W1 and B_a=1+t_(aU)XW1.

Rank-one determinant identity gives B_a=D_a/D. To express 1+cq, factor
I+A^T X=(I−AX)(I−cX)+c1(1^T X).
The base determinant is D(X) det(I−cX). The rank-one correction is 1+cq, since X(I−cX)^(-1)=X. Also det(I+A^T X)=det(I+AX)=D(−X) by transposition and det(I+PQ)=det(I+QP). Therefore
1+cq = D(−X)/[D(X) ∏_(u∈U)(1−cx_u)].
Multiplying all rooted factors gives the exact identity
G = [∏_a D_a(X)] [∏_u (1−c x_u)^k] / [D(X)^(h−k) D(−X)^k].
No denominator is problematic: all have constant1 in the occupancy ring. This is integral and valid over every commutative coefficient ring (no need to divide by c). It is a determinant quotient, not a claim that M equals one ordinary matrix cofactor.

## Balanced roots: only even directed-cycle packs in the denominator

For h=2k, the denominator becomes [D(X)D(−X)]^k. In the squarefree ring over Q, the log determinant identity gives
log D(X)=−Σ_C w(C)x_C,
where C ranges over every simple directed cycle in the weighted digraph on U, and w(C) is the product of its directed edges. Repeated vertices vanish; each cycle has exactly length(C) cyclic starts canceling the trace-log denominator. Replacing X by −X multiplies a cycle monomial by (−1)^length(C). Hence
[D(X)D(−X)]^(−k) = exp(2k Σ_{C even} w(C)x_C)
= Σ_{P even-cycle pack} (2k)^|P| ∏_{C∈P}w(C) x_(union P).
The exponential expands into unordered packs because any overlapping supports multiply to zero. This last polynomial identity has integer coefficients, so holds over arbitrary commutative rings by specialization. In contrast, the well-known ordinary odd-cycle Hamilton pack formula uses the *difference* of the two logarithms.

For h=2,k=1, M[a,b] is the full-support coefficient of D_aD_b∏(1−cx) multiplied by this even-cycle pack polynomial. The empty even pack is included. This is an explicit marked endpoint transform with a literal vertex support on every factor.

## Consequences
1. **Finite precision.** Modulo 2^s, for h=2,k=1 the denominator expansion requires only packs with fewer than s even cycles; more generally if 2-adic valuation of 2k is t≥1, at most floor((s−1)/t) cycles survive. The numerator must still be retained with its actual named support. This is not a bound on length of cycles or a bounded-radius observer.
2. **Deletion compatibility.** Setting x_v=0 preserves every factor on the induced interior U−{v}. The even-pack denominator's newly visible supports are exactly packs containing an even cycle through v. A full-support extraction includes the corresponding numerator complementary supports, so it is not legitimate to equate the numerical M on U to the M on U−{v} by deleting only one scalar term. This clarifies the archived vertex-deletion observation.
3. **Leading centered coefficient.** In the two-root chart, all-skew-free components are singletons in the earlier S23 combinatorial formula; hence [ρ^m] M is m! for m even and zero for m odd. The negative tests for a single ordinary determinant therefore do not contradict this squarefree determinant representation.

This resolves the specific formal determinant route for every number of roots, and isolates a new even-cycle precision register. It does not identify a small ordinary numerical matrix whose determinant solves Hamilton path realization and it supplies no ordinary Collatz implication.

Archive lenses: [S23b original determinant/Pfaffian failures](https://github.com/eliottcassidy2000/math/commit/a3265ed8f3f9011aec42759f64570272570bee28), [squarefree Schur/pivot and factorial precision](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session292_triple_bridges_20261113/triples/PROOF.md), and [odd-cycle logarithmic overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117). The key new distinction is the sum rather than difference of reciprocal logarithms.
