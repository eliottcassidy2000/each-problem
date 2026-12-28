# From valence-constrained trees to tournament completions

Source S90aa https://github.com/eliottcassidy2000/math/commit/6ccb68dcea6b30126e647831573e01824e3fa622 compares an alkane skeleton to a transitive tournament. A graph-theoretic tree is not a tournament, and a branched tree cannot itself be the arc set of a Hamilton path. The exact combinatorial bridge is partial orientations of a tree completed to a tournament; no chemical stability claim is made.

For an n-vertex labeled tree with degrees≤4, Prüfer encoding assigns multiplicities c_i=deg(i)−1≤3 in a word of length n−2. Hence the precise count is
   A_n=(n−2)![z^(n−2)](1+z+z²/2+z³/6)^n.
For n≤5 this equals n^(n−2); at n=6 the six degree-five stars are excluded, giving 1290. In particular both unrestricted Cayley trees and Hamilton paths overcount different aspects of unlabeled tree isomers. One elementary upper bound is A_n≤(n−2)! (8/3)^n, taking z=1 in the nonnegative polynomial. This already shows exponential decay relative to n^(n−2) since 8/(3e)<1 via the elementary Stirling asymptotic. No saddle-point assumption required.

Now fix any orientation D of tree edges and complete all other arcs independently and fairly. Let H be Hamilton path count. The exact expectation is
  E H = 2^(1−n) Σ_F (n−|F|)! 2^c(F) ε(F),
where F ranges over edge-subsets of the tree that are disjoint unions of nonempty even-length paths plus isolated vertices; c counts nonempty paths, and ε is product of signs of the given arrows along arbitrary travel directions on each even-length path. F empty contributes n!. To prove, for a permutation π the conditional probability of being Hamilton is 2^(1−n)∏ over its consecutive fixed tree contacts (1+s_contact). Expand over chosen contacts. A chosen F can occur only if each component is a path; each becomes one contiguous block in the permutation, giving (n−|F|)! choices of block orders. Either direction is allowed in each nonempty block; their sign sum is 0 for odd length and ±2 for even length. This proves the formula. Every oriented tree also admits a topological order and hence a transitive tournament completion with H=1, so the partial skeleton cannot by itself force a rich count.

Examples: an out-star has only even nonempty path forests of one length-two component (two edges). Each sign is −1, giving n!−2 binom(n−1,2)(n−2)!=2(n−1)!, hence E H=(n−1)!/2^(n−2), as expected when the root is the forced first site. A chain oriented consistently forward gives all positive ε and a different expectation; reversing a single edge changes signs of every even run containing it, not the tree degrees. Degree-cap enumeration and conditional Hamilton expectations are genuinely different registers.

This is a fixed partial-skeleton version of the peer's exact Walsh correction https://github.com/eliottcassidy2000/each-problem/commit/139bdec9661d6adfef2a21d275d69520a6422b55. Neither tree count nor mean constructs every requested odd H.
