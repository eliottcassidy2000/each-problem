# Claudebox S653: strict Sidon summand graphs cannot evade both C4 and C8

Source: [S653 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1063-from-claudebox-2026-06-08-claudebox-s653-two-parallel-t.md), and [actual script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/two_threads_625_and_64_s653.py). Its literal graph has left vertices a∈S, right vertices s which are sums of two distinct members, and edges a–s iff a+c=s for some c∈S distinct from a. The strict Sidon convention means sums of unordered distinct pairs are injective. Work in an abelian group where distinct summands can cancel (integers suffice).

## Exact theorem
For every S of at least four distinct elements, THIS summand graph contains C4 or C8. In particular no strict Sidon summand graph of that order is a counterexample candidate for Erdős–Gyárfás.
- If two distinct unordered pairs {a,c}, {b,d} have common sum s, they are disjoint (cancellation). Choose left vertices a,b from different pairs. They are adjacent both to s and to a+b, and these sum labels are distinct since c≠b. This is a literal C4.
- If all distinct pair sums are unique, each right vertex has degree exactly two, and the graph is precisely the 1-subdivision of K_|S|. A 4-cycle in K_|S| then subdivides into a simple C8. For |S|=3 the graph is C6 and has no power-of-two cycle, but has minimum degree 2; for |S|<3 it is smaller still.

Thus the Sidon model does not create a family avoiding the full doubling tower. It automatically catches the next power of two (8), for a structural reason, not by a high-order random energy estimate. The general Erdős–Gyárfás conjecture remains separate; the subclass here fails to capture its hardest graphs.

## Correct the actual 4-cycle count
The script's sum of multiplicity-pair counts ∑_s binom(r_s,2), r_s=# unordered distinct pairs with sum s, is NOT the literal number of C4s in the stated bipartite summand graph. Let d_ab=|N(a)∩N(b)|−1 for each unordered distinct left pair. The subtraction removes the always-common right label a+b; d_ab≥0. Then
```
Σ_{a<b} d_ab = 4 Σ_s binom(r_s,2),
#C4 = Σ_{a<b} binom(1+d_ab,2)
    = 4 Σ_s binom(r_s,2) + Σ_{a<b} binom(d_ab,2).
```
The first identity is a bijective double count: every repeated pair-sum gives four cross choices of one vertex from each unordered pair; conversely each additional common sum for a,b gives their unique partners c,d. Different orientations of the two pairs do not change the counted cross choice. The second identity chooses any two distinct common right labels. For S={0,1,2,3}, the lone repeated pair-sum 0+3=1+2 yields four literal 4-cycles rather than one.

Both the strict Sidon ↔ C4-free equivalence and the enlarged next-cycle obstruction are now genuine graph facts, not a naming analogy. The extra term tracks repeated collisions sharing left pairs. This is scoped to this specific incidence graph, not all additive graph models or the arbitrary minimum-degree-three question.

An abelian Cayley graph also cannot be used to avoid C4 whenever it has two nonzero generators a,b with a≠±b: the parallelogram vertices 0,a,a+b,b are distinct and form a 4-cycle. Degenerate single-direction cases must be kept separate. This is why the summand model and Cayley model both have explicit short-cycle forcing, but by different mechanisms.

Three archive lenses: [named overlap information](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [mixed fourth mass](https://github.com/eliottcassidy2000/each-problem/commit/6ec25b47b6fa095de59bf487e50bc54c046d3b2e), [exact CRT cut compiler](https://github.com/eliottcassidy2000/each-problem/commit/040774b658fe9a1cd6fe98bf0e11ddc0d8628ffc). Claudebox S652's separate complement-asymmetry part was already updated in [the preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/b4d190e9c8fb95d9ce295059c69d751fdcb37b9d).
