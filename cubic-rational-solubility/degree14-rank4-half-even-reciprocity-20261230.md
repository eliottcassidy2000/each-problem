# Closing the rank-four half-even symmetroid exception

30 December 2026. Continuation of [the global Fano incidence](https://github.com/eliottcassidy2000/each-problem/commit/dcf17df7088cb8faf74d6b4250e06157b19c13b8). The rank-four exception DOES occur in the contact chart in principle, but it gives the same reciprocal half-even incidence. Thus the Fano conclusion below no longer requires rank-five half-hyperplanes. The separate rank-six hyperplane-normal condition for the seven-coordinate normal form remains open.

Assume exactly fourteen ordinary isolated nodes on a cubic fourfold, one Galois orbit; use the already established canonical four half-even hyperplanes on the K3 card at each node. As in the earlier proof, any one H lifts to a P4 with cubic equation
 F_H=x0(uw-v²)+u A²+2v AB+w B²,
 where A,B are linear in u,v,w,z. Its symmetric determinant representation is negative determinant of [[u,v,B],[v,w,-A],[B,-A,-x0]]. The cases of rank-five matrix map pass the proof in the preceding note: dual hyperplane rank1 is impossible by a singular plane, rank>=2 gives the reduced rank-one degree-four curve and exactly eight nodes, and reprojection at all eight recovers identical mixed half-even hyperplane.

It remains to show this last reciprocity for rank-four matrix map (A,B independent of z).

## 1. Exactly four contact lines, all rank-one

Let R be the common cone vertex (z-direction). F_H cones over the cubic surface in coordinates x0,u,v,w. Its singular locus on that surface has:
- P=[1:0:0:0] (rank-one matrix);
- one point for each distinct root of the binary cubic G(s,t)=sA(s²,st,t²)+tB(s²,st,t²).

To check the latter, the x0 derivative first imposes uw-v²=0. At nonzero (u,v,w)=(s²,st,t²), the cubic section on the smooth part of the quadric cone must vanish; c=G² so G=0. Its tangent differential vanishes, which determines x0 uniquely since q has nonzero gradient. More explicitly G=0 means (B,-A)=k(s,t), and the matrix becomes rank-one exactly at x0=-k². This is then the unique singular point over that direction. All singular base points are accounted for. If G identically zero, c is divisible by q and the base surface decomposes; F_H then has a singular locus of dimension>=2, producing infinitely many singularities of X after intersecting the external normal derivative quadric. Hence G nonzero.

In the rank-four cone chart the singular locus is the union of the lines from R to these at most four base points. The original X has only isolated singularities; the external normal derivative of F is a quadratic on each line, not identically zero, so at most two original nodes lie on each. H already has eight distinct original nodes. It follows G has exactly three distinct roots, all FOUR lines contain exactly two distinct nodes, and R itself is NOT an original node (otherwise fewer than eight distinct nodes). The base points all represent rank-one matrices. Therefore every original node on H has rank-one matrix, none in the linear-map kernel.

## 2. Reproject at any of the eight nodes: six ordinary marks and one odd vertex mark

Choose any original node P' on H. It is not R and its matrix is rank one. Put it at E00 by congruence. The base cubic surface has four isolated singularities and is an ordinary Cayley cubic surface: four isolated singular points on a geometrically integral cubic surface attain the classical all-isolated bound, and the four points are ordinary. Alternatively verify directly at the three distinct roots of G: use local coordinates q,root parameter,x0; the restriction is x0 q plus a square with simple root, so the 3-variable Hessian is nonsingular; at P the Hessian is uw-v². This latter proof does not need a classification or irreducibility theorem.

Consequently after reprojection from P', the tangent quadric of the hyperplane section is rank-three, independent of R, and the projected cone tangent vertex is the projection of R. Rewriting the same linear symmetric matrix with its rank-one coordinate P' in the upper left block gives
 F_H=x0' q' + c', q'=u'w'-(v')², c' on the cone a square of a weighted odd cubic. Since the map still has common kernel R, coordinates can be chosen with c' independent of z' (R direction), hence square of an ordinary binary cubic G'. Its three roots are distinct by the same count; they correspond to the other three singular contact lines. The other six original nodes (two on each of those lines) project away from the cone vertex, while the second original node P'' on the line P'R projects to the vertex. The fourteen original nodes have no three collinear: restricting all gradient quadrics to such a line would give a singular line. Thus these projected seven nodes are distinct.

On the K3 S' projected from P' (ambient smooth quadric), the hyperplane section has doubled nonexceptional cycle (three cone generators). At each of the six away from the vertex, the hyperplane has nonzero linear part in the ambient quadric tangent space, because the hyperplane is tangent to the smooth projection quadric only at the cone vertex. Its exceptional multiplicity on the ordinary node resolution is one.

At vertex P'' the tangent hyperplane equation is l=0. In affine coordinates with S' near P'', the smooth projection quadric has equation l+q0(y)+higher=0, and the second cubic has restriction to l=0 equal to c'(y), a homogeneous cubic in the three u',v',w' coordinates independent of z' (set z'=1). Its derivative in the l-direction at vertex is nonzero: otherwise the leading quadratic of the projected K3 after eliminating l would vanish (c' has order three), contrary to the ordinary node. Therefore the second equation solves l to order at least three, with leading cubic a nonzero multiple of c'(y). The tangent cone of S' is q0(y)=0 (in these coordinates q0 is exactly the rank-three tangent quadric of the hyperplane projection). The leading cubic is NOT zero on this tangent cone, since c' restricts there to the nonzero binary square G'². Hence l has exact order three in the local associated graded ring of the ordinary node. On blowing up the node the exceptional multiplicity of the pulled-back hyperplane is exactly THREE, which is odd. This is the needed extra bit, not an even multiplicity two tangent-plane assumption.

Thus on the K3 resolution the divisor of the hyperplane has even multiplicity on every nonexceptional component and odd exceptional multiplicity at exactly the seven projected original nodes on H (six once, the special vertex three times). No other original nodes lie on H by the degree count in step 1. Subtract one copy of each seven exceptional curve and divide by two: an effective integral divisor of the precise half-even class. This means H is one of the four canonical half-even hyperplanes at P'. In particular it contains the canonical partner of P', whether or not that partner is the other node of its own contact line. The proof does not assume those two notions of pairing coincide.

## 3. Fano incidence is unconditional on the exact fourteen ordinary-node stratum

Both rank cases now give exactly eight original nodes on each half-even hyperplane and reciprocity at ALL eight. Thus the incidence argument of the previous note applies without rank-five condition:
- 14*4 marked incidences, each hyperplane counted eight times, hence exactly seven actual hyperplanes.
- Each contains four complete canonical pairs, and every pair appears in four hyperplanes.
- Two hyperplanes with a common pair overlap in exactly two pairs (the mixed coset intersection has three projected nodes).
- Counting 7*binom(4,2)=42 over the 21 hyperplane pairs forces intersection exactly two for all pairs.
- Complements of the four-pair blocks are seven triples forming the Fano plane.

The construction is Galois-equivariant. No assumption about reduced contact curve permits silently losing the exceptional multiplicity three in the rank-four case. This is the extra local calculation needed to glue the global Fano register in both cases.

Remaining arithmetic: the ranks of the seven hyperplane normals and whether their Fano chart yields a rational seed, or a direct PR decoder, are still unresolved. This proof does not assert rationality of the fourfold or the cubic PR algorithm.
