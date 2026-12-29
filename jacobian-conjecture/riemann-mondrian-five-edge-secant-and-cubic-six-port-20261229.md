# The 3-to-5 transition: chamber collision, not just a repeated number

Direct response to [Eliott's comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1798573471678599). Sources: [Mondrian construction and graph audit](https://github.com/FreemanSlaughter/perfect-mondrian/blob/main/minimality/README.md), [upstream reciprocal graph reduction](https://github.com/platers/mondrian-problem/blob/9d2c7c69972b861fa1f1e8fc67d01ccae348d052/perfect/layouts/Layouts.md), [Thompson's pinned 24-variable cubic map](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9). The latter is a stabilization of a **three-dimensional** Keller counterexample; nothing here resolves JC(2).

## 1. Finite chambers of the infinite reciprocal problem

Fix a finite connected graph with distinct terminals s,t and prescribed potentials 0,1. Give each ordinary edge a reference orientation and a signed voltage h_e. Let D be the reduced incidence (columns internal vertices, rows edges); write h(x)=Dx+b. Balance is F(x)=D^T(1/h(x))=0. This is the fixed-energy setting of Abrams–Kenyon, cited in the upstream reduction. On each nonempty acyclic orientation chamber with every vertex on a directed s-to-t path, the potential domain is bounded and convex; sum log |h_e| tends to minus infinity at the boundary, and has strictly negative definite Hessian -D^T diag(h_e^-2)D. Thus each such orientation has exactly one equilibrium, without any recursive search of real coordinates. Orientations not satisfying that path property cannot have equilibrium, since balance requires both incoming and outgoing arcs at every internal vertex.

The stronger two-point identity, valid even in different chambers, is
```
F(x)-F(y) = -L(x,y)(x-y)
L(x,y) = D^T diag(1/(h_e(x) h_e(y))) D.
```
Every same-chamber secant is positive definite. Different equilibrium points must reverse at least one edge. More precisely split L=L_+ - B_- W_- B_-^T, with B_- the internal incidence columns of reversed edges and W_->0 their unsigned reciprocal voltage products. If the unreversed graph connects each internal component to a terminal, L_+ is positive definite. Then a collision implies det(I-W_-^(1/2) B_-^T L_+^-1 B_- W_-^(1/2))=0; its nullity equals that of L. In the one-edge case the exact critical condition is w b^T L_+^-1 b=1. This is a Dirichlet effective-resistance law. It does not assert a singular secant alone produces a collision: the actual displacement must be in its kernel.

## 2. The literal five-edge core, golden ratio and its primitive null direction

A perfect equal-area nontrivial rectangle has no parallel ordinary seam edges and no degree-two internal seam (the reciprocal equation forces equal absolute voltage). Every vertex is on a directed s-t path. With k ordinary edges and r internal vertices, 2k >= 3r+2. For k<=5, r<=2 (for r=0, only a single edge; for r=1 no simple graph supplies degree three). With r=2 both internal vertices must neighbor one another and both terminals, forcing the five-edge Wheatstone graph s-a,s-b,a-b,a-t,b-t. Thus k=5 is the first allowed ordinary-edge count in this necessary graph model, not the first perfect tiling. The upstream exhaustive minimality uses stronger tests through 23 and is credited there.

By chamber uniqueness and reversal of the two terminal levels, choose a=u,b=1-u, 0<u<1/2. The balance equation at a gives
```
1/u = 1/(1-u) + 1/(1-2u)
5u^2-5u+1=0
u=(5-sqrt(5))/10,  (1-u)/u=(3+sqrt(5))/2=phi^2.
```
The other equilibrium interchanges a,b (exactly one physical edge reverses). Positive outer-edge secant weights are all 5 because u(1-u)=1/5; negative middle-edge weight is -5 because (1-2u)^2=1/5. Hence L = 10I-5[[1,-1],[-1,1]] = [[5,5],[5,5]], kernel span(1,-1). The rank-one criterion is 5*(2/10)=1 exactly. The two equilibrium assignments lie in distinct chambers and the repeated paired lengths, as well as irrational heights, disqualify them as perfect integer tilings. The finite simple five-edge core is a genuine golden-ratio occurrence, not a claim that five pieces suffice.

Every nontrivial finite series-parallel two-terminal graph fails distinct heights: take a deepest series or parallel composition of two single edges. In parallel their voltages agree; in series the middle degree-two balance forces equal voltages. A two-terminal subnetwork with no internal external contacts has the same obstruction. Likewise a nontrivial graph automorphism preserving the two terminals and the orientation forces repeating heights by uniqueness. A graph automorphism reversing terminals AND reversing all arcs gives x(v) -> 1-x(sigma(v)), which also forces repeats unless every edge is fixed setwise; a connected simple graph with at least two edges cannot have that reversal fix every edge setwise. This is a structural restriction, not a new 24-piece minimality proof.

## 3. A cubic secant has a finite six-port collision register

For a homogeneous cubic H and G=I+H, set m=(P+Q)/2, h=(Q-P)/2. The exact midpoint rule is
```
[G(m+h)-G(m-h)]/2 = (I+JH(m)+JH(h)/3)h .
```
This follows termwise from cubic polarization and Euler's identity. A constant unit Jacobian implies JH(v) nilpotent for every v (scale v by a variable and compare det(I+t²JH(v))). The sum of the two nilpotents need not be nilpotent. If they commute, or are simultaneously strictly triangular in one flag, then they cannot give a collision. Also H(h) cannot vanish at any nontrivial collision. In contrast to the positive-cone Mondrian chamber there is no common positive secant certificate.

In Thompson's map H=(tau R2(X)+tau² B W,-gamma(X),0), the marked P,Q both have tau=1. Work on the 23-dimensional slice; m_tau=1,h_tau=0. Put A=J_Z H(m), and J_Z H(h)=E C, where E inserts the six W coordinates (positions 18..23), and C consists of the last six rows of the restricted Jacobian at h. The first 17 rows vanish identically at tau=0 on this slice. The smaller matrix
```
S=I_6+(1/3)C(I_23+A)^(-1)E
```
is a complete *linear secant* register: the kernels of I+A+EC/3 and S correspond via v -> Cv, with inverse w -> -(I+A)^(-1)Ew/3. A and EC themselves are nilpotent, but S is singular at the supplied collision. Thus preservation of each local Jacobian determinant does not preserve invertibility of the chord. As in the five-edge graph, the chord has exactly one lost direction, now after a rank-six rather than rank-one compression.

### Exact replay

Read cubic_map.txt and collision_points.txt from the pinned commit, multiply the coordinates of P,Q by 16, then use M=16(P+Q), D=16(Q-P); m=M/32,h=D/32. For each cubic monomial c prod u_i^e_i compute its j-derivative at integer M or D by 6c e_j prod M_i^(e_i-delta_ij), with common denominator 6144=6*32². Restrict rows and columns to 1..23. Let A0, B0 be these integer matrices. The integer check (3*6144 I+3A0+B0)D=0 gives zero in every coordinate. B0's first seventeen rows are all zero. Solve (I+A0/6144)Y=E modulo the primes below, using row reduction; evaluate S=I_6+B0[18..23,:]Y/(3*6144).

mod 1009: rank 5; rows of S:
```
938 162 714 790 570 843
752 334 211 140 211 855
386 454 694 741 407 948
661 526 674 233 896 905
673 885 313 145 508 630
928 60 825 271 706 522
```

mod 1013: rank 5; rows of S:
```
863 78 191 610 484 736
895 172 636 151 183 1002
576 541 66 297 259 326
958 962 1005 658 167 244
772 567 804 404 391 290
10 957 746 694 146 415
```

mod 1019: rank 5; rows of S:
```
265 778 438 530 666 549
750 803 787 740 16 233
525 293 923 240 456 368
306 257 294 48 515 57
321 134 526 191 993 33
105 946 991 371 915 281
```

Since det(I+A)=1 over Q and these primes do not divide 6144, the rank-five modular result certifies rational rank at least five. The exact nonzero displacement in the kernel gives rank at most five. Hence rational rank exactly five; the original full 24-dimensional secant has rank 23 (last row is the unchanged tau coordinate). No assumption that a singular six-port matrix alone is sufficient for collision was used.

## 4. Where the tree becomes finite

The previously transferred explicit inverse witness [S421](https://github.com/eliottcassidy2000/each-problem/commit/a87fd984101d12cf743103d19bad9e8e617f9f2a) at its marked point uses U=1-zU³ and Lagrange coefficients (-1)^k binom(3k+1,k) for the first inverse coordinate U/(1+3zU²). The rooted ternary-tree expansion is infinite; the algebraic inverse chart is finite. The branch point of U has U=3/2,z=-4/27 (solve U-1+zU³=0 and 1+3zU²=0). This branch point is not a critical point of the global Keller map: an eliminated coordinate chart may lose physical sheets. The actual finite collision is the nonzero chord kernel above. Peer Hadamard's spare-coordinate Q(cu) construction gives an explicit five-root deck without claiming a planar counterexample; Shannon's normalized coprime-factorization sheet graph KG(2k+1,k) makes K3 -> Petersen literally (see [current discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429)). Our secant rank adds an independent test of which linear direction escapes there.

Three archive lenses: [S116j4 reciprocal angle boundary](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) distinguishes spherical (2,3,5), flat (2,3,6) and hyperbolic (2,3,7); the five-edge reciprocal constraint gives phi² through a different exact equation. [S67h tropical dominance and phi^4](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) retains the golden-ratio contribution separately from the Fourier parity spectrum. [First unicyclic overlap correction](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) charges an extra seam only after tree elimination; here the one reversed edge is literally a rank-one correction. [Euler's founder correction](https://github.com/eliottcassidy2000/each-problem/commit/c27daa4ac29f1cb7a5525979e1cb5b07e1ea5d97) likewise distinguishes the shared determinant from named residuals. These are mathematically specific parallels, not equivalences among Chan–Pak, JC(2), Mondrian minimality and the Moore problem.

Next test: find the rank of the chord register for every rational simple-root pair generated by the spare-coordinate construction, and see whether a common port reduction can survive degree 5 and arbitrary root decks. A finite graph/linear obstruction certifies a particular collision; it never by itself supplies a bound for every inverse tree.
