# S272: exact marked-edit transport and sharp boundary obstruction

Transfer 1319, index 1055. [Pinned S272](https://github.com/eliottcassidy2000/math/commit/989259693ba4f75c8790a6bc978e7319b1981836) is a merge-conflicted archive with two versions. The clear one defines inner flips versus wiring flips with two fixed boundary labels and reports single-edge redundancy. This is exact by relabeling, but does not extend to a coherent sequence with one fixed boundary.

## Named word transport theorem

Fix a physical edit word W (an ordered list of unordered arc labels, repetitions allowed) and its support graph F, with v nonisolated vertices. For a uniformly random two-label boundary B⊂[n], every edit of W is inner iff B misses the support of F, giving exact probability
```
binom(n−v,2)/binom(n,2).
```
Every edit is wiring iff B is a size-two vertex cover of F, giving probability
```
#{B: |B|=2, B a vertex cover of F}/binom(n,2).
```
These are also proportions of all global relabelings transporting the fixed word to the designated inner/wiring rails. For a single arc the two probabilities sum to1, and each is positive when n≥4. Consequently every single metagraph arc, including each neutral-loop type, is represented in both rail families: any two vertex-pair labels lie in one S_n orbit. Moreover the neutral fraction per physical edge label is exactly the same, by this action, in any relabel-invariant weighted collection of tournaments. No simulation required.

For an arbitrary word, assigning a nonnegative weight w_ij equal to its number of appearances, the precise number of wiring steps for B={i,j} is deg_w(i)+deg_w(j)−w_ij. This supplies the full two-boundary read without forgetting repeated occurrences. A three-edge matching cannot be transported to wiring by any single relabeling; a word with support on n−1 labels cannot be transported to two-label inner. One may of course choose a new relabeling at each step of an unmarked quotient walk; these coherent-word obstructions do not restrict that looser representation.

## Exact transitive–regular boundary threshold

Let n=2m+1 odd (n≥3), start from a transitive labeled tournament, and retain the boundary B through the entire edit sequence. Allow only wiring flips, i.e. arcs incident with at least one member of B. Then some regular tournament is reachable iff |B|≥m. For necessity, the unmarked vertices induce a transitive tournament throughout. If their number is l=n−|B|, its first vertex has internal outdegree l−1 (or the last internal indegree l−1), which cannot exceed regular degree m. Hence l≤m+1, or |B|≥m. For sufficiency, any transitive induced block of size≤m+1 can be placed on consecutive sites of the regular cyclic interval tournament of order2m+1, in its original order. That regular tournament agrees with the start on every unmarked pair, so reversing exactly the differing wiring edges realizes it. This proves sharpness, for every choice B of adequate size.

For the dual inner-only rule, all arcs incident with B are frozen. Thus every boundary vertex's entire score is fixed at its starting value. A transitive tournament has only one vertex with score m. Consequently an inner-only path to regular is possible iff B is empty or is precisely the singleton middle-score vertex. Sufficiency for the singleton follows from the Ferrers repair of [S269](https://github.com/eliottcassidy2000/proven-conjectures/commit/fd3edd94d1af83e2bd1135e3dfce85e645d9b744), which only flips between the upper/lower shores and preserves all middle-vertex arcs.

In particular the exact two-mark inner rail never reaches regular from transitive, and the exact two-mark wiring rail cannot do so for odd n≥7, despite each individual unmarked metagraph edge belonging to both rails. This is an all-order reachability obstruction and not an assertion about shortest paths with marks reset.

The archive's observed identical neutral fractions are therefore correct if the same relabel-invariant physical sampling is used, but they cannot establish a quotient path-lift theorem. The two displayed versions of the source quote different neutral percentages, potentially because one uses a different observer; we do not infer their equivalence.

Three archive lenses: [marked reversal adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a), [physical disjoint-pair onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The [neutral component subgroup theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/fcd874f82dff350094038c1ae85364297be689fe) keeps the actual labels through a path; the present theorem distinguishes one marked path from its sequence of isomorphism classes.
