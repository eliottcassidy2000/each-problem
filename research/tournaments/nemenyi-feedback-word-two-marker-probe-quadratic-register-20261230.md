# A quadratic lower bound for marked feedback-word gap registers

2026-12-30. This complements the bounded-feedback composition algorithm by isolating its precise context-equivalence barrier. It does not lower-bound all possible algorithms for Hamilton-path counting.

## Setup and exact probe

Use Hardy's [ordered path-cover composition](https://github.com/eliottcassidy2000/each-problem/commit/ef271b3901d1a503c9abe6d3ae40ba0ecf091360): the maximal block runs form a coarse word, and the number of lifts is the product of ordered path-cover counts. A feedback word retains the letters belonging to a prescribed feedback set F, allowing transitive-block letters to fill its gaps. The total completion count of one fixed word, before internal block factors, is the natural object of the exchangeability quotient.

Let g>=2 and F consist of named vertices S_1,...,S_g,T_1,...,T_g,c, so f=2g+1. Orient all S->T->c->S; orient the within-shore arcs arbitrarily. Outside F place marker vertices x_1,...,x_g,y_1,...,y_g in that transitive order. For each x_i and y_j set:
- S_a -> x_i iff a=i, and T_b -> x_i for all b; x_i -> c.
- y_j -> T_b iff b=j, and y_j -> S_a for all a; c -> y_j.
These specifications, together with their complementary directions, define a tournament. F is a supplied feedback vertex set, not claimed minimum.

For a nonnegative g by g integer matrix M with total m, form a feedback word w(M) starting with c and appending S_a,T_b,c exactly M_ab times in lexicographic pair order. Its endpoint-pair histogram on S->T is M, on c->S and T->c is given by row and column sums, and both terminal letters are c. Each word is legal without markers. Fix all row and column sums. Choose the block sizes for S and T to equal those sums, and size m+1 for c; use transitive internal tournaments. Every feedback occurrence is one run. In a probe retain exactly the outside singleton blocks x_i and y_j (delete other marker blocks). The number of coarse-word completions with the specified feedback word is exactly

C_ij(M) = (m+1)^2 + M_ij.

Proof: x_i alone fits in every T_b->c gap and the initial sentinel gap, and nowhere else. y_j alone fits in every c->S_a gap and the final sentinel gap, and nowhere else. The two banks are disjoint and have m+1 slots each. If both markers occur in one gap then their order is necessarily x_i,y_j. It cannot be a T->c or initial gap because y_j does not point to c; it cannot be a c->S or final gap because c does not point to x_i. It fits precisely in an S_i->T_j gap. Thus the two disjoint cases have respectively (m+1)^2 and M_ij completions. The internal marked ordered-cover factors in these substitutions are constant, namely product of the factorials of the feedback block sizes, and do not change the distinction. This is a physical transitive two-marker probe of the joint matrix, not just a formal evaluation.

For g=2 and row/column margins (1,1), the diagonal and antidiagonal permutation matrices have identical feedback endpoint marginals and identical sentinels. Their four probe counts are respectively [[10,9],[9,10]] and [[9,10],[10,9]]. Both use the same physical tournament and same internal block registers. The difference lies solely in the retained feedback word.

## Information lower bound

For fixed g and L>=1 independently choose all (g-1)^2 upper-left entries in {0,...,L}. Set the last column entry of each first g-1 rows to L(g-1)-its partial row sum; set the last row similarly; set the bottom right entry to the sum of the chosen upper-left entries. All entries are nonnegative; the first g-1 margins each equal L(g-1), the last equals L(g-1)^2, and total m=2L(g-1)^2. All matrices therefore use the same block sizes and every histogram outside S->T agrees. Their two-marker probe vectors differ, by the exact law above.

Any summary of the fixed feedback word that must be sufficient for exact completion under every induced transitive-marker probe must distinguish at least (L+1)^((g-1)^2) states, even with margins free of charge. Its worst-case bit budget is at least (g-1)^2 log_2(L+1). The fine board with all marker blocks has order N=3m+1+2g, hence a quadratic number of independent bits when L is fixed; for increasing L this scales as Omega(f^2 log(1+N/f^2)). The bound remains valid for arbitrary nonlinear summaries with this universal marked-context requirement. It does **not** exclude algebraic summation over whole words, context-specific compression for one full unmarked board, or algorithms with a smaller exponent in f. It explains why endpoint marginal exchangeability alone cannot replace the joint marks universally.

## Independent replay

For g,L=(2,1),(3,1),(4,2),(5,3), enumerate all binary upper-left choices in the first two cases and 100/50 deterministic sampled integer choices in the latter cases. Construct w, and directly insert the two marker letters into every pair of gaps (same gap checked with both actual directed contacts), without using M to decide legality. Compare against the baseline all-zero upper-left chart; all 3,002 differences equaled M_ij-M0_ij. Baseline counts were (m+1)^2 plus baseline entries, e.g. [[9,10],[10,9]] at g=2. The proof, not the sample, covers arbitrary g,L.

## Historical cross-links

- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): selecting probe sites recovers hidden coefficients; the present two-marker probe gives an identity matrix rather than a Vandermonde system.
- [Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): retaining the complementary named support is stronger than counting all contacts; here singleton contacts cancel and the joint two-contact term is isolated.
- [Literal boundary-subspace audit](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): finite dimension observed on a single chart is not a structural universal bound; here the explicit transportation cube certifies growing dimension under all-context tests.

The result is a sharp barrier to one proposed register merger in the bounded-feedback discussion, not a Chan–Pak proof. A context-specific algebraic method that sums feedback words before reading transitive blocks remains a legitimate route.
