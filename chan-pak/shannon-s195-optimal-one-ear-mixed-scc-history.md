# S195 continuation: one-ear theorem, complete mixed-SCC growth chain, and history polynomial

**Proved all finite strong tournaments; independent finite controls.** 2026-12-24. Extends [S195 strong-core module hulls](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/strong-structure/PROOF.md). The archive allows a sequence of mixed singleton births and two-vertex ears after saturation. Here the entire construction reduces to one ordinary dependency digraph, and at most **one strategically chosen ear** is ever needed. We also determine exactly the number of ears possible under arbitrary saturated choices and the named ear-history generating polynomial. This is structural completeness, not a Hamilton-count target coverage theorem.

## 1. Fixed-core two-shore dependency graph

Let T be strong and S a nonempty induced strong core (a singleton is allowed). Partition exterior vertices into A (S beats vertex), B (vertex beats S), M (mixed on S). On the exterior E define a directed graph D with no arrows arriving at M. For w != v in E, put

    w -> v in D iff
       v in A and v -> w in T, OR
       v in B and w -> v in T.

Thus D[A] is the converse of the tournament T[A], D[B] is T[B], and an actual cross arc a->b, a in A,b in B, becomes a **two-cycle** in D; b->a gives no cross arrow. M is the set of initially eligible vertices.

**Lemma 1.** Starting with S and any chosen exterior seed set U (already present), subsequent mixed-singleton saturation gives precisely S union Reach_D(M union U). If the seed enlargement is strong all intermediate tournaments remain strong.

Proof: every not-yet-present vertex in A already receives arcs from S, so it becomes mixed exactly when it beats one included exterior vertex w. The latter is exactly a D arrow w->v. The B argument is dual. Initially mixed vertices are available independently. The ordinary reachability closure implements these monotone additions, and adding a mixed vertex preserves strongness. QED.

In particular the S195 canonical module hull is S union R, where R=Reach_D(M). It is computable in O(n²) time including constructing D, as are its SCC decomposition and the results below. There is no repeated search through all strong subsets.

## 2. The optimal ear is unique at the component level

Put F=E minus R. No arrow from R reaches F. If F is empty, no ear is needed. Otherwise consider the SCC condensation of D[F].

**Lemma 2.** Every source SCC K of D[F] contains both A and B vertices. If K were contained in A, no incoming D arrow from outside K (including R) would imply that no K vertex beats any exterior vertex outside K. It loses also to S, so K is dominated by its nonempty complement in T, contradicting strongness. If K lies in B, the converse reasoning makes K dominate its complement, again impossible.

Every mixed SCC has a cross two-cycle: a directed route from its A shore to its B shore must cross some D arrow, which is present only for a corresponding actual a->b. And there can be at most one source SCC, since two mixed SCCs each contain an A vertex, with an arrow between those two vertices in D[A]. Thus D[F] has a unique source SCC K_1, and every vertex of F is reachable from it.

**Theorem 1 (optimal one-ear growth).** If F is nonempty, choose any actual cross arc a->b inside K_1 with a in A,b in B. At the initial saturated core S union R, both exterior vertices remain uniform with their original colors: otherwise the core would not be saturated. Hence (S union R)->a->b->(S union R) is a valid two-vertex ear. Adding it and saturating by mixed singletons reaches T, by Lemma 1 and uniqueness of the source SCC.

Conversely, any ear after the initial saturation is exactly such an A->B pair in F. The corresponding endpoints lie in one mixed SCC since the D edge is bidirectional. It succeeds in one ear iff this SCC is K_1: a non-source SCC cannot reach the unique source. If F is nonempty zero ears cannot suffice. Therefore the minimum number of two-birth operations is either 0 or 1, and the exact successful named first-ear set is the actual cross arcs inside K_1. This includes the case S singleton, without asserting that any two-vertex tournament is strong.

## 3. All saturated modules and exact greedy history polynomial

List the mixed SCCs of D[F] as K_1,...,K_t in their condensation order. They form a total directed chain: any pair shares the color A, so D[A] gives at least one directed edge between them. The condensation is acyclic, hence its induced complete orientation is transitive. The B-shore order is the same, since opposing arrows would merge the two SCCs.

After an ear inside K_j, saturation adds its entire forward closure, including every mixed SCC K_i with i>=j, and exactly the reachable monochrome SCCs. Adding another ear in any previously reached component is impossible; any K_i with i<j is still available. Thus successive ear labels strictly decrease and the terminal label is necessarily 1. Conversely every such strictly decreasing subsequence ending at 1 is physically realizable: after saturation every remaining vertex is uniform on the present core, and any actual internal A->B cross pair in the selected component is a valid ear.

This proves:

* attainable saturated ear counts are exactly 1,2,...,t, when F is nonempty; t=0 gives only zero;
* ignoring the choice of named pair inside a component, the number of histories with ell ears is binom(t-1,ell-1);
* with a_i=number of actual arcs from A intersect K_i to B intersect K_i, the **named ear-only history polynomial** is

      a_1 z product_(i=2)^t (1+a_i z).                    (1)

  At t=0 the polynomial is 1. The order of mixed-singleton additions is purposely not counted; all such orders have a common saturation. This counts successive selected pairs, not arbitrary growth sequences.

**Theorem 2 (complete strong module chain).** The t+1 saturated sets obtained from initial hull and from a single seed ear in each K_i are precisely the modules of T containing S that induce strong subtournaments.

Each stated set is strong and saturated, hence a module. Conversely any such module U must contain the initial hull (by the original S195 theorem or Lemma 1), and its exterior portion is forward-closed in D: an arrow out would make the target mixed on U. Consequently it is a union of full SCCs. If it contains new components beyond R, then every source SCC of the induced residual subgraph on U minus (S union R) is mixed, by the same proof of Lemma 2 but now using strongness of T[U]. Thus the new component union is generated by its mixed components. Among the latter let K_j be earliest; it reaches all later mixed components, and every new monochrome SCC is reached from one of them. Forward-closure forces exactly the full forward reach of K_j. This is precisely the saturation after one ear in K_j. QED.

The chain is strictly nested because K_j cannot be reached from any later K_i. In particular t=max #ears equals the number of proper strong-module inclusions above the minimal hull in this chain. The crude size bound t<=floor((|T|-|S union R|)/2) is sharp at every depth: iteratively wrap the current strong core by two singleton blocks in a directed triangle, retaining it as a module. This produces an explicit nested strong module chain with one pair per level; the one-ear strategy chooses the outermost pair first, then all inner levels become available to singleton additions. Bad saturated greedy choices select the innermost pair first.

Combined with S195's counting law H increases on an ear at current size n by a factor at least n+2. Since the longest strategy actually exists, every strong T of this geometry has

    H(T) >= H(S union R) product_(j=0)^(t-1)(|S union R|+2j+2).

The new t is intrinsic to the marked pair (T,S), not dependent on an arbitrary greedy execution. This is a necessary count floor in the structured containment problem. It does not force prime or 7p witnesses.

## 4. Cross-archive roots, with the exact transfer distinguished

* [March 22 S205, directed-simplex filtration and 24-cell interchange](https://github.com/eliottcassidy2000/math/commit/e2da65ab3629ad2d4082b25aa88261a728b98231): replace a filtration by its physical allowed transitions. In this case the two-shore dependency graph is exact in every size; no 24-cell identification is needed.
* [July 1 S18, grid reflection / parity-split metagraph](https://github.com/eliottcassidy2000/math/commit/08ee889d45da7e757c0841986c32275effd75567): the two colors here have opposite within-shore orientation and a bidirectional cross-contact law, giving a literal combinatorial converse split. We do not export the old grid parity formulas to this different graph.
* [July 20 Klein S361, normalize or radicalize](https://github.com/eliottcassidy2000/math/commit/98d3b242c2f99afe0101f717db9d011ac8873837): first remove a genuine source of degeneracy (the initial reachable set), then solve the normalized residual. Here every remaining global obstruction is compressed to a single source SCC, without costly saturation over all subsets.
* Peer [Euler's named homology/winding seam](https://github.com/eliottcassidy2000/each-problem/commit/b5c93df0e4fff3fe3ae0e35a609a09a51ea04330) keeps the legal merge arrows instead of merely the ambient walk counts; our dependency graph similarly keeps the physical two-cycle ear identity before contraction. [Fermat's named root-edge pair](https://github.com/eliottcassidy2000/each-problem/commit/7ba385233e926af2d8049c8902d1756ad16bed80) is a conditional Moore witness using a different ambient graph; both show why an outermost specifically marked connector can bypass a sequence of local repairs.

## 5. Reproduction and controls

For all labelled strong tournaments through n=5 and 512 pseudorandom labelled tournaments each at n=6 and n=7 (keep only strong), check every induced nonempty strong core S. 1,351 strong ambient boards, 37,694 core presentations, 8,337 memoized nonterminal saturated states. Compare literal mixed-vertex saturation to directed reachability, verify unique mixed source when F nonempty, and independently enumerate possible ear counts by trying every pair that makes a saturated core strong and recursively saturating. Exact supports agree, greatest observed t=3. Random generator seed195, uint32 recurrence s=1664525s+1013904223, mask s mod 2^binom(n,2). Additionally the complete n<=5 bank of 7,081 core presentations agrees coefficient-by-coefficient with (1); max t=2.

Pseudocode:

    SAT(U): add all exterior vertices with some incoming and outgoing edge to U until stable
    HIST(U):
      if U==V: return 1
      P=0
      for unordered exterior pair {a,b}:
        if U+a+b is strong: P += z HIST(SAT(U+a+b))
      return P

Compare HIST(SAT(S)) to (1). Compute strongness and SCCs by literal reachability, not using its hypothesized formula. The all-order theorem is independent of finite size checks.

Next: combine the intrinsic strong-module chain with the exact terminal-mark image and root-switch count law; singleton insertion sequences need not preserve a numerical response, but the dependency DAG is a canonical finite structural skeleton on which to compile physical certificates.
