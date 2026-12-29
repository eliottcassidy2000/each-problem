# Weighted Keller family: exact exceptional fibers, surjectivity and full symmetric monodromy

Independent audit and extension of Hadamard's overlapping-weight all-degree construction in [the research discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798587198258379). All-degree counterexamples in dimension three are already known: see [Gallagher's public exact atlas](https://github.com/algal/jacobianfun/blob/main/docs/counterexamples.html) and [Gao, arXiv:2608.00222v1, Sections 3–4](https://arxiv.org/html/2608.00222v1) for the prior tangent-sweep mechanism. This note derives the entire fiber read and the monodromy directly for this specific parameterization, not a priority claim for the known generic-degree result. The planar Jacobian conjecture remains open.

## 1. Polynomial and determinant audit

For k>=2 set u=xy, v=x^2 z, A=1+(k+1)u+v, r=1-ku, t=Ar,
f(t)=(2t-(k+1)t^k)/(k-1), F(t)=(t^2-t^(k+1))/(k-1).
Put
P=1+2r/(k-1)-(k+1)A^(k-1)r^k/(k-1),
Q=r+r^2/(k-1)-k A^(k-1)r^(k+1)/(k-1).
At u=v=0, P=Q=0, and Q_u=-k-2k/(k-1)+k(k+1)/(k-1)=0. Consequently P/x and Q/x^2 after substituting u,v are polynomials (only a constant or the monomial u would obstruct the latter). The map G=(xA,P/x,Q/x^2) is defined on all C^3.

In target coordinates X,Y,Z and invariant coordinates U=XY,V=X^2 Z, the quotient is U=A+f(t), V=Ut-F(t). Its Jacobian in (A,t) is A because F'=f; the determinant from (u,v) to (A,t) is kA. The monomial changes of variables have determinants x^3 and X^3. On the dense open set xA!=0, det DG=x^3 A*kA^2/X^3=k, hence identically k by polynomiality. In particular this is a valid Keller family and not a planar Keller quotient.

## 2. Every fiber with X!=0

The inverse equation is the *monic sparse polynomial*
h(t)=t^(k+1)-t^2+(k-1)U t-(k-1)V=0.
For a root t, A=U-f(t)=h'(t)/(k-1). Thus precisely its **simple** roots give points in the affine G-fiber: recover r=t/A, u=(1-r)/k, v=A-1-(k+1)u, x=X/A, y=u/x,z=v/x^2. Conversely every preimage has xA!=0 and gives one such root. The generic degree is k+1. This is an explicit bijection, not just root counting including spurious repeated roots.

The key sparsity identity is
(k+1)h-t h'=(k-1)(-t^2+k U t-(k+1)V).
It implies deg gcd(h,h')<=2, for every U,V. If repeated roots have multiplicities m_i>=2, the sum of (m_i-1) is at most 2. So at most four roots counted with multiplicity can be missing from the affine fiber. The only possibilities for the defect are 0,2,3,4 (one double, one triple, two doubles). Every fiber with X!=0 therefore has at least k-3 points for k>=4, in particular is nonempty. This converts a sparse polynomial identity into a uniform all-target surjectivity certificate, not merely generic degree.

For k=2, an empty fiber requires h to have one triple root t=1/3, exactly (U,V)=(1/3,1/27). For k=3, emptiness requires two doubled roots, h=(t^2-1/2)^2, exactly (U,V)=(0,-1/8). These statements follow by comparing coefficients, and conversely those equations really give no simple roots. The degree-five threshold is literal: every k>=4 is surjective over C, as will also follow on X=0 below.

## 3. Entire boundary X=0

There is exactly one preimage with x=0: P_u(0,0)=-1, Q_v(0,0)=-k, so the restrictions are Y=-y and Z=-k z+b y^2 for a constant b (the coefficient of u^2 in Q). Hence given Y,Z the point is uniquely determined.

Any remaining point has x!=0 and A=0. Then t=0 and P=1+2r/(k-1), Q=r+r^2/(k-1). Solving Y=P/x gives r=(k-1)(Yx-1)/2. Substitution in Z=Q/x^2 yields
((k-1)Y^2-4Z)x^2=k-1.
If the coefficient vanishes there is no such point. Otherwise there are exactly two distinct roots x in C, and each uniquely determines r,u,v,y,z by the preceding inverse formulas with v=-1-(k+1)u. Therefore every X=0 fiber has exactly one point on the parabola 4Z=(k-1)Y^2, and exactly three elsewhere, independently of k. This proves global surjectivity for k>=4. For k=2,3 the omitted targets are exactly the explicit curves in the X!=0 chart, not points at X=0.

## 4. Full symmetric monodromy, all degrees

Fix X=1 and a sufficiently small generic nonzero U. As V varies, the simple-root equation is V=Ut-F(t), a degree-(k+1) one-variable polynomial map. At U=0 its k critical points obey f(t)=0: t=0 or t^(k-1)=2/(k+1). They are all simple (f'(0)=2/(k-1), f'(t)=-2 at the nonzero roots). Their critical values are 0 and -t^2/(k+1), respectively. The only repeated critical values are at antipodal nonzero roots, when present. Each simple critical point persists analytically for small U. The derivative of its critical value Ut(U)-F(t(U)) is t(U), since U=f(t(U)). Thus the difference of an antipodal pair has nonzero derivative at zero. For all sufficiently small nonzero U, the k critical values are distinct and the k critical points are simple.

The covering of the punctured V-plane has connected domain (C minus finitely many points), hence transitive monodromy. A small loop about any one distinct simple critical value transposes exactly two sheets. Loops about these k values generate the fundamental group of the punctured plane, so the monodromy group is generated by k transpositions. Its graph on k+1 sheet labels is connected by transitivity; a connected graph's edge transpositions generate the full S_(k+1). There are k edges counted with multiplicity, so this graph is in fact a tree (no repeated transpositions). The exact affine inverse bijection above transports this monodromy into G itself on the selected target line. Hence global generic-sheet monodromy is also S_(k+1).

This supplies a literal tree-to-symmetric-group transition: k branch contacts, k+1 sheet labels, full S_(k+1). For k=2,4 the sheet sets have sizes 3,5 and the groups are S3,S5 (order 6,120), not the Moore graphs themselves or a platonic classification. On tournament orientations of these sheet labels the generated permutations act on all named arcs; forgetting the names loses the physical monodromy action completely. No claim that this group-theoretic bridge solves the planar case.

## 5. Independent exact example

For k=2, h=t^3-t^2+Ut-V; U=-14,V=-24 factors as (t-2)(t-3)(t+4). With X=1 the three points are (-1/6,-4,-324), (1/7,2,252), (1/42,23,69426), all giving (1,-14,-24). The determinant identity above holds for all inputs; direct exact differentiation at (2,3,4) gives rows (85,12,8),(-8292,-5713,-726),(31464,29424,2662), determinant 2.

Archive lenses: [hexagonal binding line](https://github.com/eliottcassidy2000/math/commit/cfdf2752f5368d1d863080c358efdbfedeac44d4) motivates a named one-dimensional target slice, not a generic lattice claim; [Fourier decay and AP gate](https://github.com/eliottcassidy2000/math/commit/d8dd32d9eb7764f8206ade456175d1b72f1cf5f1) separates explicit analytic factor from the unrestricted target; [depth-three deviation-table collapse](https://github.com/eliottcassidy2000/math/commit/3399855dc9e1f1ca8d08d36d0be93cd4c066c15a) suggests an analytic count rather than an ever-growing census. Related [overlapping-two-ray planar equivalence](https://github.com/eliottcassidy2000/each-problem/commit/974bdc6ea68534b306902cfb4e144f12286ef29e) concerns the unramified A=1 sector; it is not solved by this ramified example.

## 6. The archived 3→5 radical/Platonic threshold is literal in this family

The [July 20 problem atlas](https://github.com/eliottcassidy2000/math/commit/bd7b13d1ce83c678c7338eb495b9afe8619dfdef) records THM-1345's request for a quintic inverse with nonsolvable Galois group. In this particular family §4 proves more than a sheet count: over C(U,V), the degree-(k+1) inverse polynomial has full symmetric Galois group, since its analytic monodromy is S_(k+1). The cyclic-tree description provides generators as transpositions. The inverse coordinates recover t rationally (t=A(1-ku)), so expressing all coordinates of a generic inverse branch by radicals would also express its t root. For degree at least five this is impossible over C(U,V): the splitting group contains nonsolvable A_(k+1), whereas radical extensions have solvable Galois group after taking normal closures. Degrees three and four have solvable S3 and S4, so radical inversion is possible there.

At k=4 the exact first nonsolvable sheet group is S5 of order 120, with commutator subgroup A5 of order 60. A5 is isomorphic to the orientation-preserving rotation group of the icosahedron/dodecahedron. Thus the tree of four simple branching contacts on five sheets generates the first nonsolvable group, whose even subgroup is literally a Platonic solid rotation group. This answers the scoped radical-inversion target of the old atlas on a known-type weighted Keller family, not a new counterexample to planar JC nor a proof about Fermat primes. The arithmetic coincidence 5, 60,120 now follows from actual group structure, rather than identifying a 5-vertex Moore cycle with an icosahedron.
