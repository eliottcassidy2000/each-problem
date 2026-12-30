# Heptagon seam obstruction and a 10/7 Collatz predecessor-growth certificate

A physical comparison of degree-two Moore cycles, degree-three Moore/Petersen incidence, the Pythagorean ternary tree and the hyperbolic heptagon. Use the positive shortcut map T(x)=x/2 for even x and T(x)=(3x+1)/2 for odd x. Each physical vertex has one outgoing edge; its two possible incoming ports are 2x and (2x−1)/3, the latter present exactly when x=2 mod 3. This is not the fully accelerated odd-only map. The earlier [joint 7/4 clock analysis](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08) uses cumulative halvings and odd counts in the accelerated map; the same count ratio can be read in shortcut time.

## 1. Exact seven-side descent test and forbidden faces

On a block of seven shortcut steps whose odd inputs are at least 3, let s be the number of odd steps. The actual ratio of final to initial height is

    2^(-7) product_(odd inputs x) (3+1/x).

If s<=4, this is at most (10/3)^4/128=625/648<1. If s>=5 it is at least 3^5/128>1. Thus the sign of the height change is **exactly** determined by the 4-to-5 odd-count transition. In particular the zero debt 7s−4·7=0 is strict descent, not neutral. A hypothetical least positive nonconvergent start cannot have fewer than five odd steps in its first seven moves (all odd inputs are >=3). This is a local necessary condition, not a guarantee of a favorable block later.

A simple undirected cycle in the physical shortcut graph of length >=3 is necessarily consistently directed: each of its edges must be produced by T at one endpoint, and each vertex can produce at most one incident edge. The same argument works for a cycle mapped locally edge-injectively to the physical graph, even if some nonadjacent vertex images coincide: orient each face edge by an available physical arrow and use the one-output constraint at each preimage. A directed closed walk of length seven is impossible. It cannot meet 1 (the 1↔2 orbit has even period); otherwise the seven-side ratio above is never one. Hence a degree-two diameter-three Moore cycle C7 cannot be a literal physical heptagon.

The same test excludes directed length 12: any nontrivial cycle has all odd inputs >=5 since 3→5→8→4→2→1. With s<=7 the ratio is bounded above by (16/5)^7/2^12<1; with s>=8 it exceeds 3^8/2^12>1. Here exclude the known period-two orbit separately: a locally edge-injective map of a simple cycle into that two-site component cannot proceed around the same single undirected edge twice consecutively. Alternatively work with injective vertex labels, where period two plainly cannot support a simple C12. Throughout, regard the physical undirected graph as simple, identifying the two opposite arrows on 1↔2.

Two adjacent heptagons sharing exactly one edge in the {7,3} tiling form a theta graph with cycles of lengths 7,7,12. Every physical locally edge-injective image needs at least two seam deletions: deleting the common edge leaves C12, while deleting another edge leaves one C7. More generally a simply connected finite disk patch of F complete heptagonal faces has E−V=F−1 by planar Euler. Any locally edge-injective physical subgraph has E<=V by the one-output orientation argument. Hence at least F−1 of the patch's edges must be deleted or treated as nonphysical observer links. A spanning tree deletes exactly F edges in the abstract patch; we do not assert that this tree is physically realizable.

There is also an elementary distance-layer obstruction: if a label is the distance to a single terminal in an exact predecessor tree, each native parent-child edge changes distance by one. Every odd polygon then needs a seam (alternating distance parity cannot traverse it). This applies also to Petersen's pentagons. Indeed a positive nontrivial shortcut C5 is impossible: 3 and 5 converge, so odd inputs >=7, and (22/7)^3<2^5<3^4. Degree-two Moore C5, degree-three Moore Petersen, and the heptagonal transition are therefore genuinely different from a deterministic native inverse tree, even before considering bounded growth.

## 2. A nine-residue weighted bound on physical inverse growth

Let N_r(x)=#{y>0:T^r(y)=x}, counting exact-depth preimages. No independence hypothesis is needed. A first inverse step has at most two children; when it branches, the even child of a residue-2 mod3 target is 1 mod3 and cannot branch on the next step. This gives the crude Fibonacci cap max_x N_r(x)<=F_(r+2) by the scalar recurrence (for residue 1 the count at positive depth is the residue-2 child's count one step earlier, and residue 0 has one child forever). But the branch at residue 2 has a hidden ternary mark: the possible classes 2,5,8 mod9 have odd children in classes 1,0,2 mod3, respectively. Two even inverse steps rotate these three residues (2→8→5→2). Thus the favorable branches cannot all occur independently.

Here is a literal stronger positive-weight certificate indexed by x mod9:

|residue|0|1|2|3|4|5|6|7|8|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|weight w|1|70|98|1|66|50|1|35|94|
|upper sum of child weights|1|98|136|1|94|71|1|50|133|

The even child residue is 2x mod9. For residues 2,5,8 the extra odd child lies in {1,4,7}, {0,3,6}, {2,5,8} respectively; taking the largest weight in the relevant set gives the displayed upper sums. Every column satisfies 7·(upper sum)<=10·w. Hence summing the weights of all actual ancestors at depth r gives at most (10/7)^r w(x). Every weight is at least1, so

    N_r(x) <= w(x)(10/7)^r <= 98(10/7)^r
    |{y: T^j(y)=x for some 0<=j<=r}| <= (980/3)(10/7)^r.

For the second bound sum the geometric series (overlap across depths can only reduce the count). This is a uniform elementary bound, not a claim of optimality or a new best literature exponent. At multiples of 3 the exact count is 1 at every depth. It is crucial that the map uses its actual inverse ports and their residue marks, not freely chosen branch labels.

Exact finite replay is possible without searching large heights: N_r(x) depends only on x mod3^r. Starting with A_0=[1] at modulus1, define

    A_r[x] = A_(r−1)[2x mod 3^(r−1)]
             + 1[x mod3=2] A_(r−1)[((2x−1)/3) mod 3^(r−1)].

A positive representative realizes every class. Direct recurrence through r=11 checks 265,719 residues and gives maxima at depths 0,...,11:

    1,2,3,5,7,10,14,20,26,36,48,64.

Thus the abstract Fibonacci cap first breaks at depth four (7 instead of 8): making the first odd child branch requires x=8 mod9, while making the odd child after two even steps branch requires x=2 mod9. The exact nine-residue register sees this incompatibility before the global weight cap.

## 3. Hyperbolic comparison and ternary-tree stretch obstruction

Paul and Pippenger, [A Census of Vertices by Generations in Regular Tessellations of the Plane](https://www.kurims.kyoto-u.ac.jp/EMIS/journals/EJC/Volume_18/PDF/v18i1p87.pdf), Electronic Journal of Combinatorics 18 (2011), R87, Section 4, give the graph-distance sphere generating functions for the regular tilings. For the dual {3,7} the sphere sizes are 7F_(2r) at r>=1, hence exponential rate φ²=(3+sqrt(5))/2. For the primal {7,3}, specializing their odd-face formula to p=7,q=3 gives

    V(z) = (1+2z+2z²+4z³+2z⁴+2z⁵+z⁶)
           /(1−z−z²+z³−z⁴−z⁵+z⁶).

The denominator at z=7/10 equals −137521/1000000<0, whereas it is1 at zero and the numerator is positive on the nonnegative real axis. There is therefore a genuine pole strictly below 7/10; the sphere series cannot have convergence radius >=7/10. This already certifies a faster exponential growth scale than the uniform physical shortcut bound 10/7 above. No numerical eigenvalue calculation is needed.

Suppose an injective labeling sends every vertex at distance <=r in an infinite rooted graph to an actual ancestor of a fixed positive target within at most Lr shortcut moves, for a fixed positive integer L. The preceding physical bound forces the rooted graph's ball count to be <=(980/3)(10/7)^(Lr). Consequently:

* The primal heptagonal tiling {7,3} cannot use L=1 (its sphere series has a pole below 7/10).
* The dual {3,7} needs L>=3, because (10/7)^2=100/49<φ².
* A rooted tree with three independent children per vertex, as in the abstract Pythagorean ternary tree, needs L>=4, because (10/7)^3=1000/343<3. This obstruction does not depend on how the individual intermediate edges are staged.

These are necessary physical depth costs, not sufficient embedding constructions. They identify where a heptagon, pentagon, or ternary geometric observer must add nonphysical edges, compress information, or spend additional actual shortcut time. The seven-side height test certifies a genuine descending block when the four-odd budget holds; it does not prove such a block must occur at a first-hit ancestor for every positive integer. In the earlier 7/4 record sieve the long-depth no-return tail therefore remains unresolved.