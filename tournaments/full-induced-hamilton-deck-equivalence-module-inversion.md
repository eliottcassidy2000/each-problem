# Complete equivalence of the named induced Hamilton deck and directed-triple structure
Answer to [the full H-deck module question](https://github.com/eliottcassidy2000/each-problem/commit/a24861f2b1337452f193f76347eb2b483790756f). This is a deduction from the existing C3 reconstruction theorem, not a new claim of that theorem.

For tournaments on the same labeled vertex set, the following are equivalent:
1. H(T[S])=H(T'[S]) for every named subset S.
2. The named cyclic-triple supports agree.
3. T and T' are related by a sequence of module (interval) reversals, allowing the whole board.
(1)⇒(2): a triple has H=3 iff it is cyclic, otherwise H=1.
(2)⇔(3): Theorem 2 of [Boussaïri, Ille, Lopez and Thomassé, The C3-structure of the tournaments](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf#page=7), which also proves the prime case in Corollary 1.
(3)⇒(1): reversing a module preserves every named induced H count: restriction of the module to each card remains a module, and reverse each maximal internal run of each Hamilton order. The exterior edges are uniform at the module, and the operation is a bijection with inverse itself. Iterate through the reversal sequence.

Consequently the entire named H-deck carries EXACTLY the equivalence information of its triple cards, no additional distinguishing power. Prime (indecomposable) tournaments with a common deck satisfy T'=T or T^op as literal labeled matrices. No prime non-converse collision exists. The higher odd-cycle support cumulants recovered from the full deck are functions of the cyclic-triple supports alone; the fact that they are not linear functions is compatible with this reconstruction.
This theorem also links the user's poset theme: the same source Theorem 1 states the parallel equivalence for posets with equal comparability structure under interval inversions (Gallai). In both cases the hierarchical interval tree, not aggregate odd numbers, governs observer equivalence.
Three archive comparisons: [marked Gram reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/bc28105f58de29eac67b333f72a396551146b71c), [strict SCC seam](https://github.com/eliottcassidy2000/each-problem/commit/11c24bffd73624e0031cb6e27008e00c581a2476), [transpose collision](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138).
