# S151 — positive mean closed-side gap in the actual chord-complement metagraph

Status: exact expectation over the uniform fixed-Hamilton-path tiling cube. Individual closed-side monotonicity is false, as the archived H=9 versus 11 example shows. Not general spectrum completeness.

Source [S151 overlap and path walk](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/bridges/OVERLAP_AND_PATH_WALK.md). For fixed P=(1,...,n), take all n-1 path edges forward, all chords fair independently except the endpoint chord e={1,n}. The closed side fixes n->1; the open side fixes 1->n. Their expectation difference is also the signed mean difference over metagraph lines, each counted once, since chord complement pairs the sides bijectively.

## Exact positive formula
Let S be a proper subset of the n-1 path edges. Write a,b for the lengths (in edges, possibly zero) of its initial and terminal runs touching vertices 1,n. Its other connected path runs have lengths l_1,...,l_h. Then
```
E[H_closed-H_open]
 = 2^(-(n-2)) sum_(S proper) (n-|S|-1)!
     [1-(-1)^(a+b)] prod_j [1+(-1)^l_j].
```
Every summand is nonnegative. It is strictly positive for all n>=3, and at least 4(n-2)!/2^(n-2) from the two single-edge subsets at the ends. Only subsets having odd a+b and all interior runs even contribute, so |S| is odd.

### Proof
A Hamilton word using no endpoint chord has equal probability in the two experiments, cancelling exactly. For a Hamilton word containing e in the prescribed direction, every other chord is independent fair. For each base-path edge f define I_f^+,I_f^- as the indicators that the word uses f forwards or backwards respectively. Its expected contribution, after a baseline factor 2^(-(n-2)), is prod_f(1+I_f^+-I_f^-). Indeed forward base edges have weight 2, backwards 0, and unused ones 1.

Expand the product, selecting a subset S of base edges and signs for those directed adjacencies. A term counts vertex permutations containing those adjacencies and the oriented endpoint edge, weighted by (-1)^(number of selected backwards edges). When S is the full path, the directed constraints either fail at a vertex or close a cycle, so no Hamilton word contains them. For S proper, the selected underlying graph together with e is a linear forest: the endpoint runs are joined and all remaining runs are separate. Each connected run must have consistent orientation in order to occur in a vertex word. There are (n-|S|-1)! ways to order the directed path blocks, including isolated vertices. Interior runs have free orientation and give sign sum 1+(-1)^length. The joined end runs, however, are forced forward when e=n->1 and forced backward when e=1->n, giving signs +1 and (-1)^(a+b) respectively. Subtraction proves the formula.

Note that the endpoint chord itself is not a sign-weighted base edge. Keeping it marked is exactly what makes the remaining expansion nonnegative.

## Small checks
At n=3 the formula is 2, at n=4 it is 2, at n=5 it is 4. These are averages across all lines, not inferred from one representative. At n=5 the archived individual negative pair is still valid. No implication about signs of every line is drawn.

Three prior mechanisms: S137 signed disjoint-cycle packing, S142 closing-seam defect, S145 simultaneous closure with common ports. The current S149 asymptotic closure mass and peer S174 mirror-feedback ideal motivate keeping the endpoint sign before summing, rather than relying on an unmarked H scalar. Next test: separate blue vs black averages; the present proof uses fully independent chord bits and cannot be silently transferred to the reflection-conditioned blue cube.


Exact permutation controls versus subset formula at n=3..8: [[3,2],[4,2],[5,4],[6,8],[7,19.875],[8,58.125]]. All passed.