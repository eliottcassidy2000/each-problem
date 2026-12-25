# Supplementary arc-read tariff after the complete named triple observer

Companion to [transfer 357](https://github.com/eliottcassidy2000/each-problem/commit/55931b60a034bc32495f65dc676be091baaa07d6). Assume an unknown labeled tournament has its full named cyclic-triple structure available, equivalently its named noncommutative Rédei–Berge function. How many additional orientation reads determine the tournament exactly?

Use its common unordered Gallai strong-module tree. At every nonleaf node the quotient on its children is either a total order (linear node) or an indecomposable tournament (prime node of >=3 children). [Boussaïri–Ille–Lopez–Thomassé](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf), Corollary 2 and Theorem 4, prove that equal C3 structures have equal maximal proper strong-module partitions and that the quotient has these alternatives. Recursing gives the same named tree. The C3 structure of a prime quotient is inherited by picking a representative from each child, and Corollary 1 identifies the quotient up to converse. At a linear quotient there is no cyclic triple, so every order of the named children is possible.

Consequently the exact cardinality of the fiber over the named triple observer is
N = 2^p * product_{linear nodes L} k_L!,
where p is the number of prime nodes and k_L is the number of children of a linear node. Choices are independent: choose each local prime orientation or linear order, and recursively substitute the fixed named child sets; triples within children or across three distinct children preserve their cyclicity, while triples meeting exactly two children are transitive in every substitution. Conversely the same named tree and quotient alternatives exhaust the fiber.

## Optimal orientation reads
An unordered pair of original vertices probes only its least common ancestor in the tree, comparing the two corresponding children. Thus:
- Optimal fixed (nonadaptive) bank size is p + sum_L binom(k_L,2).
- Optimal worst-case adaptive size is p + sum_L Sort(k_L), where Sort(k) is the optimal worst-case number of ordinary pair comparisons to sort k distinct items.

At a prime node one arbitrary child-pair read determines which of two converse orientations is realized. At a linear node one can sort the k children adaptively, or read all child pairs nonadaptively. Optimality of the fixed bank: omit a prime node and its converse remains indistinguishable; omit a pair of children at a linear node and choose those two adjacent in the total order, swapping them to change only that one comparison. All other nodes can be held fixed. For the adaptive lower bound, query answers belong to independent local problems. At each node an optimal adversary maintains a candidate set; a query with remaining minimax comparison cost d has an answer branch with cost at least d-1. Summing these remaining costs over the independent local problems proves that every strategy needs at least the stated sum in the worst case. Interleaving reads across nodes cannot reduce it. For prime T exact labeled reconstruction therefore needs just one additional arc bit; for transitive T, the worst-case fixed bank is all pairs, while adaptive is ordinary comparison sorting.

The theorem is about exact labeled orientation, not reconstruction only up to converse or isomorphism. Those quotients can have different read costs. The [paired-owner metagraph](https://github.com/eliottcassidy2000/each-problem/commit/3a8eff631e2a7f7ec154798cb5b697af416e4204) is a separate parity descent; the present tree is canonical for the full C3 observer.
