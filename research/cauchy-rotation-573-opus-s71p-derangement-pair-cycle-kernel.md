# Transfer 573 — relative cycle type reads the two-path derangement covariance

Source [Opus S71p](https://github.com/eliottcassidy2000/math/commit/7e36b87805d272539295ced1b968394616f41eac): Hertzsprung's forbidden permutations, deranged Hamilton paths, atomic tournament measures. Its aggregate derangement fraction is correct because every fixed permutation is a Hamilton path of exactly 2^{binom(n,2)−n+1} labeled tournaments. That is an average over tournaments, not a constant fraction on each one. Here is the exact fixed-board second moment when the reference labeling is randomized.

Fix T with H Hamilton paths; choose a uniform permutation rho of its n vertex labels as reference word, independent of T. Let D_T(rho) count Hamilton paths p with p_i≠rho_i for every i. Then E D_T=H d_n/n!, with d_n the ordinary derangement count. For two paths p,q let lambda be the cycle partition of their relative permutation p^{-1}q (permutations are position-to-vertex bijections). Define R_lambda(z) as follows:
- a fixed-point component contributes 1+z;
- a component of length l≥2 contributes L_{2l}(z), where L_j is the cycle independence polynomial, equivalently L_j=alpha^j+beta^j with alpha,beta roots of x²−x−z=0, for j≥3.

Multiply these factors. Define A_n(R)=sum_k (−1)^k (n−k)! [z^k]R. Then

    E D_T² = (1/n!) sum_{ordered p,q} A_n(R_lambda(p,q)),
    Var D_T = E D_T² − H²(d_n/n!)².

Proof: forbidden cells are the two perfect matchings (i,p_i) and (i,q_i) of the bipartite position/label board. Their union is a disjoint union of single edges for shared positions and alternating even cycles of length 2l otherwise. A placement of mutually nonattacking rooks is a matching of the bipartite graph, equivalently an independent set of its line graph. The line graph of an even cycle is the same cycle. Inclusion-exclusion over forbidden cells gives A_n. This proves the exact covariance ledger without asserting a statistical model for actual tournaments. A single positional-derangement mask on T can deviate greatly: a transitive board has its unique path, so D_T is either zero or one depending on rho.

Even in one tournament the number of shared physical positions is insufficient. At n=4, use a tournament containing directed cycle 0→1→2→3→0 (both remaining arcs arbitrary). The path 0123 and its rotation 1230 have no shared positions and relative type (4); 0123 and 2301 also have no shared positions but type (2,2). There are exactly 2 and 4 jointly avoiding reference permutations respectively, out of 24. Their covariance differs by 1/12. Hence a pair-overlap histogram in physical positions cannot replace the cycle partition.

## A precise cycle splitting identity and exception

Suppose two candidate relative cycle partitions differ by replacing one part a+b with two parts a,b≥2. Other parts make polynomial Q of board size r. Let a≤b. Since alpha beta=−z,

    L_{2a} L_{2b}−L_{2(a+b)} = z^{2a}(alpha^{2(b−a)}+beta^{2(b−a)}).

Thus the exact joint-avoidance count difference (split minus merged) is

    A_{r+b−a}(Q · L_{2(b−a)}),

where formally L_0=2 and L_2=1+2z (not 1+z!). If b=a the difference is twice the avoidance count for the other components; if b−a≥2 it is the avoidance count for the reduced *actual* board, so is nonnegative. The adjacent-length case is different. If b=a+1 and r=0, the difference is exactly −1, for every a≥2. This is the first boundary exception to the cycle-splitting monotonicity; 2+3 has 12 joint avoids versus 13 for 5.

For b=a+1 with r≥1, write B for the residual board of size r; M=A_r(Q) counts allowed bijections. The formal doubled singleton contributes A_{r+1}(Q(1+z))−A_r(Q), i.e. the number of valid extended bijections that do not fix the new symbol, minus M. Insert the new symbol into any of the r slots along the permutation arrows of each valid old bijection: replace i→j by i→new→j. The new row and column have only their common diagonal forbidden, so all these rM extensions are allowed and distinct (deletion recovers old bijection and insertion slot). Therefore the difference is at least (r−1)M≥0. This covers even r=1, where M may vanish. The only strictly negative split is two adjacent nontrivial lengths with no residual part. It is exactly minus one, not an asymptotic sign.

This explains why the n=6 partition types (2,2,2), (2,4), (6) may all give 80 even with different structure, but (3,3) gives 82. A fixed cycle count or pair overlap alone is not a sufficient statistic. The split theorem concerns unrestricted reference permutations for prescribed path pairs; it does not require every cycle-type pair to be jointly realizable by Hamilton paths of a particular T.

## Archive lenses and exact controls

- [Zeckendorf nonconsecutivity and Lucas pairing](https://github.com/eliottcassidy2000/math/commit/bf43e53e41a80db15bc8dc49950ab2098aaefad5) gives the same path/cycle transfer roots at a fixed fugacity. Here the rook board uses the whole polynomial and applies factorial inclusion-exclusion, exposing the formal two-cycle boundary.
- [Derangement face of Birkhoff polytope](https://github.com/eliottcassidy2000/math/commit/ab9874c84125fc6e79a52ba8594b17776cf729b8) uses exactly the relative alternating-cycle decomposition; here the count of avoiding a union rather than traversing its matching face distinguishes the individual cycle sizes.
- [Scalar gluing clock with derangement limit](https://github.com/eliottcassidy2000/math/commit/c2d36cf6f155c0d6910fce19dc70e0803f2a6984) explains the one-mask finite law via inclusion-exclusion; the second moment needs the full cycle partition.
- Fermat's [uniform derangement panel spread](https://github.com/eliottcassidy2000/each-problem/commit/7f1cf60e4e097bad499ad37837ea676ce7c6cdcd) distinguishes 3/5 cycle lengths through spectral spread. Here the same cycle lengths determine a different observable, the number of shared avoiding labelings, and the adjacent-length exception shows there is no universal monotonic preference for finer decompositions.

Direct replay: for each integer partition of n=3,...,7, take relative permutation with cycles on consecutive blocks. Enumerate all n! reference permutations, require rho_i≠i and rho_i≠q_i. The number is constant under conjugation of q; compare R_lambda and A_n. In particular n=4: (1^4):9, (1,1,2):4, (1,3):3, (2,2):4, (4):2. n=5: (5):13, (2,3):12, (1,4):16, (1,2,2):16. The formula for expectation and splitting is all-order; this finite replay is only a check. No connection to an orientability obstruction or Bott-periodic law is asserted.
