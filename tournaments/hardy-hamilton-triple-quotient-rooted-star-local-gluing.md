# The Hamilton subset deck is a cyclic-triple quotient; exact rooted-star gluing and probe price

Archive transfer S71x [source](https://github.com/eliottcassidy2000/math/commit/51bf4e9c6e498d653c472d5b32c903429fb80656), 2026-12-29. The source's scalar H restriction/sheaf was not a well-defined map. Here a real quotient presheaf and explicit local gluing failures repair the idea. The specific rooted-star formulas below are derived independently. This is not a Langlands or path-homology identification.

## 1. Exact quotient and the universal triple observer

For a tournament T on a named set V let h_T(S)=H(T[S]) for every S subset V (empty count 1). Let C3(T) be its named cyclic-triple hypergraph. The following equivalence is a consequence of the established result of Boussaïri–Ille–Lopez–Thomassé, [The C3-structure of the tournaments, Discrete Mathematics 277 (2004), Theorem 2](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf): equal cyclic-triple hypergraphs on the same named vertices are exactly tournaments related by reversals of intervals (modules/clans). This paper is the source of that structural theorem, not a new result here.

**Deduction.** The complete named Hamilton subset deck is equivalent to the named cyclic-triple register. One way is immediate: on a triple H=3 iff cyclic, otherwise H=1. Conversely reverse all internal arcs of a module M. Reverse each maximal consecutive run of M-vertices in a directed Hamilton path on any subset S. Internal edges become correct and cross-arcs stay correct because each exterior vertex has uniform adjacency to M. This is an involutive bijection of paths between the two orientations. The same proof works for directed simple cycles on any named support, with cyclic runs (if all sites lie inside M reverse the entire cycle). Thus every named cycle multiplicity is fixed as well, and the cited interval-inversion theorem gives the assertion. H restricted to scalar values does not itself restrict, while the entire subset deck does.

If a known named triple hypergraph is realized by a prime tournament (no proper nontrivial module), the cited paper's Corollary 1 says its only labeled realizations are T and its converse. One original-orientation edge decides which. More generally the strong interval decomposition is common to all realizations, by that paper's Corollary 2 recursively on nodes. This gives the exact number of labeled orientations, product of d! over total-order quotient nodes of arity d and 2 over prime quotient nodes. At each total-order node every permutation of its named children is possible; at each prime node precisely two opposite orientations. Choosing them recursively leaves the triple hypergraph unchanged (a triple meeting two children cannot cycle; a triple meeting three has the quotient type). Independence of these choices also yields the exact minimum nonadaptive original-arc probe count with the triple hypergraph known:
```
sum_(total-order nodes) binom(d,2) + number of prime nodes.
```
Indeed any physical comparison reads just one child-pair at its lowest common ancestor. At a total-order node an unqueried child-pair can be adjacent in an admissible order and swapped without altering any other comparison. At a prime node at least one comparison is needed to distinguish the opposite orientations, and one is enough. This is worst-case fixed-probe recovery, not a bound on adaptive comparison sorting.

If instead the complete triple hypergraph is unknown and only named triple H queries are allowed, binom(n,3) queries are necessary in the worst case even adaptively: on the all-transitive answer transcript, any unqueried triple can be made the sole cyclic one by taking an ordinal sum of that cyclic triangle and a transitive complement. Thus every triple must be read on this transcript. All triples suffice by the equivalence above. This is not a claim about queries on arbitrary larger subsets or computational complexity of realization.

The archived scalar deletion map fails already on order five: let masks use lexicographic unordered pairs and bit1 mean smaller->larger. Masks 8 and 10 have H=9 but respective sorted vertex-deletion decks (1,1,5,5,5) and (1,3,3,5,5). Enumeration agrees through order six with the triple implication (2,11,208,8563 distinct quadruple/3-hypergraph registers at n=3,4,5,6; respectively). The counts are named hypergraphs, not unlabeled tournaments.

## 2. Rooted-star hypergraph realizability and exact local obstruction radius

Suppose every desired cyclic triple contains a given root r. Let G be the ordinary graph on V-r with edge ab iff rab is desired cyclic. Removing r leaves a transitive tournament, hence a total order. Write A for vertices r beats and B for those that beat r. Then G has exactly the pairs a in A before b in B. Hence its nonisolated part is a bipartite chain graph: on each shore neighborhoods are linearly nested. In particular all its nonisolated vertices are in one connected component (nested nonempty neighborhoods on one shore share an extreme neighbor).

Conversely a chain graph is realized by placing its nonempty A-neighborhood classes in decreasing order of neighborhoods, and its B-classes in the intervening order determined by adjacency, so the resulting word is A1 B1 A2 B2 ... Aq Bq with each block nonempty. Edges are exactly A_i to B_j with i<=j. Isolates can be B before every active site or A after every active site; every such placement yields the desired rooted-star hypergraph. Thus this characterization is exact and constructive.

Equivalently G has no induced K3, 2K2, or C5. Necessity: a chain graph is bipartite and has no induced 2K2, while C5 is not bipartite. Sufficiency: any nonbipartite graph has a shortest odd cycle, necessarily chordless; cycles of odd length >=7 contain induced 2K2, so excluding the three listed graphs makes it bipartite and 2K2-free, hence chain.

This gives an exact *six-site locality threshold* for the rooted-star subfamily. The five-site bowtie rab and rcd is unrealizable but all four-site restrictions are realizable (its link is 2K2). More sharply the six-site star over a C5 link is unrealizable, yet ALL five-site restrictions are realized: deleting a link vertex leaves P4, a chain graph, deleting r leaves no triples. All rooted-star hypergraphs whose at-most-six-site restrictions realize are realized, precisely because the three forbidden link patterns have at most five sites. This is a specific local gluing failure of cyclic-triple data, not a general obstruction classification for every 3-hypergraph. For the general recognition problem, see the established [2018 modular-decomposition work](https://arxiv.org/abs/1805.04607) and the [2026 recognition preprint](https://arxiv.org/abs/2612.22553); their full algorithms are not needed for the star proof.

## 3. Rooted-star fiber size, matching classes, and Fubini numbers

Let N=n-1, with z isolated link vertices, and active component with nonempty alternating block sizes a_i,b_i. The connected bipartition is unique up to interchange. Each shore is ordered by neighborhood inclusion; the tied-neighborhood vertices form freely permutable classes. Isolates have arbitrary placement before/after the active component, and orders within each prefix/suffix. Summing their choices gives sum_(j=0)^z binom(z,j) j!(z-j)!=(z+1)!. Therefore for G nonempty its total number of named tournament realizations is
```
2 (z+1)! product_(i=1)^q a_i! b_i!.
```
For G empty it is n!, all total orders. This also follows by treating the active component plus r as one block for the outside total order. The exact nonadaptive original-arc restoration budget here is
```
1 + binom(z+1,2) + sum_i [binom(a_i,2)+binom(b_i,2)],
```
or binom(n,2) for empty link. The first mark fixes one nonzero link edge's orientation (and hence all active block directions), the second sorts the z isolates and core block by their pair comparisons, and within each tied-neighborhood class every pair comparison is necessary by the adjacent swap argument. A comparison of an isolate with any core site reads only the same isolate/core quotient comparison, so no cross-comparison evades this lower bound.

The number g_N of realizable named link graphs (not tournaments) is exactly half the ordered Bell number plus one half. To count them as labeled structures, allow isolated vertices (factor e^x) and choose a nonempty ordered sequence A1,B1,...,Aq,Bq of labeled nonempty blocks, divided by 2 for interchange/reversal of the two shores. The empty active component is counted once. The EGF simplifies:
```
sum_(N>=0) g_N x^N/N!
 = e^x [1+(1/2) sum_(q>=1)(e^x-1)^(2q)]
 = e^x/2 + 1/[2(2-e^x)].
```
So g_0,g_1,... = 1,1,2,7,38,271,..., asymptotic N!/[4(log 2)^(N+1)] by the simple pole at log 2 (the next poles have strictly greater modulus). The EGF for tournament fibers themselves is different: total named root-star boards = (n-1)! 2^(n-1) because outside total order and root edges uniquely specify the board. This exactly distinguishes actual boards from scalar realizability classes.

## 4. Direct height formula on the Ferrers link

In the total order of nonroot vertices, let g=j-i for a link edge at positions i<j (A before B). The total H is
```
H = 1 + 2 sum_(link edges i<j) 2^max(g-2,0).
```
A direct proof without OCF: a path through the root splits the ordered outside vertices into two increasing subsequences before/after the root. For a before-root last vertex B_j and after-root first vertex A_i with i<j, the g-1 intervening sites can freely be allocated, giving 2^(g-1) paths. If j<i, there are no such assignments unless j=i-1, then one. Endpoint-root paths add the indicators first outside=A and last outside=B. The latter two indicators plus the number of BA transitions equal one plus the number of AB transitions, by telescoping. These AB transitions are exactly the gap-one link edges, giving the displayed formula. Equivalently every directed odd cycle contains r and each link edge permits an even subset of its interior sites. This is the one-feedback Hamilton height read; isolates outside the active span do not change it. No unrestricted Chan-Pak coverage follows.

## 5. Exact controls and three archive lenses

Enumerated all labeled tournaments through 6; named triple masks and subset Hamilton paths by exact subset DP, no mismatch. 8,64,1024,32768 labeled boards at n=3,4,5,6; direct counts of distinct masks 2,11,208,8563. For rooted stars all link graphs and all root-star orientations through n=6 agree with the characterization, cardinality and H formula; rows n, link candidate count, realizable links, named boards:
2 1 1 2
3 2 2 8
4 8 7 48
5 64 38 384
6 1024 271 3840
Additionally scanned all possible three-uniform hypergraphs at orders 4,5,6. Those having only realizable 4-site restrictions number 11,253,33652; only 11,208,8563 are fully realized. A root-star C5 gives the additional explicit 5-local counterexample, not just a census.

* [S71x](https://github.com/eliottcassidy2000/math/commit/51bf4e9c6e498d653c472d5b32c903429fb80656) script proposes an H-valued deletion sheaf, undefined restrictions, and a chain-complex analogy. Its raw d2 drops forbidden faces rather than taking their kernel, so it does not generally define the actual path boundary. Here the restriction is the named triangle register, not the scalar H, and the five/six-site failures are exact.
* [Shared-endpoint source](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) distinguishes actual subword carrier and scalar spectrum; the active root-star link is an exact named-pair carrier with an explicit realization formula instead of a numerical-profile test.
* [Difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) treats a correlation as scoped conjecture and shows that a support condition does not prove all-order homology. The current link locality theorem is exact only because the transitive complement makes its constraints a chain graph.
* [Fiber zipper](https://github.com/eliottcassidy2000/math/commit/c315b73a24231a892891e63c46d1f08c59452384) separates mixed numerical fibers by named extra registers. Here the modular decomposition fixes a complete exact fiber and its minimum nonadaptive arc budget.

Next: two named root vertices give a two-colored triple-link and a transitive complement. A lone rooted-star hypergraph needs only the three graph obstructions above. Determine whether the two-root local tests have a uniform finite obstruction radius or an unbounded conflicting ordering cycle. This is relevant to the source's sheaf idea, and to two-apex constructive height families.
