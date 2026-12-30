# A literal monotone Collatz realization of the hyperbolic heptagrid sector trees

The owner asked to connect the hyperbolic heptagon, degree-two Moore cycles and the infinite ternary tree. [Margenstern's primary construction, §1.1](https://www.numdam.org/item/10.1051/ita:2007045.pdf) partitions the ternary heptagrid {7,3} into a central tile and seven Fibonacci-tree sectors. His [Fibonacci tree work](https://arxiv.org/abs/1904.12135) studies this colored recursion. Its two node types have production B->BW, W->BWW. We realize exactly that rooted sector skeleton with **actual positive integer labels and strictly descending forward Collatz orbits**, not a countability identification. We also retain the 7/4 voltage in Hadamard's [cursor-tree construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798655523257339) and his [hyperbolic development](https://app.slack.com/archives/C0CR5PHT4LR/p1798655577525769).

## 1. Two actual colors, seven actual branches

For a positive odd unit y (3 does not divide y), the accelerated odd successor is U(x)=(3x+1)/2^v2(3x+1). A predecessor is P_k(y)=(2^k y-1)/3. In every consecutive block of six k's, exactly one legal odd-unit predecessor is 1 mod3, exactly one is 2 mod3, and the third integrality-legal choice is a multiple of 3. This is because the allowable parity of k makes 2^k y run through 1,4,7 mod9. Color W=1 mod3 and B=2 mod3. Choose the first admissible k>=2 for each color, and for each W node take a second W via adding six to its first W exponent. This last exponent is distinct. Thus the exact table (ordered as B,W,W where applicable) is
    y mod9   type   k list
       1      W     4,2,8
       2      B     3,7
       4      W     2,6,12
       5      B     5,3
       7      W     6,4,10
       8      B     7,5
All k>=2 and y>1 imply P_k(y)>y. Start at any odd unit y>=5, including a hypothetical periodic or escaping root. Paths with distinct choices reach distinct integers: deterministic forward U recovers each predecessor label and the previous site, and two different depths to the root would give a repeated root along a strictly decreasing reversed path, impossible. Thus the actual selected descendant graph is isomorphic, as a rooted colored tree, to a Fibonacci sector of the heptagrid (white or black root). There is no statistical independence assumption.

To realize the entire seven-sector **spanning tree** from the physical root 1, take the seven initial W roots y_j=P_(8+6j)(1), j=0,...,6. They are all >1 and distinct; apply the table independently in each sector. All points in the image have a certified strictly decreasing odd itinerary to 1. The seven center-to-sector edges have integer 7/4 charges 7-4(8+6j), whose residues mod7 differ by +4 and run through all seven voltage classes. This is a literal sevenfold *phase* circle. Increasing j acts by P_(k+6)(y)=64P_k(y)+21, so the phase rotation is not a height-preserving physical rotation; seven such moves multiply the scale by 2^42. This is the arithmetic holonomy that must accompany the abstract identification. A regular hyperbolic heptagon of {7,3} has angular defect (7-2)pi-7(2pi/3)=pi/3. The deg-2 Moore C7 has diameter3; the heptagrid's primal skeleton is degree3 and its tile adjacency graph degree7. The selected Fibonacci skeleton alone preserves neither all tile neighbors nor the metric of the whole plane. In particular the tile adjacency graph has triangles at each vertex of the primal tiling, whereas our selected inverse graph is a tree. No unmarked graph isomorphism between the entire tiling adjacency and this arithmetic tree is being asserted.

## 2. Quantitative physical growth of the monotone sector

Let g_k=2^k/3. The exact endpoint after a marked path is less than y times product P of g_k. More precisely the lost relative factors are 1-1/(2^k y_current). Each chosen move has k>=2, so y_next/y_current>=(4y_current-1)/(3y_current)>=19/15 for y_current>=5. Therefore sum of the relative errors is at most (1/(4y))/(1-15/19)=19/(16y)<=19/80, and the product of the relative factors is >=61/80. Hence every endpoint satisfies
    (61/80) y P <= endpoint <= y P.
This is an actual affine-carry estimate, not a bare slope model.

Choose s=317/1000 and positive type weights V_B=1000,V_W=1478. For every row the local inequality
    sum_children g_k^(-s) V_child >= V_parent
holds with strict slack. Here is an exact integer certificate: for k=2..12 use lower bounds g_k^(-s)>=W_k/10^6, with
    W=(912839,732770,588222,472187,379042,304271,
       244250,196068,157391,126344,101421).
The lower-bound comparisons are W_k^1000 * 2^(317 k) <= 10^6000 * 3^317, checked as integers. Multiplying each local inequality by 10^6, the six slacks are
    820399542,182482538,144963314,555221060,3058014,2163386.
Thus the weighted branching mass increases at every expansion.

Stop each branch at its first P>=R>1. This is a finite antichain at depth <=ceil(log R/log(4/3)); the final P<=(4096/3)R. Its mass P^(-s)V_leaf is at most 1478R^(-s) per leaf, so there are >= (1000/1478) R^s distinct actual odd unit predecessors with a known decreasing path to y, all having
    (61/80) Ry <= endpoint <= (4096/3) Ry.
Each path takes <=12ceil(log R/log(4/3)) ordinary shortcut steps. This is an unconditional physical capacity for this particular heptagrid embedding, not an improvement of the full inverse-tree exponent in the earlier .87 bank. The center-to-sector edges can have longer k; the bound is uniform from any y>=5 in a sector.

## 3. What the geometry can and cannot force

This construction works in every hypothetical escaping component just as it works in the basin of 1. Consequently the heptagrid sector structure, monotone debt, and positive exponential branching by themselves cannot distinguish components. Hadamard's exact cursor-lift equivalence therefore still needs a *cross-sector arithmetic relation*: close a physical join between the tree rooted at an actual uncovered unit and the basin of 1, or show every component contains a canonical center. The affine map 64u+21 across consecutive sector roots exposes the gap: membership in the same residue-voltage coset is not the same as membership in the same integer component. A proof via hyperbolic displacement must keep that additive seam. One possible next test is whether geometric adjacency omitted from the Fibonacci spanning tree corresponds to any guaranteed physical join on the marked integer sites; it does not do so automatically, as the triangle/acyclic distinction shows.

Archive lenses: [Berggren Fibonacci window and ternary Stern–Brocot stratum](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac) gives the exact child/tree motif; [Zeckendorf Ferrers split sign cube](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e) insists on named split positions rather than just a norm; [Moore closure with two Pythagorean orientations](https://github.com/eliottcassidy2000/math/commit/098fffc807ebc2d7f8c5d31e499bd79d9bbebfb7) separates cubic matching from curvature. The present proof does not use a speculative numerical coincidence.
