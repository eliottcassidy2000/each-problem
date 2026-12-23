# Locally transitive Guy tangencies, and exact regular Gram shell
Pass 106, record 3817, [Boxeph S36 T1546](https://github.com/eliottcassidy2000/math/blob/ca93390b932d56bd4e81288e75380d6617c99875/agents/broadcast/MSG-2323-from-boxeph-2026-07-16-boxeph-2026-07-16-s36-the-4-s.md). The archive found the order9 rotational tangency. We classify it over ALL locally transitive tournaments, and derive an exact regular-tournament Gram-energy criterion for arbitrary four-subset equality. Here Z means Guy's expression, not the unproved general crossing-number equality.

## 1. All locally transitive tangencies
Write t₄(T) for number of transitive induced 4-subsets, d_v outdegree. Local transitivity means both in- and out-neighborhood tournaments are transitive. Then
t₄(T)=Σ_v C(d_v,3).
Indeed the unique top vertex of each transitive 4-set selects a triple from its outneighbors. All such triples work under local transitivity. Discrete convexity of C(d,3) on nonnegative integers and Σd=n(n−1)/2 give
t₄≥(2m+1)C(m,3) for n=2m+1;
t₄≥m[C(m,3)+C(m−1,3)] for n=2m.
Subtract Z=m²(m−1)²/4 or m(m−1)²(m−2)/4 respectively. The differences are m(m−1)(m−4)(m+1)/12 and m(m−1)(m−2)(m−3)/12. Thus no even n≥8 and no odd n≥11 can meet the target.

For n=9 equality requires all outdegrees4 (strict centered convexity, e.g. supporting slope midpoint at4 gives equality only there). The regular locally transitive tournament is unique at each odd n=2m+1: choose vertex v and order its m outneighbors o_i and m inneighbors i_j transitively. An outneighbor o_i must win exactly i arcs into the other shore; the column i_j must receive m−j+1 wins. These row/column sums force the Ferrers matrix (column1 all ones, delete row1 and column1 and iterate). Thus it is the round carousel. At n=9 t₄=36. This argument needs no classification theorem for round tournaments.

Complete finite enumeration at n4..7 gives:
|n|Z|labelled locally transitive hits|unlabelled hits|canonical upper-bit masks|
|---:|---:|---:|---:|---|
|4|0|24|1|4|
|5|1|120|1|12|
|6|3|960|2|280,408|
|7|9|5040|1|1592|
|9|36|9!/9|1|carousel|
Order9 carousel automorphisms are exactly its cyclic rotations: distinct marked vertex determines both transitive shore orders and hence all labels. The n6 masks have automorphism orders1 and3; all other small hits have order1. Therefore **exactly n=4,5,6,7,9** admit locally transitive equality, for n≥4, with the displayed isomorphism census. This is not a claim about all tournaments.

Replay: over every bit mask of C(n,2) upper entries, scan each four-set's sorted internal score vector; forbid (0,2,2,2) or (1,1,1,3) (one-cycle source/sink), count (0,1,2,3). Count orbits independently by marking all n! relabelings of each representative. Both scans agree, all 2²¹ boards included at n7. At n9 use the theoretical balanced bound rather than brute force.

## 2. Exact Gram and cut-variance criterion for regular tournaments
For ANY tournament write c_uv=|N⁺(u)∩N⁺(v)| for each unordered edge. Each transitive four-set has exactly one top pair, hence
t₄(T)=Σ_{u<v} C(c_uv,2).
Also Σ c_uv=Σ_v C(d_v,2) by counting each target's pairs of common predecessors (equivalently use indegrees; total C(d,2) is the same). Now assume n=2m+1 regular so mean μ=(m−1)/2. Completing the square:
t₄ = n m·μ(μ−1)/2 + 1/2 Σ_{u<v}(c_uv−μ)².
Therefore exact equality t₄=Z(2m+1) iff
Σ(c_uv−μ)² = 3m(m²−1)/4.
This is a marked pair-Gram shell, not a crossing drawing theorem. In particular for m odd the minimum lower bound is attained iff all c_uv=μ (doubly regular). When m even, integrality forces Σ deviation²≥n m/4, with equality iff all c_uv∈{floor μ,ceil μ}; existence of such near-regular common-neighbor designs is a separate question.

Let S=A−A^T, G=SS^T. Regularity A1=m1 gives for u≠v, G_uv=4(c_uv−μ)−1. Because deviations sum to zero, Σ G_uv²=16Σ deviation²+n m. The triangle count after switching by independent signs s_i equals C(n,3)/4−Σ_{u<v}G_uv s_u s_v/4 (expand the triangle sign product or use peer Fermat's S6038 exact lemma). Orthogonal sign characters give variance Var_switch C=Σ G_uv²/16. Thus the Guy tangency shell on regular tournaments is EXACTLY
Var_switch C = 3m(m²−1)/4 + n m/16.
This makes the user's tournament-topology and crossing-number relation testable through a different observer, with explicit normalization. It does not say that a tournament on this shell encodes an optimal plane drawing.

## Roots
- [S318 Landau corona](https://github.com/eliottcassidy2000/each-problem/commit/48d407e7cd0e2e665d6fa5b4519955a70fea8045): minimum score energy vs combinatorial admissibility.
- [S317 tie-stall cyclic triangle spectrum](https://github.com/eliottcassidy2000/each-problem/commit/fd34e6fab8a0553ca0c73d5dd7d5c536704464c9): fixed chart and globally balanced class energy differ.
- [S102 regular counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/f38652a12dc9e596c5de2fe01d638678df954490): equal full score-walk tower depends on regularity, while neighborhood triangle signatures separate.
- Peer S6038 Fano cut Gram, S147 square-sum four-cycle Gram and S5952 exceptional source exponents are independent motivations for keeping the literal pair bank and distinguishing shell arithmetic from geometric realization. No proof of Guy's conjecture, LRC, or Chan–Pak.