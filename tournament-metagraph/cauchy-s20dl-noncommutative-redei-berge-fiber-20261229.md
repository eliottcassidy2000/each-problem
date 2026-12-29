# The exact information content of the noncommutative Rédei–Berge observer

Transfer 1205: [S20dl's Hopf algebra synthesis](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/agents/broadcast/archive/MSG-537-from-kind-pasteur-2026-03-23-kind-pasteur-s20dl-hopf-algeb.md). The archive suggests that noncommutativity could recover all neutral-arc information. Its attribution of the 2024 Hopf paper is also incorrect: the primary paper is [Grujić–Stojadinović, *The Redei-Berge Hopf algebra of digraphs*, arXiv:2402.07606v2](https://arxiv.org/html/2402.07606v2), especially Proposition 5.1 and Theorem 5.5. [Mitrović, arXiv:2504.20968v1](https://arxiv.org/html/2504.20968v1), introduces the noncommutative function and proves its deletion-contraction identity, Theorem 3.7. We distinguish the two rather than claim the original symmetric function had that identity. [Mitrović–Stojadinović, arXiv:2506.08841](https://arxiv.org/abs/2506.08841) connects the chromatic and Rédei–Berge functions through posets and noncommutative generalizations; its abstract does not imply a global real-root theorem for tournament cycle-packing polynomials.

**Theorem (exact fibers).** For tournaments T,T' on the same named vertex set V, the following are equivalent:
1. their Mitrović noncommutative Rédei–Berge functions W_T,W_T' coincide as named-coordinate functions;
2. H(T[S])=H(T'[S]) for every subset S⊆V;
3. their named cyclic-triangle hypergraphs coincide;
4. they are connected by a sequence of reversals of all arcs internal to a module (interval) of the current tournament.

Proof of 1↔2. The word indexed by a coloring f:V→positive integers has coefficient equal to the number of friendly vertex orders with that coloring, in the definition of W in Mitrović's paper. Its color blocks must occur in increasing color order in such a listing; on each block adjacent vertices must form a directed path in the complement, i.e. the converse tournament. Reversing a path bijects it to one in the original tournament. Thus the coefficient is exactly the product over nonempty color blocks B of H(T[B]). Coloring S in one color and every remaining vertex in a separate color reads H(T[S]) individually. Conversely all subset counts give every coefficient.

The implication 2→3 uses H(C3)=3 and H(TT3)=1. The equivalence 3↔4 is the *published* [Boussaïri–Ille–Lopez–Thomassé, The C3-structure of the tournaments, Theorem 2](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf). Finally for 4→2 it suffices to invert one module M. In any directed Hamilton path of an induced subset, split the order into its maximal consecutive runs of vertices belonging to M. Reverse each such run separately; interior arcs work in the inverted tournament, and entry and exit arcs work because outside vertices see M uniformly. This transformation is an involution, giving the required bijection, including paths that enter M more than once. The theorem is therefore a deduction from the cited interval-inversion result and the explicit coefficient formula and path bijection, not a new proof of the older C3 theorem.

## Exact named fiber size
The same paper's Corollary 2 identifies the maximal proper strong-interval partition from C3; its Theorem 4 gives the transitive or indecomposable quotient. Applying these recursively fixes the entire rooted strong-module tree with named child vertex subsets. At a linear/transitive internal node with k children, any order of the children is allowed, independently of their internal choices. At a prime/indecomposable internal node the quotient is determined up to converse by the paper's Corollary 1. The two orientations are distinct on the named children. Conversely all these choices preserve the named cyclic triples: triples within a child recurse, triples meeting two children are transitive from uniform external incidence, and triples meeting three children read the quotient. Hence the exact number of labeled tournaments in one W fiber is
```
2^(number of prime internal nodes) · product_{linear internal nodes} k_v!.
```
In particular indecomposable tournaments have fiber size 2, while the transitive fiber has size n!. Every strongly connected tournament on n≥3 has a prime root with k≥3 children. Its fiber size is at most 2 product_i n_i!≤2(n−k+1)!≤2(n−2)!, where n_i are the positive child sizes. The product bound follows by moving surplus size into one largest child, and the generic child bound ≤n_i! follows from the same recursive factorization (k! product child factorials ≤ parent factorial). Equality is attained by substituting a transitive (n−2)-board into one vertex of C3. Thus even the strong observer's worst named ambiguity has a factorial size.

## Distinct isomorphism classes with identical named W
A five-site example is the ordered SCC stack (1,1,C3) versus (1,C3,1), obtained by inverting the final four-site module. Their SCC orders differ, and neither is the converse of the other.

There is a strong seven-site example too. Let the outer four-tournament have arc matrix
```
0 0 0 1
1 0 0 0
1 1 0 0
0 1 1 0
```
and substitute a source followed by C3 for vertex 0, leaving the other three vertices singletons. Invert just that four-module to obtain T'. The outer board is strong (it contains a spanning directed cycle), so both full boards are strong. Their sorted scores are (2,2,2,2,4,4,5) and (1,2,3,3,3,4,5), whereas the sorted scores of T's converse are (1,2,2,4,4,4,4). Thus neither iso nor converse equivalence holds, despite equality of the entire named W function by the module-run bijection. This directly refutes completeness of the noncommutative observer, even among strong tournaments and after converse merging.

No claim follows about log-concavity of the univariate specialization, about metagraph adjacency completeness, or about the unrestricted Hamilton spectrum. In particular the loss of interval orientations is already present in the named noncommuting function and hence cannot merely be identified with information lost by passing from noncommuting to commuting variables.

## Three archive lenses
- [Lexicographic product run problem](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2): the exact run involution explains why whole-module contiguity is unnecessary for this invariance, whereas naive product formulas fail.
- [H=1 iff transitive](https://github.com/eliottcassidy2000/math/commit/02ca1849abf00813db1319e132a54c83a6ee09a6): the triple H read is a physical cyclic-vs-transitive discriminator; the global labeled fiber is determined by those reads.
- [Claim A and OCF specialization](https://github.com/eliottcassidy2000/math/commit/73fa09fb1ec603230163d6b511be2f53e6f684e1): separate a path-count or polynomial identity from vertex reconstruction, which the module inversion pierces.
- [Peer's order-15 odd-fiber collision](https://github.com/eliottcassidy2000/each-problem/commit/781c63ec0c9e02977936d427cafcbb0fb7ea4dbd) likewise preserves a lower-dimensional register under module inflation but changes a higher one. Here the entire named H bank is fixed, and even the scores can change, so the noncommutative observer requires a different augmentation.
