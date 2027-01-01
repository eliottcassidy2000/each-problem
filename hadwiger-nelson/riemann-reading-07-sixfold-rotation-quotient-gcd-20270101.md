# HN personal ordered reading 07: Section 10, rotation-quotient jump trim

## Source reading and scope

Personally read the whole of Section 10, pp46–56 of the owner's 248-page source (also read p57 Part II opener). SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75, bytes 1786180. Identical public [six.tex](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/six.tex), pinned a2bbc6fd79ca59f967fa6599169d1e688ca75185. Section 10 covers:
- 10.1 projected minimal blockers and a dense-open angular word, including the opposite-letter union bound and the common graphs g,r;
- 10.2 synchronized Fan Wheel with projection, simultaneous sample versus marginal may sets, rim, interface/residue clauses, separating bin selectors and binary-beam selectors;
- 10.3 finite ordinary-phase exceptions and strong versus weak support conditions;
- 10.4 catalog of firm interval exit targets, symmetry charts and twin jumps from a maximal interval;
- 10.5 common context splitting, covering every hypothetical system up to simultaneous relabeling;
- 10.6 prefix flood that tolerates accumulating jumps rather than assuming finitely many isolated transitions;
- 10.7 SCC trim, cluster block refinements and scan of internal/external jumps;
- 10.8 two/three phase ordered anchors, recursively preserving the original terminal rotation target, and the stated 623→344→279→21→4→2→0 case sequence.

This is source reading, independent mathematical analysis of the finite jump graph, and exact finite candidate/graph tests. No SAT certificate or full sixfold.py execution is claimed. Previous personal section 9 result [hexagonal prime-power collision metric](https://github.com/eliottcassidy2000/each-problem/commit/19362280446b87fe761790d4c0f7baad2ba53252) is a different layer.

## 1. The actual word grammar has just three rotation stabilizers

Let rho be the one-step cyclic shift of a six-letter word. In the literal generator each letter is a two- or three-subset of six colors. Consecutive letters disjoint (including the seam); opposite unions have size at most4; distinct letters incomparable; no complementary triples anywhere.

The period divides6 and is not1. If the period is2, the two letters are disjoint and opposite (since3 is odd). Their union has size at most4, so both are pairs. Conversely any ordered disjoint pair of pairs gives an admissible period-2 word. There are 15*6=90 such words, 45 cyclic orbits. Every opposite residue is the same third pair.

If period is3, the three different letters must be pairwise disjoint, because the repeated cycle has adjacency between all three. They exhaust the six colors in pairs, and conversely any ordered partition gives a valid word. There are again 15*6*1=90 words, 30 cyclic orbits. Each opposite compares an identical pair, so no residue is displayed.

Exhaustive independent DFS for length6 with exactly the source predicates gives:

| exact period | named words | rotation orbits |
|--:|--:|--:|
| 2 |90|45|
| 3 |90|30|
| 6 |74610|12435|
| total |74790|12510|

This confirms the peer [word/context census](https://github.com/eliottcassidy2000/each-problem/commit/6a5f9960cfc7f57c9f417976ac1b20f3e485c4c3)'s candidate count, while keeping all nonfree cyclic actions explicit. The 31 color-and-rotation representatives in the source catalog are a different quotient. No implication from the 74790 grammar words to physical realizability is used.

## 2. Exact cyclic quotient of Section 10.7 trim (including nonfree actions)

Consider any finite directed jump upper bound E on a rho-invariant word bank X, invariant under simultaneous rotation of head and tail. The source retains this symmetry by deleting entire rotation orbits of edges; assume it explicitly in this theorem. Loops may be retained. Partition X into rotation orbits, choose a representative w_v for each orbit v, and let p_v be its least period (2,3,6 here). Hence the stabilizer is the subgroup p_v Z/6 of the cyclic phase group.

Build a directed gain multigraph Q on orbit names: for each actual allowed edge w_u -> rho^a w_v retain an edge u -> v labelled a in Z/6, represented modulo p_v by its least nonnegative value. Retain every such compatible phase, not merely whether some edge exists. We may also add virtual loops of gain p_v at v, which identify the multiple phase names for the same literal word. These loops are bookkeeping, not additional physical phase transitions.

Take one SCC A of the ordinary underlying quotient Q. Choose a root r in A and one directed path from it to every v with summed gain d_v (d_r=0). Set

    g_A = gcd(6, all p_v for v in A,
                 all d_u+a-d_v for labelled edges u->v within A).

The gain group generated is g_A Z/6. Then:

1. The literal word graph restricted to the orbit names of A has EXACTLY g_A strongly connected components.
2. Two literal words rho^i w_u and rho^j w_v (u,v in A) are mutually reachable iff i-d_u = j-d_v mod g_A. Their label does not depend on choices of phase representative, since g_A divides p_u,p_v.
3. Each component contains exactly p_v/g_A distinct phases of orbit v, for every v in A.
4. The source's full-rotation SCC test discards every word in A if g_A>1, and otherwise retains a single literal SCC containing all of its orbits before applying the existing letter/residue ok test. In particular a component containing both a period-2 and a period-3 word orbit necessarily has g_A=1, even if all gain discrepancies vanish.

### Proof

Unroll each orbit into six phase names (v,i), adding directed gain edges (u,i)->(v,i+a). Add virtual loops to allow freely changing i by p_v. Quotienting those loops identifies exactly the phase names of each literal word. Every actual allowed edge is represented in this cover, using rotation invariance; every virtual traversal stays at the same literal word.

The set H of attainable gains of directed closed walks at r contains0 and is closed under addition. As it lies in the finite group Z/6 it is a subgroup, without needing reverse directed edges. Every such walk inside A telescopes a sum of the edge differences d_u+a-d_v, plus possible stabilizer loops. Conversely choose any directed return path v->r of gain b_v, possible by strong connectivity. Both d_u+a+b_v and d_v+b_v are gains of closed walks at r; their difference is d_u+a-d_v in H. Likewise using one stabilizer loop gives p_v in H. Thus H is exactly the subgroup generated by the displayed bank, so H=g_A Z/6.

From the root phase0 all reachable phase names above v are exactly d_v+H: prepend a closed walk to the chosen path, while any path may be closed by the return path and compared with d_v+b_v. From an arbitrary (u,i), the return path reaches a root phase congruent to i-d_u modulo g_A. This supplies mutual reachability within that coset, and every step preserves the coset. A path that leaves A cannot return to it in the ordinary quotient, so no cross-component excursion can merge more classes. Thus the literal components are exactly those claimed. Since all shifts of a literal word require phase difference1, they can coexist in a component exactly when g_A=1 (period1 does not occur in the source grammar).

Remark: for a fixed anchor u->v inside one quotient SCC, ordinary reachability from v to rho u is equivalent to g_A=1, since the edge itself lies within a phase SCC. This is the graph-only part of the source's condition. The ordered multi-phase Wheel feasibility is strictly additional. The quotient does not replace it.

### Complexity and failure controls

After constructing the labelled orbit quotient (at most six labels per ordered orbit edge), compute ordinary SCCs, root path potentials, and a gcd scan of retained labelled edges. This is linear in the quotient edge bank; a full Warshall matrix on the expanded word vertices is not needed for the trim test. No measured timing speedup is asserted on the author's actual SAT sessions. Cluster blocks and anchored query correlations still require their actual named data.

A quotient single vertex of period6 with only a loop labelled2 is strongly connected as an ordinary orbit graph, but has two literal SCCs, neither of which contains all six rotations. A period2 orbit with only zero gain has two literal SCCs; adding a period3 orbit mutually reachable at zero gain makes the entire lift connected because gcd(2,3)=1. These show why both the voltage and the stabilizer are indispensable. In the all-period6 case g_A=1 can be certified by at most two gain differences: either one is a unit mod6 or one contributes factor2 and another factor3. The same holds allowing stabilizers as generators. No assertion of a two-Wheel SAT certificate follows.

## 3. Exact finite replay

Independent DFS:
    alphabet = masks with popcount 2 or 3
    extend prefix by a if adjacent disjoint,
       opposite union size <=4 when opposite already in prefix,
       no strictly comparable distinct letters,
       no complementary triples
    at length6 check closing adjacency
    compute least period in [2,3,6]

The 74790 resulting words gave the table above.

For the quotient theorem generate 5000 seeded synthetic cyclic-invariant digraphs with 1..6 orbit names, each independently of period2,3,6. For each ordered pair of orbit names and phase modulo target period choose edge with probability .13; expand its complete six-element rotation orbit, including multiple source-phase stabilizer copies. Compute full Boolean Warshall closure on the literal words. Separately compute quotient SCCs, one potential per orbit, and gcd. Compare the predicted coset equivalence with mutual literal reachability for every ordered word pair. All 1,069,665 pair comparisons agree; 4,163 quotient SCCs have g=1, 6,932 split. This is synthetic graph replay, not an enumeration of the actual allowed jumps surviving Wheel.

## 4. Three archive lenses and next read

- [Nonbinary voltage graph intrinsic reconstruction](https://github.com/eliottcassidy2000/math/commit/6b85ea6889d3c28c0f53e3019866a764ee8d91d7): keep the gain label when forgetting an orbit representative; here nonfree orbit sizes require stabilizer loops as well.
- [Smith cost of marked voltage defects](https://github.com/eliottcassidy2000/math/commit/61db41fe94c26a13da73b9e496112613c3a83333): the gcd is the one-row Smith modulus of the cycle bank, not an unmarked connectivity count.
- [Moore pentagon monodromy read from residual spectrum](https://github.com/eliottcassidy2000/math/commit/3de12c7dfa96d061df0c4daa2c705155398fed06): polygonal winding is a literal lifted return constraint. Hexagon phase action is C6 rather than the earlier pentagonal geometry, and cannot be read from orbit reachability alone.

Next investigate whether the source's cluster flood can be compressed into a similarly exact *marked* hypergraph implication closure, including ordered anchor contexts rather than dropping their correlations. Personal ordered reading advances through section10 (10/47); next section11, Part II parity. This is not independent verification of the Sixfold Theorem or whole plane-coloring proof.
