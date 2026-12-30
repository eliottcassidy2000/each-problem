# S81: the lazy-caterer free-arc conjecture fails at 22

Source: https://github.com/eliottcassidy2000/math/commit/5f33595c46d69dabc2e91dac2b89bc3e1f8e4bd6. HYP-3798 proposes kappa(n)=1+binom(n-2,2) for the smallest dimension of a subcube meeting every tournament isomorphism class. Equivalently it proposes 2n-4 as the largest universal number of fixed directed arcs.

A partial oriented graph P on n named vertices is universal here iff it embeds as a spanning arc-subgraph into every n-tournament. Its unspecified pairs are free; this is exactly the subcube property.

## Recursive universal pattern

Let P_a and P_b be universal on a and b vertices, a=floor((n-1)/2), b=n-1-a. Place a new root with arcs out to all a vertices in the first block. Impose the two internal patterns but no other edges. Every tournament on n vertices has some vertex of outdegree at least (n-1)/2. Choose a of its outneighbors, place P_a there and P_b on the rest. Thus the construction is universal and fixes a+|E(P_a)|+|E(P_b)| edges. Disjoint union of universal patterns also works.

The archived four-vertex pattern with fixed arcs (0,2),(3,0),(2,1),(3,1) is universal (four fixed edges). The archived five-vertex pattern with fixed arcs (0,3),(0,4),(1,3),(4,1),(3,2),(4,2) is universal (six fixed edges). Independent exhaustive replay: for each of the 64 and 1024 labeled tournaments respectively, minimize its bit word over all vertex permutations, then compare the set of all canonical words with those respecting the pattern. Sizes exactly 4/4 and 12/12. This is sufficient; no claim of optimality is needed.

Build P_10 with root, P_4 and P_5: 4+4+6=14 fixed arcs. Build P_11 with root and two P_5: 5+6+6=17. Build P_22 with root, P_10 and P_11: 10+14+17=41. Consequently kappa(22)<=231-41=190, strictly less than the proposed 1+binom(20,2)=191. Neither a census at 22 nor a classification of exact kappa(22) is needed. This does not assert 22 is the first failure.

## All-order scale

Even starting with only singleton patterns and iterating balanced roots gives at least (n/2) log_2 n-O(n) universal fixed arcs. At depth l of the recursive splitting, at most 2^l roots exist, and at least n-(2^l-1) vertices remain in their blocks. Each block of size t contributes floor((t-1)/2)>=t/2-1 (empty blocks only improve this lower bound), so the total is at least n/2-O(2^l). Sum through floor(log_2 n)-1 levels. This is a literal universal construction independent of the tournament, with embeddings varying by tournament.

Conversely, if F arcs are fixed in a universal pattern then every labeled tournament is a relabeling of one of the 2^(binom(n,2)-F) completions. Counting gives 2^F<=n! and hence F<=log_2(n!). The true fixed-arc saving is therefore Theta(n log n), not linear. The remaining factor-two gap between the leading constants 1/2 and 1 is the open asymptotic question. Neither recursive construction nor counting proves an exact flip-rank formula; neither forces the fixed graph to include a Hamiltonian path with a prescribed labeling.

The root-component decomposition is related to the ordered SCC register, but the two blocks here are literal subsets selected using a maximum outdegree, not SCCs. The result concerns A000568 orbit coverage, not Hamilton counts or Chan-Pak.
