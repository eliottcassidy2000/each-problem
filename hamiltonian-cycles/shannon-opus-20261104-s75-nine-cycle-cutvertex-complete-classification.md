# Every minimum nine-cycle 2-arc-strong cutvertex tournament: complete classification and failure menu

[Historical Opus Nov4 S75](https://github.com/eliottcassidy2000/math/commit/232d873615f9fbdd71955fb6d7cc6913dfe30556), [primary note Theorem A](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arc_connectivity_route_and_sole_exit_free_few_cycle_tournaments_20261104.md). Archive proves hc≥9 whenever a 2-arc-strong tournament has a cut vertex, identifies four smallest forced-arc cases. Here classify **all equality cases at every order**, their forced arcs, automorphism and converse structure, and joint physical cycle-failure tests. No claim about arbitrary 2-strong minima.

## Theorem
A 2-arc-strong tournament T with a cut vertex has exactly nine Hamiltonian cycles iff it has the following literal form:
- The unique cut vertex v, and T−v=L⇒TT_m⇒R with m≥0.
- L is C3 (all beaten by v) or the strong four-vertex W4 (arcs 0→1→2→3→0, 0→2,1→3); v beats precisely 0,1, its two sole entries.
- R is the converse of either of these two endpoint charts, with all orientations involving v reversed.
- The m singleton positions between endpoints have arbitrary independent arcs to v, a binary word of length m.

Every such board has vc connectivity exactly1, arc connectivity at least2, and hc9. Its forced arcs are **exactly the m−1 adjacent internal singleton-chain arcs** when m≥2; no others. The arc-deletion number to destroy every Hamiltonian cycle is 1 if m≥2, exactly2 otherwise.

### Proof of necessity
Theorem A of S75 gives hc=S_+ S_- ∏ H(D_i) where each end factor is at least3, H of a middle component is odd and is≥3 if it has ≥3 vertices. Equality forces both factors3 and every middle component a singleton. In the archive's lower bound proof, a first component with ≥2 Hamiltonian cycles gives S_+≥4; a uniquely Hamiltonian first component of order≥5 gives S_+≥4 by its noncritical sole entry and a second v-neighbor. Thus first is C3 or W4. All sole entries of the component must be beaten by v (minimum in-degree≥2), so C3 requires all three. W4 has exactly three spanning paths from 0,1:
```
0123; 1230; 1302.
```
Other permitted starts would add at least one path. Terminal dual proves the list.

### Sufficiency and uniqueness of the cut
For every nonempty subset X of L, its entering arcs from L−X and v total ≥2. For C3 this follows by v beating all; for W4 evaluating bitmasks1,...,15 gives 2,2,3,2,3,3,3,2,3,3,3,3,3,3,2. Dual property for R's outgoing cuts. Any nonempty subset Y not containing v has ≥2 incoming arcs: if it meets L, use this property for Y∩L; if it does not, all |L|≥3 arcs from L to any vertex in Y enter it. Likewise ≥2 outgoing via R. A cut containing v is complementary to one not containing it. Hence every directed cut size≥2, giving arc-strong connectivity at least2.

For each L chart, after deleting any one of its vertices, v still reaches all remaining L. This follows for C3 immediately; W4 has v→0,1, with either 0 or1 reaching the other remaining sites via 0→2,1→2,1→3,2→3 (or retained path if 0 or1 absent). Dually every remaining R can reach v after deletion of any vertex there. Since all L→middle→R arcs are forward, removing any w≠v leaves every remaining vertex reachable from v and able to reach v. Hence unique cut vertex v. The paths in the two end charts are three choices each, and middle order forced, giving nine literal cycles.

### Forced arc and complete deletion menu
For C3 left, all three rotations are allowed, and their intersection of used arcs is empty. For W4 the three displayed paths also have empty arc intersection; their last vertices 3,0,2 are distinct. C3 has this distinct-last property too, with dual distinct-first at R. Thus all end paths and junctions offer alternatives, and only arcs between consecutive middle singletons are forced. If m≤1, choose two left-internal arcs meeting all three left paths: in W4 take 2→3 and 1→3; in C3 any two distinct arcs. A single deletion cannot destroy them all, proving the stated exact cut number.

Further, the complete nine-cycle survival count under arbitrary simultaneous arc deletions is explicit. When m≥1 and no compulsory chain arc is removed, let a be the number of left paths whose internal arcs, v-start arc and exit-to-first-singleton arc all survive. Let b be dual at right. Exactly a b cycles survive. When m=0 replace the middle chain by a 3×3 junction matrix: the entry (i,j) says whether the arc from last of left path i to first of right path j survives. These are nine distinct physical cross edges; count selected entries between surviving rows and columns. This is a full two-port named failure menu; the cycle count alone would conceal it.

## Exact counting of classes, converse and symmetry
Since v is intrinsically the unique cut vertex and the SCC order of T−v canonical, isomorphism cannot change endpoint size or middle bit word. C3 marks are all vertices and W4 mark unique. Let c,d∈{3,4}, m=n−1−c−d≥0. Each ordered endpoint size pair contributes exactly 2^m classes. Therefore the number at n=7,8 is 1,4; for every n≥9 it is
```
2^(n−7)+2*2^(n−8)+2^(n−9)=9*2^(n−9).
```
Actual forced-arc counts have generating polynomial Σ_(c,d) 2^m z^max(0,m−1), with above constraints. At n≥11 the three cut counts n−8,n−9,n−10 have weights 2^(n−7),2^(n−7),2^(n−9). At n9 exactly four boards have a forced arc, reproducing the archive; at n10 sixteen hc9 boards have at least one (other hc can also contribute to the full archive count of41).

Every automorphism fixes v, the singleton positions, and both endpoint SCCs; endpoint automorphism order is3 for C3 and1 for W4. Thus |Aut| is9,3,1 according to zero, one or two W4 endpoints. For self-converse, the endpoint sizes must agree and middle bit word must equal its reverse complement. This occurs only at odd n: n7 has one; odd n≥9 has 2^((n−7)/2)+2^((n−9)/2)=3*2^((n−9)/2). At even n none. These are exact refined converse-merged counts (divide total+self-converse by2), not raw labeled orbit division.

## Literal checks
n=7: 1 boards, forced-count distribution {"0":1}, 9 Hamilton cycles
n=8: 4 boards, forced-count distribution {"0":4}, 36 Hamilton cycles
n=9: 9 boards, forced-count distribution {"0":5,"1":4}, 81 Hamilton cycles
n=10: 18 boards, forced-count distribution {"0":2,"1":8,"2":8}, 162 Hamilton cycles
n=11: 36 boards, forced-count distribution {"1":4,"2":16,"3":16}, 324 Hamilton cycles
n=12: 72 boards, forced-count distribution {"2":8,"3":32,"4":32}, 648 Hamilton cycles
n=13: 144 boards, forced-count distribution {"3":16,"4":64,"5":64}, 1296 Hamilton cycles
Total 284 named boards through n13, every cut containing or avoiding v checked by direct bitset: 785,956 complementary cut pairs. 3,148 deletion connectivity checks; direct anchored Hamiltonian DFS enumerated exactly 2,556 cycles, tested literal intersection of their edge sets. This checks sufficiency and predicates, while necessity is all-order from archived Theorem A's proof.

## Connections
- S171 unique-apex isometric memory: here v is intrinsic even after forgetting labels. Middle bits are a rigid Boolean word, no fold by arbitrary relabelling.
- S172 connectivity-profile memory: preserving connectivity information and cycle counts simultaneously still leaves many distinct ordered states. Here exact self-converse and automorphism group make the quotient explicit.
- S174 mirror cyclic mod16: reversing the word and complementing bits produces a fixed-point test, and even/odd order distinguishes existence of anti-palindromes.
- Fermat's S6062 immutable strong SCC walks and Euler H21 proper-support packings are complementary: in this restricted hc9 family the entire cycle-failure bank decomposes into two endpoint 3-menus and a chain, whereas H path values need not stay fixed.
- Next use the binary word and endpoint chart to derive the exact H-spectrum of all hc9 cutvertex boards via odd-cycle packings meeting v. This remains a separate scalar-coverage question.
