# S292: exact random port uniqueness, not merely a union bound

Source [S292 colored modular fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session292_triple_bridges_20261113/triples/COLORED_FIBERS.md). Use the inherited theorem that the relative labelled cyclic-triple/boundary fiber equals 2^(monochromatic prime nodes) times the factorials of pure equal-color consecutive linear runs. Independent uniform k ports give q=2^k equally likely colors. We turn its random union bound into an exact all-order product.

Let L be the number of adjacent singleton-child pairs at all linear nodes (sum over all consecutive singleton runs of length a of a−1). Let P be the multiset of arities r of terminal prime nodes, i.e. every child a singleton. Then
    Pr(singleton boundary fiber)=(1−1/q)^L prod_(r in P)(1−q^(1−r)).
Equivalently multiplying by q^n gives the EXACT number of designed q-colorings that work (q=2 includes the one-port designs).

Proof by bottom-up induction: any nontrivial subtree having singleton fiber is necessarily mixed, since an entirely monochromatic nontrivial tree has an allowed reversal or permutation. Conditional on all children having singleton fibers, every nonsingleton child is therefore mixed. At a prime node with a nonsingleton child, unique fiber is automatic; a terminal prime needs all its singleton colors not simultaneously equal, probability 1−q^(1−r). At a linear node, nonsingleton children are barriers, so only adjacent singleton colors must differ. A run of a singletons succeeds with probability (1−1/q)^(a−1). These local required events depend on disjoint leaf sets (singleton runs and terminal prime leaf sets) and the adjacent equalities within each path have the stated product law. All other vertices are unrestricted. This proves necessity and sufficiency simultaneously; no independence of *all* potential monochromatic events is claimed.

Sharp extremum. For q>=2 and r>=3, 1−q^(1−r)>(1−1/q)^(r−1). Also L+sum_(r in P)(r−1)<=sum_all_nodes(arity−1)=n−1. Thus the transitive tournament is the worst random marking instance EXACTLY, with probability (1−1/q)^(n−1), not just the asymptotic scale. Equality for n>=2 forces every internal node linear with all its arity budget spent on adjacent singleton pairs; hence the tree is a single linear root with singleton children (canonical modular decomposition flattens consecutive linear nodes). This is distinct from worst unmarked automorphism group or H.

For q→∞, log success =
    −L/q − sum_(r in P) q^(1−r) + O(L/q² + sum_(r in P) q^(2−2r)).
Hence the weakest terminal supports, not the number of all prime nodes, determine the random mark threshold. For a pure C3 tower on n=3^d leaves (d>=1), exactly n/3 bottom prime nodes matter:
    success=(1−q^(−2))^(n/3).
The sharp scale halves from log2 n ports for transitive to (1/2)log2 n for symmetric ternary towers. If n/q²→lambda, this tends exp(−lambda/3). In fact log2 F_boundary converges in distribution to Poisson(lambda/3) in this regime: the bottom triple monochromacy events are independent, while the union bound for all upper monochromatic prime nodes (support >=9) is at most n q^(−8)=o(1). Thus the limiting fiber itself takes values 2^j, with explicit Poisson mass. No linear nodes occur in this example.

Checks: literal bottom-up color enumeration on seven named canonical-form trees (single leaf, linear triple, prime triple, linear/prime mixtures with 5,6,8 leaves), for q=2,3,4, 80,047 color assignments. For the tree with two terminal C3s and one singleton adjacency on eight leaves, counts of good colorings are 72,3456,43200. These match q^8(1−1/q)(1−1/q²)^2. This tests the tree grammar, not fresh tournament isomorphism enumeration.

Crosswalk: S271 twin-module rarity, S284 independent random births and S273 Poisson cycle detection. Kaczynski's S15 shared freeze coin explains why arbitrary overlapping events should not be multiplied; pruning the modular tree to disjoint terminal conditions here makes the product valid. The result concerns relative labeled observer fibers, not constructing new Hamilton counts, and Chan–Pak remains OPEN.
