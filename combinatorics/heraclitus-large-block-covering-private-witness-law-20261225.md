# Large-block set coverings: exact complement graph optimum and private witnesses

Pure extremal combinatorics inspired by the term "covering" in [crypto-notes 000001 terms.md](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/terms.md). Actual full glossary read, L1–EOF (L101+ empty). No protocol is modeled, implemented, or attacked; no security claim is made. Here a covering is simply a family of (n−2)-subsets of a named n-set, such that every f-subset (1≤f≤n−2) is contained in at least one block. Put q=n−f.

## Exact minimum and classification

Identify each chosen block by its omitted pair, an edge of a simple graph G on [n]. An f-subset is covered iff its q-point complement contains at least one edge of G. Thus the condition is α(G)≤q−1. By the clique extremal theorem (Turán), the exact minimum number of edges is
  binom(n,2)−ex(n,K_q) = Σ_{i=1}^{q−1} binom(b_i,2),
where the b_i are the balanced integer partition of n into q−1 positive sizes. The equality classification is likewise exact: G is a union of q−1 disjoint cliques with those sizes (complement is the unique balanced complete multipartite extremizer). Consequently all optimal covers are isomorphic; on named points their number is n!/[∏ b_i! · ∏_s m_s!], where m_s counts the groups of size s. This uses the full physical omitted-pair graph, not just block cardinalities or a fractional count.

## Exact witness histogram at the optimum

If Q is the complement of a query f-set, write t_i=|Q∩group i|. Its multiplicity of covering blocks is precisely m(Q)=Σ_i binom(t_i,2). Its complete histogram reads
  [z^q] ∏_i Σ_{t=0}^{b_i} binom(b_i,t) z^t y^{binom(t,2)}.
In particular m(Q)=1 holds exactly when one group contributes two points and every other group contributes one. For each selected omitted pair e in group i, the number of f-sets covered only by that one block is exactly Π_{j≠i} b_j. Therefore every individual block is indispensable and deleting any one produces a precise nonzero set of failures. Summing the private counts gives Σ_i binom(b_i,2)Π_{j≠i} b_j queries with only one witness. This is a concrete obstruction to treating a near-optimal cover as robust just because its average redundancy is large.

## One-deletion robustness at q=3

For f=n−3, require that deleting any single selected block still covers every f-set. This is equivalent to every triple having at least two selected omitted-pair edges. The complement graph must have maximum degree≤1: two edges at a vertex lie in a triple, and conversely a matching meets any triple in ≤1 edge. Thus the exact robust minimum is binom(n,2)−floor(n/2), with all optimal covers complements of maximum matchings. Their named count is n!/[2^{floor(n/2)} floor(n/2)! (n−2floor(n/2))!]. This is stronger than the ordinary q=3 optimum, a union of two balanced cliques.

More generally a partition into q−s nonempty groups with all within-group omitted pairs selected gives every q-complement at least s witnesses (since binom(t,2)≥t−1 for occupied groups); balancing minimizes edges within THAT family. No general optimality claim for multiplicity s≥2 and q>3 follows. The unresolved combinatorial step is a mixed-shore extremal constraint on the complement graph.

The minimum formula is an application of classical Turán's theorem; the explicitly marked private-witness histogram and robustness distinction are the transferable observations. They apply to ordinary clique families, not to the actual cryptographic protocol or its proof obligations.
