# Noisy supplemental orientation banks after the named triangle observer

Start with the [named Rédei–Berge equivalence](https://github.com/eliottcassidy2000/each-problem/commit/55931b60a034bc32495f65dc676be091baaa07d6) and the strong-module factorization of the triangle-observer fiber. The latter follows from [Boussaïri–Ille–Lopez–Thomassé, The C3-structure of the tournaments](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf): same named cyclic triples exactly allow interval inversions; the strong-module tree is invariant. At each prime quotient there are two possibilities (opposite orientations); at each transitive quotient the k named children have arbitrary total order, independently across all internal nodes. An arc read belongs to the least common ancestor of its two leaves. It either reads one prime-node bit (with a known polarity), or compares two named children of a transitive node.

Fix an integer e≥0 and allow at most e adversarial lies in individual arc answers. The triangle observer itself is assumed exact.

## Exact fixed budget, including no physical reread

Let b be the number of prime nodes and k_v the child counts at transitive nodes. The optimal fixed bank has length
    (2e+1)(b+Σ_v binom(k_v,2)).
For each prime node one must have 2e+1 reads hosted there: reversing just that quotient gives a pair of possible inputs differing at exactly those reads. For each pair of children of each transitive node one must have 2e+1 reads across that pair: put the pair adjacent, then their swap changes no other registered comparison. Two answer strings at Hamming distance ≤2e have intersecting radius-e corruption balls, proving necessity. Conversely majority independently in each class exactly recovers all prime orientations and all child comparisons. This reaches the bound.

If rereads of a physical arc are forbidden, the same budget is attainable iff both conditions hold: each prime node has at least 2e+1 physical cross-child arcs in total, and each unordered pair of children at each transitive node has product of child sizes at least 2e+1. If either fails the cited pair of boards differs on at most 2e physical arcs overall, so even adaptive reading of every available arc cannot guarantee reconstruction. Arc classes at different nodes are disjoint.

## Sharp adaptive budget in the all-prime fiber

When all internal nodes are prime and b≥1, the adaptive budget is exactly (e+1)b+e. The local bits are arbitrary and independent. Read each until some answer value has appeared e+1 times. Total reads are (e+1)b plus the sum of minority answers, at most e. The same scheme uses no physical reread when the capacities above permit it. The empty fiber of bits needs zero reads.

For the lower bound, consider any all-truthful transcript. It must query every bit at least e+1 times or the vector with that bit toggled could fit the same transcript with at most e lies. Stop just before the last bit to reach e+1 answers receives that answer. This prefix has length at least (e+1)(b−1)+e. Now give the opposite value on the next e reads of that bit, giving truthful answers elsewhere. Until an additional read of the marked bit, the original vector and the toggled vector are both consistent with at most e lies. Hence the total length is at least (e+1)(b−1)+e+(e+1)=(e+1)b+e. For e=0 this is simply b. The result does not solve adaptive comparison sorting with lies on transitive quotients, or assume that an adversarial lie budget can be charged independently to every node.

Three archive comparisons:
* [Case B edge fixing](https://github.com/eliottcassidy2000/math/commit/c0d053e29c8a41500ea78b871ff6015055d89f33) retains the actual exceptional arc, as in the adjacent-child swap lower witness.
* [Pair-XOR tariffs](https://github.com/eliottcassidy2000/math/commit/07e0f624c04abd0c51c16d971c55a2b7fc5e1c68) allow pooled linear queries; the present tariff assumes a single physical orientation per answer and cannot borrow their savings.
* [Sparse carousel repair](https://github.com/eliottcassidy2000/math/commit/3f76ac17a902764040df64505a61fe71f285c75c) tracks physical sites inside a lexicographic inflation. Here the product of child sizes is literally the available no-reread redundancy.
