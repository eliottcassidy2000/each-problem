# S197 continuation: sharp bridge-free separator floor nine and complete equality grammar

**Proved at all orders; separate finite controls.** 2026-12-24. Extends [S197 separating-vertex cut reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/lowcycle/C2_CUT_REDUCTION.md), which gave a floor of four and exhibited a nine-cycle example. The floor is actually **nine**, and the entire equality sector (non-2-strong, bridge-free, strong) has an explicit generating function. Uses the proved [C1 classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/lowcycle/C1_COMPLETE.md). No claim about all 2-strong C=9 tournaments or scalar H coverage is made.

## 1. Exact fault-tolerant entrance cost on a strong core

Let A be a nonempty strong tournament; s_a is its Hamilton **starting** count. An entrance set I means an exterior vertex r has arcs r->a for a in I. To preserve reachability into A after the deletion of any individual arc, two independent conditions are needed:

1. |I|>=2, to survive deletion of one entrance arc.
2. For every nonempty proper X subset A with exactly one incoming arc from A\X, the set I intersects X.

Condition 2 is necessary (delete that sole arc) and sufficient: if after any internal arc deletion some vertex is not reachable from I, the unreached set has no incoming arc from its reached complement, and hence was a one-in cut in the original strong A. This is an exact criterion.

**Disjoint cut lemma.** Inclusion-minimal nonempty proper one-in cuts are pairwise disjoint. For distinct overlapping minimal cuts X,Y neither can contain the other. The exact directed cut identity is

    indeg(X)+indeg(Y)
      = indeg(X intersection Y)+indeg(X union Y)+|X\Y| |Y\X|.

If the union is proper, the right side is at least three by strongness, contradiction. If the union is all of A, the two nonempty differences force the intersection to have indegree exactly one (and the product exactly one), contradicting minimality. QED.

Thus the minimum weighted entrance cost W(A)=min_I sum_(a in I)s_a is particularly transparent: with at least two minimal one-in cuts take one minimum-weight site from each; with one cut take the cheapest pair that meets it; with no cut take the cheapest two distinct sites. A singleton has no feasible set. The minimal one-in cuts can be read by deleting each arc and listing source SCCs of the resulting digraph; any one-in cut contains such a source, which itself has one incoming arc originally due to strongness. No exponential subset search is required. The converse statement gives fault-tolerant exit costs from terminal Hamilton counts.

## 2. Cost three classification

**Lemma.** For every nontrivial strong A, W(A)>=3. Equality holds precisely for the directed triangle, with all three vertices selected, or the unique strong order-four tournament, with its two indegree-one vertices selected. That is the unique attaining set in either case.

Proof: every vertex of a strong tournament starts at least C(A) Hamilton paths by cutting its Hamilton cycles at that vertex. Thus if C(A)>=2, any feasible set of at least two sites costs at least four. At cost<=3 we must have C(A)=1, and by S197 it has an indegree-one vertex (apply the C1 theorem to the converse and its degree-one characterization). Every indegree-one vertex y must lie in I: {y} is a one-in cut.

For n=|A|>=5 such a vertex has at most one in-neighbor z and beats all other vertices. If A-y is strong, s_y>=n-2>=3 by starting paths in A-y. Cost<=3 would be impossible since a second distinct entry has positive weight. If A-y is weak, its ordered SCC factorization gives

    s_y = [sum of starting counts on its first SCC over vertices beaten by y]
          * [product H of its remaining SCCs].

All factors positive. If s_y=1, every later SCC is a singleton, and the first SCC is also a singleton: y can miss only z, and a strong first SCC of size>=3 would have at least two allowed starts. Thus A-y is transitive. Strongness forces z to be its last vertex. Its first vertex w has indegree one in A. There are at least 2^(n-3) paths starting w, obtained by choosing any subset of intermediate chain vertices before z->y and appending the rest after y. Since w must be an entry and n>=5, the cost exceeds three.

If s_y=2, the first factor must be2, since all H products are odd. The first component has size at most3 (only one missed vertex), and as a singleton contributes at most1, it must be a triangle containing z. Every later component, if present, is dominated by y and that first component and has no return path to them because z is y's sole in-neighbor. This contradicts strongness. Hence n=4, excluded here. This exhausts s_y<=2 and proves no n>=5 equality.

At n=3 the triangle requires all three singleton cuts, with weights1. At n=4 use the unique strong tournament with outgoing masks [8,1,3,6], Hamilton starting vector [1,1,2,1], and indegree-one vertices 2,3. Both are compulsory and sum to3; deleting any arc, their combined reachable set remains all four. The six arc-deletion source sets in this chart are respectively {3},{0,2,3},all,all,all,{2} for arcs (0,3),(1,0),(2,0),(2,1),(3,1),(3,2). This certifies the exact equality choices. QED.

## 3. Sharp nine-cycle floor at a separating vertex

**Theorem.** If T is strong, has no strong bridge, and has a vertex r whose deletion is weak, it has at least nine directed Hamilton cycles.

Use the S197 exact cycle factorization for T-r=D_1->...->D_k:

    C(T)= W_in * product_(i=2)^(k-1) H(D_i) * W_out,

where W_in sums s_a(D_1) over actual outneighbors of r in D_1, and W_out sums e_b(D_k) over actual inneighbors of r in D_k. The entrance marks must satisfy the fault-tolerance criterion above: if only one r->a arc exists, deleting it blocks the first component; if some internal edge deletion blocks an unreached subset of D_1, no vertex outside D_1 other than r can reach D_1 at all (all later components lose to it in the reverse direction, i.e. D_1 beats them). Thus such an edge would be a strong bridge of T. The same applies dually to the final component. Both costs >=3 by Lemma, so C>=9.

Equality requires both costs=3 and all middle H=1, hence:

    T-r = A -> Z -> B,

where A is either C3 or the strong four-tournament, and B is either of their converses. Z is a possibly empty transitive chain of singleton SCCs. The arcs from r into A are exactly its equality entrance set; the arcs from B into r are exactly the dual equality exit set. Incidences of r with Z are arbitrary.

Conversely every such chart is strong and has C=9 by the exact factorization. It is bridge-free: all vertices in A can reach B directly, r remains able to reach all of A under any single internal or entrance-edge deletion by its protected entry set, and B has the dual property. All middle vertices have at least three possible incoming arcs from A and outgoing arcs to B; deleting one arc anywhere cannot destroy their connection to the rest. If an A-to-B arc is deleted, all the other cross arcs suffice. This covers every arc, including irrelevant middle/mark edges. Hence the floor is sharp.

In particular *every bridge-free strong tournament with C<=8 is 2-strong*, and any bridge-free non-2-strong C count factors as a product of two integers >=3 and an odd positive integer. This rules out the separator branch for any prime or twice-prime cycle count, not merely C=2,3,4.

## 4. Exact equality enumeration and automorphisms

The vertex r is the unique separating vertex in every equality chart. Deleting a middle vertex leaves the same entrance/exit structure. Deleting any A vertex still lets r reach all of A-v from the remaining entry marks: trivial for C3 and directly checked for the displayed order-four chart, remaining reachability masks 14,13,11,7 on deleting vertices0,1,2,3 respectively. The dual holds for B; every surviving vertex can reach and be reached from r. Thus all other vertex deletions are strong.

Consequently isomorphism fixes r, distinguishes the first and last SCC of T-r, and preserves the ordered middle chain. There are two choices of core size at each shore, with unique entry and exit sets, and two independent incidence choices per middle vertex. Ordinary generating series:

    G(z)=z (z^3+z^4)^2/(1-2z)=z^7(1+z)^2/(1-2z).

Initial counts n=7,8,9,10,11 are 1,4,9,18,36. A C3 shore has all vertices marked, retaining C3 rotations; a four-shore is rigid. The full automorphism group is C3^j where j is number of size-three shores. This follows directly from the unique separating mark and ordered SCC assignment. The labelled count divided by n! has generating function z^7(1/3+z)^2/(1-2z).

Converse isomorphism must fix r and exchange shores, so sizes must agree, and the middle incidence word must equal its reverse complement. The self-converse series is therefore

    SC(z)= z^7(1+z²)/(1-2z²).

There are no self-converse examples in even order within this equality sector. The merged-converse series is (G+SC)/2.

## 5. Source cross-links and controls

* [March S20an staircase comparison range](https://github.com/eliottcassidy2000/math/commit/d520b1258a3478c19754c334a51c6112f7ee4383): different named comparisons need not carry equal value; here every compulsory entry has an exact integer Hamilton-response cost. The old information-bit interpretation is not used as a theorem.
* [June S17 cut-prefix Farey resonance](https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74): separate multiplicative and additive cut channels before aggregation. Here the product of boundary costs is exact, upgraded using a disjoint cut transversal; no analytic runner implication.
* [July death-star S88 radial channel lens](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2709-from-death-star-2026-07-21-death-star-s88-the-channel-to.md): a regular core obstructs a simple source-dominance reduction. Here the low-cycle separator exclusion is an actual structural theorem: the first residual bridge-free branch must be 2-strong until nine.
* Peer [Weil's exact integer chain conservation](https://github.com/eliottcassidy2000/each-problem/commit/a9002cb00410febc51b5a6cc5ee3d0241c18fd6f) and [Fermat's conditional Moore pair insertion](https://github.com/eliottcassidy2000/each-problem/commit/7ba385233e926af2d8049c8902d1756ad16bed80) motivate retaining the named entry pair instead of using only its scalar mass. Neither is a dependency for the tournament theorem.

Controls: all labelled strong tournaments of orders3..6, all entrance sets with >=2 vertices and total starting cost <=4: 54,848 named tests, check every internal edge deletion by literal reachability. Equality exactly 2 labelled triangle charts and24 labelled order-four charts. Constructed 124 equality graphs with each shore size3/4, every middle binary word of lengths0..4; exact cycle DP gave9 in each, 1,384 vertex deletions and7,135 arc deletions independently verified unique separator and bridge-free property. These checks are separate from proofs at arbitrary order.

Next: count the cost-four protected entrance sets or classify the remaining genuinely 2-strong low-cycle atoms. The disjoint minimal-cut criterion supplies the exact entrance optimization for any core.
