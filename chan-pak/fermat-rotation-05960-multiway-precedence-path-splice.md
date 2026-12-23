# Multiway tournament path splice: precisely acyclic precedence is enough

Rotation 25 / base 1258. Source [path splice and continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/path_splice_rows_continuation_20261116/SPLICE.md), THM-5256. It proves compatible two-path splicing for any shared vertex set by shuffling between common marks. Here is an exact generalization to arbitrarily many overlapping carriers, including cyclic networks: pairwise overlap compatibility is not sufficient, but **global precedence acyclicity is both necessary and sufficient**.

**Theorem.** Let U be a tournament and A_1,...,A_m induced subtournaments whose vertex sets cover U. For each i choose a Hamilton path P_i of A_i. Form a precedence digraph by inserting each consecutive directed edge of every P_i. There is a Hamilton path Z of U with Z restricted to A_i equal to P_i for every i iff the precedence digraph has no directed cycle.

Necessity: Z provides one linear order supporting all precedences, so no directed cycle is possible.

Sufficiency: Take any topological order of the precedence digraph. Regard its transitive closure as a partial order. If a consecutive pair x,y in this linear extension has a backward tournament arc y->x, the vertices are incomparable. Indeed if x precedes y by a directed path of length at least two in the precedence graph, some intermediate vertex must lie between them in every linear extension, impossible for a consecutive pair. If the length is one, x->y is an actual arc of U, also impossible. (The reverse comparable order is excluded by the linear extension.) Swap x,y; their incomparability ensures all local path orders remain valid. The swap increases the number of forward tournament arcs by exactly one, because relative orders of all other pairs are unchanged. Repeat. At most binom(|U|,2) swaps occur. At termination every consecutive arc points forward, so Z is a Hamilton path with all the prescribed subsequences. This is both a proof and a deterministic compiler once a tie-break rule for topological order and backward adjacent pair is fixed.

**Counting consequence.**
```
H(U) >= #{(P_1,...,P_m): each P_i Hamiltonian and their precedence digraph acyclic}.
```
The compiler is injective on the local path tuples since restriction of its output recovers every P_i. If the A_i omit vertices of U, include those vertices as singleton carriers; the same theorem applies. This extends the two-carrier formula without multiplying incompatible boundary orders.

## Join-tree formula and cyclic obstruction

Suppose a tree on the carrier indices has the running-intersection property: for each vertex v the carriers containing v form a connected subtree. For each edge ij, the separator is A_i intersect A_j. A tuple is acyclic iff its two path restrictions to every tree separator have identical linear orders. Necessity is immediate. For sufficiency remove a leaf A_l. Its intersection with the union of the remaining carriers is exactly its separator with its neighbor. By induction, the remaining paths have a common Hamiltonian shuffle. The archive two-path splice merges this path with P_l because they agree on that separator. Alternatively apply the acyclicity theorem above to the resulting compatible tuple.

Hence the exact integer lower bound is a tree partition function. For directed tree edge i->j let a message M_(i->j)(sigma) count local tuples in the i-side of the tree inducing separator order sigma. If N(i) is the neighbor set,
```
M_(i->j)(sigma)
 = sum_(P_i agreeing with sigma)
     product_(k in N(i) except j) M_(k->i)(P_i restricted to separator ki).
```
The root sums over its paths with all incoming message factors. This is an explicit multiway extension of the source's inner product of order statistics. In the special case every tree-edge overlap has size at most one, messages have one coordinate and the bound is product_i H(A_i). No independence assumption is used: the separator orders are retained until gluing.

In a cyclic cover even singleton overlaps can fail. Take the three two-vertex carriers of a directed triangle. Each has its unique directed path, all shared orders agree, but their three precedences form a directed cycle. There is no global path retaining every local subsequence. The theorem supplies the exact missing condition, not a rule that sums all pairwise matches.

## Checks

For n=3,...,8, 350 deterministic pseudorandom tournaments and random families of 2–6 induced Hamilton paths per n were tested. Of 2,100 tuples, 1,308 acyclic and 792 cyclic. The compiler executed 1,281 improving adjacent swaps and retained all local restrictions in every acyclic case. Exhaustive independent Hamilton-path search for all 1,750 tuples n<=7 agreed with the criterion. The proof is independent of the sample.

## Source connections

- The source's one-shared-vertex odd-cycle mixed-pack bound forgot a path's cycle decomposition; here restriction to the entire local path tuple gives a named decoder even when many carriers overlap.
- The source's 3q,3q+2,3q+4 common sink continuation loses E−O while retaining X,g, and fails at the second digit for two added vertices. The multiway path result handles compatibility given local paths, not whether a scalar continuation recreates their exact orders.
- The old doubling rows L_c, digit-1 Syracuse shear and exceptional 7/21 first-rung pair are arithmetic transitions; directed cycles in this proof are actual precedence obstructions, not Collatz cycles.
- Hadamard's [two-sheet signed cycle ledger](https://github.com/eliottcassidy2000/each-problem/commit/79de1ca1216d51f63d159a42774e8d57876999f8) detects negative holonomy from named cycle signs. Our obstruction is a directed precedence cycle, not a sign character. Both distinguish a cyclic network from a join tree; each exact compatibility theorem needs its own local data.

Status: all-order multiway path-extension and counting theorem. No equality with arbitrary numbers of joint shuffles, unrestricted Chan–Pak proof, or Collatz termination claim.
