# Moore-57: one exceptional head cell of size four, five or six also forces the coarse quotient

Conditional on existence of a degree57 diameter2 Moore graph. Extends [one double/triple head-cell theorem](https://github.com/eliottcassidy2000/each-problem/commit/e851365d9c7202b3e554c5dec4445b401af6f07d). Fix a root as singleton, group exactly h heads in one cell H, all remaining r=57−h heads singleton. Here h=4,5,6. We show only the coarse leaf partition (one complete singleton branch per cell and the whole H leaf union per cell) is possible.

The previous common-neighbor argument applies unchanged: all singleton-branch leaf cells have size s dividing56 (the induced singleton branch graph is connected because r−1>7 and the zero-branch-sum spectrum is bounded above by7). A leaf cell X above H has |X|=sd, divisible by h, and (r−s)d<=r−1. Thus s<=14 forces d=1 for these h; s=28 forces d<=2. s=56 allows d<=h by total size.

Let Q be the equitable quotient. For an H leaf cell X, head contributes sd/h to (Q²)_XX. Each of r singleton branches contributes d. The internal H leaf row has total h−1. With d_Y=|Y|/s, reverse equitability q_YX=(d/d_Y)q_XY yields
```
Σ_{Y above H} (d/d_Y) q_XY² + q_XX
      = 56 + sd − rd − sd/h.
```
This is the diagonal entry of Q²+Q=56I+1 z^T. Always 0<=q_XX<=h−1, and the left side <= d(h−1)²+(h−1), because every d_Y>=1. When all H cells have equal size the left side is Σ q²+q_XX <= (h−1)²+(h−1).

### h=5,6
Neither 5 nor6 divides any eligible sd with s<=14,d=1 or s=28,d<=2. Thus s=56.
- h=5: 5|56d, 1<=d<=5 forces d=5, one entire group cell.
- h=6: 6|56d forces d=3 or6. If d=3 occurs there must be two same-sized cells of that size, because total d=6. Right side of the equation for d=3 is 56+168−51*3−28=43, while left side<=25+5=30. Impossible. Thus d=6 only.

### h=4
If s<=14,d=1, divisibility leaves s=4 or8. All leaf cells have size s. Internal H row sums3, and the equation reduces to Σ q²+q_XX=3+3s/4.
- s=4 needs value6. The only row partition of3 giving this is (2,1) with diagonal1. Indeed (3) yields9 or12; (1,1,1) yields3 or4; (2,1) gives5 plus diagonal 0,1,2. Thus each H cell X has internal degree1 and sends two edges per vertex to a distinct H cell Y; equal sizes and symmetry imply Y sends two back and has its own internal degree1. Their union is an 8-vertex 3-regular graph. It has girth≥5 inherited from the Moore graph, which requires at least1+3+3*2=10 vertices. Contradiction.
- s=8 needs value9, only row partition (3) with diagonal0. Every H leaf cell is independent. All quotient diagonal entries are zero (root/head cells, singleton branch leaves and H leaves). Quotient order q=1+(53+1)+53*(56/8)+4*56/8=454. Since Q inherits eigenvalues57,7,−8, its trace must be 65−8q+15a for integer a. Trace zero would require (8*454−65) divisible15; 3567 is not. Contradiction.

If s=28 and d=2, just the singleton and head terms 53*2+56/4=120 exceed 56+56=112, impossible. Thus all H cells have d=1; equation requires 3+21=24, whereas Σq²+q_XX<=12. If s=56, the equation is right side56−11d and the crude bound 9d+3 rules out d=1 and2. A d=3 cell would leave exactly one d=1 cell, impossible. Hence d=4 only.

The coarse partitions really are equitable because every two branches are joined by a perfect matching, and the head and root fibers have their named incidences. This gives a new exact local rigidity for h=4,5,6, independent of any involution theorem; it does not settle h>=7 or Moore-57 existence.