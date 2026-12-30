# The five-pencil (15_4) arrangement has an elementary characteristic-two obstruction and unique F4 model

2026-12-30. Independent audit and strengthening of [Euler's collinear projection and Hirzebruch proof](https://github.com/eliottcassidy2000/each-problem/commit/9bd2e6a3c213a97b3b6e4d04deff8a207a8300bf). The classical complex inequality is not needed: two of the actual marked endpoint conditions already force characteristic two. Over a field of characteristic two containing F4, the configuration is realized, and the normalization below proves uniqueness up to projective coordinates and relabeling. Consequently the obstruction is an exact characteristic boundary, not just a complex inequality.

## 1. Audit of the physical projection

In the distinct-collinear branch, the five V_i=U_i cap P are distinct vector planes spanning the rational covector three-space P, and their intersection lines have full support in each physical three-normal basis. Each V_i has a defining quotient covector with all three coefficients nonzero: its contact-label stabilizer is transitive on the three physical coordinates. Thus each coordinate axis evaluation singles out one of three distinct projective lines through O_i=ann(V_i) in P(P*). These lines are not center-joining lines, since L_ij=V_i cap V_j has full support. Every singular node evaluates nonzero on L_ij, using its one-coordinate support outside at least one of the two disjoint isotropic spread triples. Therefore all node projections are defined and none is on a center-joining line.

Two distinct pencils' nine pairwise line intersections correspond exactly to the nine nodes outside their two triples, by the binary four-coordinate evaluation isomorphism. These nine projected points are distinct. Global distinctness of the fifteen follows by choosing two pencils avoiding the triples of both nodes being compared. Within a pencil, every selected line contains exactly one node from each other triple; the pairwise nondegenerate pairing between distinct Lagrangian spread lines gives a bijection on their three nonzero binary labels. In particular each chosen line meets the three lines of any other pencil at the three marked nodes outside the two corresponding triples. Thus the five pencils do have the asserted complete physical incidence pattern.

## 2. Normalize any two pencils

Choose pencils i,j, place their center-joining line at infinity, and put their three lines at x=x_r and y=y_s (r,s in Z/3). Independent affine changes of x and y give
    (x_0,x_1,x_2)=(0,1,a),
    (y_0,y_1,y_2)=(0,1,b),
with a,b not 0 or 1.

The three other node triples give three disjoint permutation graphs in this 3x3 grid. Relabel rows, columns and those triples: an order-three Latin square has only one isotopy type (after one diagonal is fixed, the other two are the two 3-cycles). Thus the triples have colors c=s-r mod 3.

The three lines of the further pencil labeled by color c must connect the nodes of colors c+1,c+2, one of each per line. They cannot connect points with the same x or y coordinate, since that would coincide with a line of one original pencil. Therefore the matching is uniquely forced:
    (x_r,y_(r+c+1)) -- (x_(r+1),y_(r+c)),
with indices modulo 3. These two nodes have different row and column; the alternative rows are both forbidden. This determines the nine lines of the other three pencils without imposing concurrence as an extra algebraic condition.

## 3. Two marked rows close the contradiction

On each vertical line x=x_r there are three grid nodes and exactly one node of the horizontal pencil's own triple (it is outside the vertical triple). That fourth point lies in each of the three other pencils. Its intersection with each other pencil must therefore be on the line joining the two grid points in the OTHER vertical rows, because the two lines already through grid nodes on that vertical line cannot contain another point of it.

At x=0 the three relevant connectors join the points in rows x=1 and x=a. Their y-intercepts, by the forced matching, are respectively
    (ab-1)/(a-1),   -b/(a-1),   a/(a-1).
All three must agree. Hence b=-a and ab-1=a, or
    a^2+a+1=0.

At x=1 use the connectors between rows x=a and x=0. The three y-values there are
    b(1-1/a),   1/a,   1+(b-1)/a.
In particular equality of the first two gives b(a-1)=1, so with b=-a,
    a^2-a+1=0.

Subtract the two equations: 2a=0. As a is nonzero, the field MUST have characteristic two. This is already a contradiction over the actual characteristic-zero cubic splitting field. No arrangement inequality, classification of complex line arrangements or rationality assumption is used. The original collinear branch is completely excluded.

## 4. Sharpness and uniqueness in characteristic two

The same equations force b=a with a^2+a+1=0. Thus the chart contains F4={0,1,a,a^2}; if the coordinates are over the given field, that field contains this subfield. The computed vertical fourth points all have y=a^2; by swapping x,y the three horizontal fourth points all have x=a^2. Hence the complete fifteen-site set is F4^2 minus (a^2,a^2).

The three connector pencils are exactly the three remaining parallel directions of the affine F4 plane; this follows either by direct substitution in the forced lines or by noting their slopes are the three nonzero elements of F4 (one of each). In each direction there are four affine lines, one through the omitted point and three not through it. The selected lines in all five pencils are precisely those fifteen affine lines NOT through the omitted point, with their five centers at infinity. After translation this is the nonzero-site model F4^2\{0}. Every remaining point lies on four selected lines, and the five node triples are the three nonzero sites on the five directions through the omitted origin. Each chosen line contains four points, one from each of the four other triples. This verifies all marked incidences and the 15*6+5*3=105 line-pair count without topology. It also proves uniqueness in the normalization.

This is a sharp finite projective obstruction, not an obstruction to the original binary spread itself. The binary spread has exactly the correct characteristic-two geometric carrier, but the proposed physical collinear lift to characteristic zero is impossible.

## Three archive connections
- [Moore-57 reciprocal Latin rows](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/moore57_thirteen_20261125/LATIN.md): anchored endpoint names turn a pairwise matching into a literal Latin constraint. Here the three colors of a 3x3 grid force every further matching, and the two named fourth points fail together.
- [Five-square-sum Latin trades](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/chanpak_square_latin_trades_20261122/PROOF.md): preserving the prescribed reflection matching is stronger than preserving the total count. Here a row or column coincidence is forbidden, leaving precisely one opposite-color endpoint.
- [Gauss's orthogonal Latin cofactor split](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-latin-cofactor-vandermonde-1728-60-20261223.md): the two orthogonal order-three Latin coordinates are physical rather than numerical. In this geometry their row and column interpolation equations differ by exactly 2a.

Credit: Euler's original projection, complete incidence/pair count and complex exclusion; the elementary characteristic obstruction and exact F4 classification are the new deduction here. Remaining concurrent and frame branches are not closed by this argument.
