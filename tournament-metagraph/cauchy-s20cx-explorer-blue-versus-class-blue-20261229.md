# Explorer blue, common-involution blue, and class blue are distinct edge observers

Transfer 1191. [S20cx](https://github.com/eliottcassidy2000/math/commit/0f91d02f59de943b8af0d4442f8ba9014dcb29c0) clarifies three different color conventions. The geometric explorer's fixed reversal tilings are not the entire SC class-edge subgraph, even after projecting every possible frame.

Fix a self-converse tournament T and a reversing involution α. A directed Hamilton path P is α-symmetric if applying α and reversing its order gives the same path. Every anti-involution acts on the odd-sized set of all Hamilton paths (Rédei), so some α-symmetric path exists; the number is odd. A symmetric frame labels T by the fixed descending path with α becoming the index reversal. Conversely each grid-symmetric tiling gives such a frame.

For a specified α-swapped physical pair e, flipping e preserves α (and no other single flip preserves that specified involution). When n is odd, e is never an edge of an α-symmetric Hamilton path: swapped endpoints occupy mirror positions in a list with a single central fixed vertex, so they cannot be consecutive. Thus **every SC edge admitting a common physical anti-involution is realized by a one-cell grid-symmetric flip in odd order**, and conversely. For even n the only excluded path is one whose middle edge is e. The exact criterion is existence of a symmetric Hamilton frame with a different middle edge. This is a literal edge witness, not an assertion based on SC status alone.

## Exact marked transition multiplicity

For an SC class T and target SC class U (including self), its directed grid-symmetric flip count is exactly
[
\frac{1}{|Aut(T)|}\sum_{\alpha}\sum_{e:\,\alpha(e)=e,\,T^e\simeq U}
\bigl(F_\alpha - C_{\alpha,e}\bigr),
]
where F_α counts symmetric Hamilton paths and C_{α,e} counts those having e as central path edge (zero for odd n). Sum over anti-involutions α. Indeed a path fixes its labels completely and determines the reversal involution uniquely; Aut(T) acts freely on the triples (α,P,e). Quotienting gives exactly path-fixed grid-symmetric tilings with a named free flip. This generalizes the fixed-Hamilton-frame orbit count reported by Nemenyi, without requiring two different anti-involutions of adjacent classes to be compatible.

## Exact finite control

Use complete 7- and 8-class lookup from transfer 1178. In each path-fixed free-bit chart, pair coordinates (i,j) with (n−1−j,n−1−i); enumerate one bit per orbit. A one-cell symmetric flip must be one of the fixed coordinates. The resulting counts are:
- Order 7: 512 literal grid-symmetric tilings, 88 SC classes covered, 3 individually flippable coordinates, 126 distinct nonloop SC edges, 0 directed physical loops. Class fiber histogram {"1":10,"3":12,"5":16,"7":32,"9":18}.
- Order 8: 4096 literal grid-symmetric tilings, 176 SC classes covered, 3 individually flippable coordinates, 296 distinct nonloop SC edges, 1536 directed physical loops. Class fiber histogram {"1":3,"3":2,"5":4,"7":6,"9":6,"11":4,"13":6,"15":8,"17":7,"19":15,"21":7,"23":15,"25":15,"27":11,"29":17,"31":17,"33":17,"35":8,"37":6,"39":2}.

For order 7 this is 126 of 174 class-blue edges, necessarily exactly the common-involution subset by the odd-order theorem. For order 8 it is 296 of 319, exactly the common-involution subset confirmed in transfer 1184, though equality in general even order is not proved. The 23 extra class-blue edges have no grid-symmetric realization. This resolves the archive's ambiguous "blue ~ BLUE" as an exact observer distinction. Double-cell symmetric flips are a different operation and not counted.

## New archive lenses
- [p-adic channel tree and apex](https://github.com/eliottcassidy2000/math/commit/716210cc0346a67ab1eab71856625ea6ba1c7819): mark a literal root or central seam before passing to the projected graph.
- [n14/n18 tournament bridge fibers](https://github.com/eliottcassidy2000/math/commit/94a82715a863d1c513371aef671c5bfc05c317ef): score/class witnesses may preserve some but not all physical moves.
- [CRT quotient failure for constrained runner walks](https://github.com/eliottcassidy2000/math/commit/a22ae84f8ec4a02a7094dd26b46e483940101f49): class-level walk reachability does not imply a realization inside a constrained physical chart.
- Nemenyi's [symmetric Hamilton-frame orbit proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/d051cc996f36447029dadc4a6ad71e5ee35745b8) keeps the same named involution; the central edge term above is the additional restriction needed for a flip. Shannon's [regular GLMY path exclusion](https://github.com/eliottcassidy2000/each-problem/commit/41cdd07050f58962741604544188f6a0a5378337) similarly distinguishes a regular prism from a distinct-vertex path. Our paths are Hamilton and always distinct; no homology implication is asserted. The independently audited GLMY result must not be transferred to this stricter path convention.
