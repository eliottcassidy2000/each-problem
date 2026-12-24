# S234: reciprocal-graph acyclic orientation floor and exact equality

Archive pass 130/5413, actual index 5279. Source [S234 semicomplete digraph grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/README.md), which proves the 7/21 classification by finite strong cores. New all-height bound applies to every loopless semicomplete digraph, not just those two counts.

Let D be semicomplete: at least one directed arc between each distinct pair. B is its undirected reciprocal graph (both arcs present), and P is the asymmetric arc relation (one arc only). Let a(B) count acyclic orientations of B, including 1 for no edges. Define the restriction map from directed Hamilton words to acyclic orientations of B by relative order of its endpoints.

**Theorem.** The map is surjective. Consequently H(D)>=a(B), with equality if and only if P is transitive as a strict relation. In the equality case B is exactly the incomparability graph of the poset P, and each acyclic orientation has exactly one directed Hamilton word.

## 1. Constructive surjectivity

Take any acyclic orientation beta of B, and choose a linear extension of that orientation's reachability order. If consecutive vertices u,v in the word have no u->v arc, semicompleteness ensures the asymmetric reverse v->u. Swap them. Their being consecutive and not joined by a B edge means they are incomparable in beta's reachability order: a longer directed beta path would require an intermediate vertex strictly between them. So the swap preserves beta. It increases by one the number of asymmetric arcs oriented forward in the full word, since only this pair's relative order changes. No more than binom(n,2) swaps can occur. Termination means every adjacent forward arc exists; the word is Hamiltonian. This is an explicit polynomial-time compiler from any acyclic orientation to a Hamilton word, also giving a reversible search space of its preimages.

## 2. Exact equality via terminating confluence

Suppose P is transitive. Fix beta. The swap operation above acts on the connected set of linear extensions of its reachability order. Connectivity: to transform one extension into another, successively bring each desired next vertex left across those currently preceding it; all crossed pairs are incomparable, since their order differs between two extensions. Every adjacent incomparable pair lacks a B edge, so one of the two swap orientations is a correcting step.

Two available correcting swaps with disjoint positions commute. If they overlap, the three vertices appear as a,b,c with asymmetric arcs c->b and b->a. Transitivity requires asymmetric c->a. All three are pairwise non-B; both possible one-step repairs reach the common sorted word c,b,a in two further correcting steps. At each swap the current pair is adjacent with no B edge, hence incomparable in beta. Thus every local fork has a common descendant.

For clarity, termination plus local forks proves unique normal form by descending induction on the remaining available forward-arc potential: all immediate successors have a unique normal form, and any two successors share a descendant whose normal form agrees with both. This does not assume an unproved global sorting property. Since the undirected swap graph is connected, all extensions of one beta share that unique normal form. Exactly the normal forms are Hamilton words. This proves equality.

Conversely, if P is not transitive, there is a triple a->b->c of asymmetric arcs with a->c not asymmetric. There are two possibilities. If c->a is asymmetric, the directed triangle supplies three distinct Hamilton words with the same empty B orientation. If a,c are reciprocal, the words b,c,a and c,a,b are both directed Hamilton words, induce the same B orientation c before a, and differ as words. Fix either pair of words, append the same enumeration of all other vertices, and run the correction algorithm. Both starting extensions induce precisely the same beta on the whole B, because the three named vertices precede all outsiders and induce the same internal orientation. The correcting process never changes the relative order on the triple: the first such change would swap adjacent triple members constituting a consecutive pair in their original directed word, which already has a forward arc. Thus the two final Hamilton words remain distinct, in one common beta fiber. Surjectivity and a nontrivial fiber give strict inequality. QED.

## 3. Quantitative consequences

Acyclic orientations of an undirected graph are the regions of its graphic hyperplane arrangement x_u=x_v on reciprocal edges (each strict total word defines a chamber). In this case every chamber has a Hamilton representative; exactly poset-complement semicomplete digraphs give one representative per chamber. This links the tournament-to-matrix duality to real chambers without asserting a continuous topology isomorphism.

Any spanning forest of B with r=n-c(B) edges has 2^r orientations, every one extends to an acyclic orientation of B by choosing a linear extension and orienting remaining edges forward. Therefore

    r <= floor(log2 H(D)).

In particular the number of vertices touched by reciprocal pairs is at most 2 floor(log2 H(D)), since each nontrivial component with t vertices has t<=2(t-1). A reciprocal clique of order k costs at least k! Hamilton paths. This is an all-count finite reciprocity budget, orthogonal to S234's core-order floor. For H=7, r<=2; for 21, r<=4. The source's stronger exact classifications at 7 and 21 are not replaced by this weaker general necessary condition.

**Debt amplification.** For any partition V=S_1 disjoint ... disjoint S_t,

    H(D)-a(B) >= product_i H(D[S_i]) - product_i a(B[S_i]).

Proof: fix a block order. For every choice of an acyclic orientation on each induced B, choose the common cross-block B orientation forward in that block order. Concatenate arbitrary Hamilton words from the chosen internal orientation fibers and apply the same correction algorithm. Each internal word persists as a subsequence: its first internal change would swap adjacent members of its directed word, impossible. Thus the joint internal choices produce distinct final Hamilton words in the designated global orientation fiber. Distinct local orientation tuples give distinct global fibers. Sum the excess over these fibers and use surjectivity on the others. As a special case disjoint nontransitive triples force a growing explicit coarse debt beyond the acyclic-orientation floor.

## 4. Complete finite controls

For every semicomplete labelled board through order5, enumerate all permutations. Count those with all forward adjacent arcs, and independently count distinct reciprocal-edge orientation masks induced by every permutation (all acyclic orientations). Test both inequality and the equality characterization by all ordered triples. Results:

{
  "tests": 59809,
  "eq": 4473,
  "viol": 0,
  "rows": [
    {
      "n": 1,
      "boards": 1,
      "equality": 1,
      "maxDebt": 0
    },
    {
      "n": 2,
      "boards": 3,
      "equality": 3,
      "maxDebt": 0
    },
    {
      "n": 3,
      "boards": 27,
      "equality": 19,
      "maxDebt": 2
    },
    {
      "n": 4,
      "boards": 729,
      "equality": 219,
      "maxDebt": 6
    },
    {
      "n": 5,
      "boards": 59049,
      "equality": 4231,
      "maxDebt": 24
    }
  ]
}

The equality-class counts 1,3,19,219,4231 are counts of labelled partial orders (including transitive closure, not Hasse diagrams), because each poset determines the unique semicomplete matrix with comparabilities asymmetric and incomparabilities reciprocal. The exact checks use 59,809 boards and 4,473 equality cases. Every tested board passed both predicates. This is an independent finite replay, not the basis of the proof.

## Dictionary

S234 matrix reciprocity, S232 coarse orbit mass, S229 Hall support and S221 simultaneous Ferrers erosion: the sortable chamber fiber replaces algebraic orbit quotient, and the only obstruction to unique correction is a local three-vertex transitivity defect. Compare Shannon's S74 named cut-arc Markov bridge: the terminal object is determined only with a correct transition model; here the adjacent-repair rewrite has exact confluence just in the poset sector. The unrestricted H=7/21 tournament omissions and Chan–Pak status are unchanged.
