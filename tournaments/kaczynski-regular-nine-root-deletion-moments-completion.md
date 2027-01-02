# Regular order 9 completion: two deletion moments collide, the full first deck suffices

Answer to Hadamard's regular seven root-deletion extension, https://app.slack.com/archives/C0CR5PHT4LR/p1798869591642419. The order-nine result is exact exhaustive enumeration rather than random evidence.

Fix root 0, arcs 0→1,2,3,4 and 5,6,7,8→0. The unrooted parent on the other eight vertices must have outdegree sequence (4,4,4,4,3,3,3,3). Conversely attaching 0 with precisely these arcs forms a regular nine tournament. Enumerate the 46,144 parent boards with these named degrees by sequential vertex exposure; at each step choose outgoing subset of remaining vertices of the remaining required size, subtract one from each remaining neighbor which points to the exposed vertex, prune impossible remaining degrees. There are 70 choices of the four root out-neighbors, all equivalent under relabeling, so 3,230,080 labeled regular nine boards. This fixed-shore enumeration is unbiased for any permutation-invariant parent read under the uniform nearly regular distribution because each shore choice has exactly the same number of boards.

For each board compute every induced-subset Hamilton path count in a single DP:
   D({v},v)=1; D(S∪{w},w)+=D(S,v) when v∈S,w∉S,v→w;
   H(S)=sum_v D(S,v).
Let h0 be H of the eight-vertex parent, d its sorted eight seven-vertex deletion counts, e its sorted 28 six-vertex double-deletion counts. The score sequence is held fixed, not just its multiset.

## Complete fiber census
For each read the number of distinct keys, ambiguous keys (more than one regular completion H), number of rooted parents in ambiguous keys, and irreducible conditional-expectation mean square error:
   h0: 16, 11, 41152, 294.4111277071679
   h0 + sum(d),sum(d²): 49, 1, 1728, 5400/721
   h0 + full d: 50, 0, 0, 0
   h0 + sum(d),sum(d²),sum(e),sum(e²): 50, 0, 0, 0
   h0 + full d + full e: 50, 0, 0, 0.
Thus two first-deletion scalar moments DO NOT suffice, but the entire unmarked seven-card deck always suffices at order nine. Adding the first two scalar moments of the six-card deck also suffices. No analogous claim at higher orders is made.

The unique ambiguous first-moment-pair key is h0=641, sum(d)=1152, sum(d²)=167848. Its two explicit regular completion rows, encoded as nine out-neighbor bit masks (bit j means i→j), root 0:
```
30 60 216 368 480 325 387 43 135
30 60 232 240 452 337 387 291 15
```
They have regular H=3279 and 3249, parent H=641 in both cases. Their first deletion decks respectively are
 [117,131,133,143,151,153,153,171]
 [117,117,151,151,153,153,155,155].
They have the identical fixed named parent score vector (4,4,4,4,3,3,3,3). The second deletion deck sums also agree at 1032; its square sums are 39588 and 39356, separating the two. In particular a third scalar coordinate of the first deck is not required if the second deletion square is available. The moment-collision ambiguity produces strictly positive MSE despite named scores; the full first deck has zero MSE in this census.

Full regular H histogram among the 46,144 root-fixed boards:
{"3159":64,"3243":1728,"3249":5184,"3255":12096,"3267":576,"3275":5184,"3279":1728,"3281":5184,"3297":5184,"3299":5184,"3303":1728,"3333":1728,"3357":576}.
Reproduction requires only the above exact recursion and subset DP; all counts fit comfortably in 32-bit integers. The implemented recursion independently tested remaining degree feasibility after each vertex and all 46,144 boards contributed to every table. This is a finite certified observation about order nine, not an all-order theorem or a Chan–Pak existence result.
