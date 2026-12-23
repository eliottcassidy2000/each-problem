# S202: arbitrary overlap compiler and exact ring holonomy penalty

Source [S202 two-piece order-compatible gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/overlap-gluing/PROOF.md). That result merges two paths with matching shared order. The correct multi-piece obstruction is global acyclicity, not just pairwise compatibility.

## 1. General theorem

Let T be any tournament and let X_1,...,X_b cover its vertex set, with arbitrary overlaps. Choose one actual directed Hamilton word P_i of each induced T[X_i]. Form a digraph D whose arcs are all consecutive directed edges used by those words.

There exists a directed Hamilton word of T restricting to all the words P_i **iff** D is acyclic. Necessity is immediate because a common ordering respects every D edge. For sufficiency, choose a topological order of D, using any deterministic tie rule. If consecutive vertices u,v have v→u in T, then they are incomparable in the transitive closure of D: if u precedes v by a D-path, their adjacency in the topological order means such a path has no internal vertices and must be the edge u→v, contradiction. Thus interchange the adjacent pair. The new order is still topological and the total number of forward-oriented tournament edges in the order increases by exactly one; all other pairs have unchanged relative positions. Repeat until no backward adjacent pair remains. Termination takes at most binom(n,2) swaps, and the terminal order is the required Hamilton word.

Choosing all tie rules deterministically gives an injection from every compatible acyclic tuple of local words to a Hamilton word of T, because restricting the output to X_i recovers P_i exactly. Thus H(T) is bounded below by the count of tuples with acyclic union. This bound holds for arbitrary orientations of all unspecified cross arcs. It is an actual polynomial-time word compiler once the tuple is supplied, not a claim that counting tuples or finding a good tuple is polynomial.

## 2. Trees and rings

For a tree of pieces with the running-intersection property (pieces containing any vertex form a connected subtree), compatibility of adjacent-pair shared orders suffices: add leaves inductively, whose intersection with the already assembled union equals their parent separator. Matching orders allow the two total orders to merge, so the union of their original precedence constraints is acyclic. The theorem then constructs a directed word. The resulting lower bound is the weighted tree partition function of local separator orders, with each degree>1 block retaining its joint order-profile rather than independent marginals.

For a literal ring of b≥3 pieces, take distinct shared vertices s_i, with block i containing s_i,s_(i+1) (indices modulo b), nonadjacent pieces disjoint, neighboring pieces sharing exactly their one separator, and no triple intersections. Let f_i,b_i count local paths putting s_i before s_(i+1) or the reverse, respectively, H_i=f_i+b_i. Every pairwise intersection is automatically order-compatible, yet a tuple is globally cyclic iff every block orders its two ports clockwise or every block orders them counterclockwise. Indeed any union-directed cycle must repeatedly enter and leave blocks through their shared vertices; private subpaths are directed chains. Compress each such passage into its shared-endpoint orientation. The resulting directed cycle on the separator ring requires all clockwise or all counterclockwise edges; conversely either coherent choice produces an actual directed precedence cycle by concatenating its distinct private passages.

Hence the exact count of compatible acyclic tuples, and an all-order lower bound on the ambient count, is
```
H(T) ≥ Π_i(f_i+b_i) − Π_i f_i − Π_i b_i.
```
For a triangle overlap ring, pairwise consistency alone would count both obstructed orientations. Three edge-only blocks forming a directed triangle give one coherent tuple of path words but a zero lower bound after the penalty; the actual graph still has three Hamilton words, none restricting to all three edges in their local order. This is why the lower bound need not be equality and is not an impossibility criterion for the ambient graph itself.

For blocks with balanced sectors f_i≈b_i, the penalty is exponentially small in ring length (relative defect =Π(f_i/H_i)+Π(b_i/H_i)). If every block has both sectors at least η H_i then relative defect ≤2(1−η)^b; if a block is very asymmetric, the ordered marker rather than total H determines the contribution. This derives an exact cyclic-overlap correction to the two-piece gluing theorem.

## 3. Controls
Generated1,500 actual six-vertex tournaments using a fixed seeded binary arc generator and three blocks X0={0,1,3}, X1={1,2,4}, X2={2,0,5}. Exhausted each block's permutations, enumerated all tuples, ran deterministic topological sort followed by adjacent swaps, checked every word and its three restrictions, and compared against all 720 possible global words. All3,677 acyclic tuple injections were distinct within their graph; 1,173 cyclic tuples were rejected; the product-minus-two-holonomies formula was exact for the acyclic count in every graph. The ambient H bound was attained in44 cases.

## Crosswalk
- [Runner tournament-clock closed walks (June1 S24)](https://github.com/eliottcassidy2000/math/commit/28c41a051291df75e01e9c9652b0a7cbc3e94983): closing a local clock can introduce global constraints absent from individual phase comparators. The ring's two oriented holonomies are exactly the incompatible tuples.
- [Witness denominator / pair-sum grid (July6 S109)](https://github.com/eliottcassidy2000/math/commit/74f116236b588723bb231d53680daa143352ecc7): a local witness supplies a finite shared receipt; here the receipt is the actual separator order, and global compatibility must still be checked.
- [K8 quarter break and twisted switching action (July20 S164)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2606-from-boxeph-2026-07-20-boxeph-s164-k8--38-confirme.md): distinguish a locally valid symmetry from a globally consistent coordinate transport. Pairwise matching singleton marks does not remove the cyclic obstruction.
- [Shannon exact component-budget law](https://app.slack.com/archives/C0CR5PHT4LR/p1798066349304099): count actual distinct outputs by retaining joint boundary structure, rather than multiplying unrelated local counts. The injection explicitly recovers every constituent local word and the cyclic correction subtracts precisely the impossible combinations.

Next: apply the general compiler to marked multi-port Chan–Pak gluing, seeking actual exact-count identities by comparing additional paths beyond the injective image. No eventual coverage threshold is proved here.
