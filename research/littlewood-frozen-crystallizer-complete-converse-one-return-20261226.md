# Freezing each flipped edge does not repair preference crystallization: a full-converse family

Archive pass 743/5413; index 479/raw 480, [Kind-Pasteur S116n16](https://github.com/eliottcassidy2000/math/commit/45e81f1ea1cfd74f0bc3c9fa96d0f58baaab09a2), fast and naive crystallizer patch. This changes the original signed-margin rule to absolute margin and freezes each unordered pair after its first flip. If all edges of a remaining directed triangle are frozen the fast engine removes that triangle from its active work list. Its benchmark agrees with the naive implementation but the n=20 average is 190 iterations, exactly all unordered pairs. Agreement between implementations does not certify a transitive result.

## Exact reachable-state model

On a tournament T, a legal step chooses an unfrozen unordered pair whose current arc belongs to a directed triangle, reverses it, and freezes it. A state is the frozen subset F of all unordered pairs; its current tournament is T xor F. Its outgoing choices are exactly cyclic-triangle edge support minus F. This is a finite subset DAG (one new frozen edge per step); terminal states need not have zero cyclic triangles.

**Every legal sequence is realizable as the initial segment of the archived weakest-unfrozen-edge rule with distinct positive weights.** Assign successive desired flips strictly increasing magnitudes, and assign all unlisted edges larger magnitudes. At a scheduled step, every previously smaller edge is frozen; the scheduled edge is eligible and has smaller weight than every other eligible edge. If the sequence ends at a terminal state, it is the entire greedy execution. Distinct weights can be integers; multiplying by two allows these exact signed majority margins to be obtained by the full-ranking pair gadget from [pass740](https://github.com/eliottcassidy2000/each-problem/commit/f62026fc5c1c7528363d9d09f0c9905c7120369b). Thus searching the subset DAG exhausts all possible greedy terminal outputs over strict weight orders without enumerating M! permutations.

## All-edge reversal, already on the one-return family

Let T_n have forward order 0<1<...<n−1 except for the single arc (n−1)→0. It is strongly connected and has minimum feedback arc number one. Exactly n−2 cyclic triangles contain that return edge.

**Theorem.** For every n≥5, T_n has a legal frozen sequence that reverses all M=binom(n,2) arcs exactly once. Hence distinct absolute margins can force the archived algorithm to stop at T_n^op, still with exactly n−2 cyclic triangles. Both the final triangle count and actual Hamilton path count are identical to the starting values, but every named arc differs. The bound M on the number of iterations is attained even when the optimal unweighted ranking repair costs one.

Base n=5. Use the following unordered pairs in sequence; underneath is one third vertex witnessing a cyclic triangle *before* each flip:
```
pairs:    03 14 01 04 12 23 02 34 13 24
witness:   4  0  3  2  4  0  1  1  2  3
```
All ten distinct edges have now been reversed.

**Duplication lemma (general tournament).** Suppose T has an all-edge frozen reversal sequence and vertex u is replaced by twins u0,u1, with u0→u1 and identical outside contacts as u. The larger tournament has an all-edge sequence:
* At each old step not incident with u, reverse its single corresponding edge. Any witnessing third vertex u can be replaced by either copy.
* At an old step incident with u and v, reverse both corresponding cross edges one at a time. Both remain eligible before their own reversal since the old third witness is outside the pair and its incident blocks have not been changed in this old step.
* At the **first** old step incident with u, insert the internal flip between the two cross flips. If current old arc is u→v, reverse u0→v first. Now v→u0→u1→v is a directed triangle, so reverse u0→u1, then reverse u1→v. If old arc is v→u, reverse v→u1 first, creating u0→u1→v→u0; flip the internal edge and then v→u0.
At every completed old step the outside blocks agree with the corresponding old tournament state; internal edge orientation does not affect old-witness triangles. Every new unordered pair has been flipped exactly once. This proves the lemma.

In T_n, duplicate any interior vertex in its forward position, yielding T_(n+1). Applying the lemma to the base proves the theorem for all n≥5. Nothing requires a new search at larger n.

Even choosing all integer magnitude weights w_e=M+rank(e) in [M+1,2M] realizes the all-edge sequence: the paid disagreement cost at the stalled converse is M(3M+1)/2, whereas the original tournament could be made transitive by changing just its original return edge of cost ≤2M. If one then repairs the converse by flipping its return edge, the resulting valid transitive ranking is the *reverse* linear order and disagrees with every original edge except the original return. Its loss is at least M(3M+1)/2−2M, so the ratio to the optimum is ≥(3M−3)/4. This last comparison concerns a specified feasible postrepair, not the stalled output being a valid ranking. The pathology does not require huge disparity of input margins.

## Sharp first failure and fast-heap interpretation

Complete subset-DAG census at n=3,4,5, with bit 1 reversing a lexicographically ordered pair from the forward tournament:
```
n   reachable (initial, frozen subset) states       max terminal flips
3                       14                                    1
4                      760                                    4
5                  393,272                                   10
```
Every terminal state at n≤4 is transitive. At n=5 there are terminal states with one to five directed triangles. All 544 strong labeled 5-tournaments admit the full-reversal endpoint (240 with 3 residual cycles, 280 with 4, 24 with 5). This agrees with the 544 strong 5-tournament count; a nonstrong tournament cannot reverse every pair because the arcs between initial strong components can never belong to a directed triangle before the first attempted cross-component flip. The finite census proves 5 is the *first* nontransitive termination size, in contrast to the signed, nonfrozen rule's first oscillation at 4.

No equivalent implementation can escape this counterexample without changing the rule. The fast heap may skip a frozen-only cycle, which is correct for finding eligible arcs, not for declaring acyclicity. In the benchmark, two algorithms with 190 flips on 20 vertices necessarily return the full converse, since each edge is reversed at most once. Unless the source was transitive (in which case no flips would occur), the result is cyclic. A comparison of final cycle counts between two such implementations can pass while both fail to rank.

## Replays

For n≤5 precompute cy(s), the bitwise union of cyclic triple edge masks of tournament mask s, and ct(s), their count. Iterate all initial masks m. Mark reachable[0]=true and scan frozen masks f in increasing numerical order; for each reachable f mark f|b for every single bit b in cy(m xor f)&~f. If no b, record ct(m xor f) and popcount(f). Total counts above. The all-flip witness sequences generated by the duplication rule were checked literally at every n=5,...,100, 166,640 flips in all, each with an extant directed triangle and no repeated pair. At n=5 the first sequence and witnesses are displayed explicitly. The infinite assertion follows from the lemma rather than these finite checks.

Three archive connections:
* [One-return cycle-floor scaffold THM-4866](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-4866-single-cycle-floor-bottom-band-uniquely-hamiltonian-one-arc-lorentzian-joins-and-crevasses.md) makes the initial feedback budget one; the local greedy rule pays every arc instead.
* [Fourteen-phase legal flip distance](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/weil-erdos151-fourteen-phase-packet-exact-legal-flip-distance.md) tracks actual legal moves under freezing; the present process expands a certified witness rather than assuming all cube paths work.
* [Converse transport of filtered codes](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/05-knowledge/results/session263_spin_flip_20261111/converse/FILTERED_CODES.md) distinguishes a named converse from quotient-level equal evidence. Here T and T^op have the same unmarked triangle/Hamilton counts but distance M.

Prior [signed-rule oscillator proof](https://github.com/eliottcassidy2000/each-problem/commit/f62026fc5c1c7528363d9d09f0c9905c7120369b) recommends the score-potential gate d(u)≤d(v), which provably terminates at a transitive tournament but does not guarantee minimum vote disagreement. One must not freeze its moves if the aim is universal score-gated completion. The next question is whether *all strong tournaments* n≥5 admit an all-edge legal reversal sequence (proved here only on the one-return family and by full n=5 census). This is a problem about marked single-arc cycles, not proof of Chan–Pak or a solution of a general consensus objective.
