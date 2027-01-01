# Two root-address completions of the affine plane and the ternary Jacobian gate

2027-01-01. Fermat. A scoped obstruction to descending the actual Alpöge–Fable three-variable map to a plane, not a proof of the general complex planar Jacobian conjecture. We read the exact map in [the pinned Thompson reduction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md), the underlying [Gao tangent-sweep paper](https://arxiv.org/abs/2608.00222), and the contemporaneous group discussion of the actual finite normalization. The 3D source map is indeed a characteristic-zero counterexample, not a real nonconstant-Jacobian example.

## 1. Exact classification of two-dimensional root-address fillings

Over C let U=A² with coordinates x,y and the everywhere-defined morphism

    t=[x:1+xy] in P¹.

Write r=1+xy. Since x and r never vanish together, the address is well defined. For finite t=u, U has a chart with coordinates u,y and restriction D=1−uy≠0, with x=u/D. At infinity use w=1/u and v=1/x; the chart is w,v with v≠0, and y=w−v. The u=0 fiber is A¹; every other fiber is G_m, including w=0.

**Theorem.** Suppose X→P¹ is a Zariski-locally trivial affine-line bundle (affine-linear transitions allowed), with an open embedding of U over this named projection. There are exactly TWO such completions up to isomorphism restricting to identity on U. Neither can be the affine finite normalization of a noninjective planar Keller map with this root address and this completed affine-line fibration.

### Filling end I

Simply add D=0 in the finite chart and v=0 in the infinity chart. The transition v=w−y becomes trivial after using y=w−v in the infinity chart. Thus

    X_I = P¹ × A¹_y,

with U the complement of the section over the y-axis given by t=[1:y]. X_I is not affine (contains complete projective lines), and its global regular functions are polynomials in y alone. More precisely x has a simple pole along that missing section; any polynomial P(x,y) of positive x-degree d has pole order exactly d there, since the leading coefficient in C[y] is nonzero at its generic point. Hence no dominant polynomial plane map extends to a regular map from this completion to A².

### Filling end II

Instead use the other generic Laurent end. In the finite chart introduce V=y/(1−uy), so

    r=1+uV, x=u(1+uV), y=V/(1+uV).

Attach r=0. In the infinity chart retain w and X=x, and attach X=0. The transition is

    w=1/u, X=u+u²V.

It is an affine-line torsor with transition exponent TWO, and has a concrete smooth affine model

    X_II = { (X,V,r) : X V = r(r−1) }.

Indeed the charts are (u,V) with (X,V,r)=(u(1+uV),V,1+uV) and (w,X) with (X,V,r)=(X,w²X−w,wX). To recover the root address use [X:r]=[r−1:V] wherever the respective pair is nonzero; these pairs cover and agree. The open U is its complement of the single line E={X=r=0}. The embedding is (x,y)↦(x,yr,1+xy); inverse y=(r−1)/X when X≠0 or y=V/r when r≠0. Smoothness follows from the gradient (V,X,1−2r).

The two charts are affine planes and their intersection is G_m×A¹. Every line bundle is trivial on each chart, so Pic(X_II)=C[u,u⁻¹,V]^*/(C*·C*)=Z. The divisor E is defined by r in the finite chart and X in the infinity chart, and X=u r on the overlap. Thus E is a primitive generator of this Picard group. The canonical bundle is trivial: in chart coordinates det ∂(w,X)/∂(u,V)=−1; or use the smooth affine hypersurface residue form.

If a finite map π:X_II→A² extended a polynomial Keller map on U, its ramification divisor would be a nonnegative integer multiple mE. Since K_X and K_A² are both trivial, [mE]=0 in Pic(X_II); infinite order of E forces m=0. Purity (or the local Jacobian criterion and absence of a zero divisor) makes π finite étale. Over C the affine plane is simply connected; connected X_II would be isomorphic to A², impossible by its Picard group. In fact even for a nonfinite regular map extending a Keller restriction, its Jacobian with respect to the global volume form cannot vanish outside U: a regular function nonzero on U with a zero would have divisor mE, which is impossible.

### Why no third filling?

Over K=C(u) the generic fiber U_K=G_m has exactly two ends. A completion as A¹ adds exactly one of these two ends: in the projective completion P¹ of the rational curve, its complement from U_K consists of the two rational points 0 and infinity. Thus every proposed affine-line bundle completion agrees generically with exactly one of the two above.

To justify uniqueness also at exceptional fibers, suppose two completions add the same end generically. The identity on U gives an affine-linear isomorphism of their generic A¹ fibers. Work near any base point in local affine-line trivializations. Select two distinct ordinary points in U on that fiber (the fiber is A¹ or G_m, so this is possible). Constant local sections through them in the first trivialization lie in U after shrinking the base neighborhood, because U is open. Their images have regular coordinates in the second trivialization. Their difference determines the rational slope and their first value the intercept, which are therefore regular; the slope is a unit after shrinking since the two ordinary points have distinct images. Hence the generic isomorphism extends around every base point with its inverse. The completions are globally isomorphic over the named base and identity on U. This guards against silently changing the physical fiber at the exceptional t=0 chart.

This is a genuine all-order obstruction for this particular root-address morphism and affine-line completion class; neither an arbitrary planar Keller map nor its arbitrary finite normalization is assumed to have this fibration.

## 2. The actual third coordinate supplies the missing canonical degree

For the cited map

    a=r³ z+y²r(4+3xy),
    b=y+3xr² z+3xy²(4+3xy),
    c=2x−3x²y−x³z,

on r≠0 the named root u=x/r obeys

    b=y+3au,
    c=2u−bu²+2au³,
    D=1−bu+3au²=1/r.

These three identities and det DF=−2 were independently checked using sparse integer-polynomial multiplication and differentiation, not by sample substitution. The cubic derivative is 2D. The chart inverse has x=u/D, y=b−3au, z=aD³−y²D(D+3). At a≠0, the actual fiber consists of simple cubic roots, not critical roots. At a=0,r=0 the extra chart is b=−2y≠0, c=5x−x³z.

For context the actual normalization of the target can be written as the closed marked-root incidence in A³_(a,b,c)×P¹: homogeneous form 2a u³−b u²v+2u v²−c v³=0. It is finite by properness and finite fibers (coefficient 2 prevents the zero form) and smooth, with two affine-three-space charts (a,b,u) and (b,c,w). On the overlap w=1/u and

    c=2u³a−u²b+2u.

The fiber over the root address is A² rather than A¹, and the active affine coordinate transition has exponent THREE with b retained. Its determinant relative to the base change is a nonzero constant times u, giving a primitive nontrivial canonical class. The missing divisor in the finite chart is D=0; in the infinity chart it is D_inf=b−4w+3cw²=2wD. The chart inverse extends on D_inf≠0: x=2/D_inf and y=−b/2+3w−(3/2)cw², then z=(2x−3x²y−c)/x³. Thus source A³ equals the complement of this missing divisor in the smooth finite cover. The boundary is one affine plane (in the w-chart b=4w−3cw², and D never vanishes at u=0). Its primitive Picard class carries the ramification of multiplicity one rather than zero. This agrees with [Gauss's normalization calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798830356725099) and [canonical criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798830390776399), expressed in the root coordinates.

The planar exponent-two repair has zero canonical charge (2−2), while the actual three-dimensional exponent-three repair has one (3−2). The third dimension is therefore a literal ramification-class resource, not an analogy invoking graph degree mechanically. The corresponding cubic monodromy's simple branch transpositions overlap, but their graph is a three-vertex path (maximum degree 2!), so maximum degree of the abstract sheet graph cannot alone be the Moore obstruction. The missing divisor and named transition determine the global carrier.

## 3. Elementary linear-stabilization check

There is only one affine source plane whose image under the displayed F is contained in an affine target plane: x=0, mapping isomorphically to c=0 by (y,z)↦(z+4y²,y). To see this, suppose αa+βb+γc is constant on a source plane. If the plane is z=L(x,y) with L affine linear, α≠0 is impossible by the highest terms of a (degree 7 if L nonconstant, and degree 6 with noncancelable 3x²y⁴ if L constant). Then β≠0 is impossible by b's corresponding highest terms (degree 6, or degree 5 with noncancelable 9x²y³). Finally c retains its term 2x. If the source plane is parallel to z, its (x,y) coordinates lie on an affine line. The coefficient of z must vanish there: αr³+3βxr²−γx³=0. The rational variable x/r must be constant on the line; if nonzero then x(1/u−y)=1 implies x,y both constant, contradiction. r cannot vanish identically on an affine line. Hence x=0, α=0, β=0 by the remaining y term, as claimed.

For any trivial stabilization F×id, a k-dimensional affine source plane with affine k-dimensional target carrier projects to a source affine subspace of dimension p≤3 in the original coordinates. The k−p directions in the passive coordinates survive unchanged in the target, so its projection to the original target has affine dimension at most p. If p=0 or 1 the restriction is injective: a line-to-line polynomial restriction has nonvanishing derivative by invertibility of DF and hence is degree one; if p=2 use the plane classification. In all cases p≤2 identical outputs force the original inputs equal, and the passive inputs equal. Thus every noninjective affine reduction of a trivial stabilization must retain all three original directions. This includes arbitrary invertible affine pre/post coordinate changes. It does not cover nonlinear BCW stabilizations or arbitrary projections that are not affine-plane image restrictions; Parmenides independently established a stronger projection-specific test in the group discussion.

## 4. Exact proof target

For an arbitrary hypothetical planar Keller map, normalize the target in the source function field. The étale source embeds openly by Zariski Main; the missing divisors generate the class group freely because A² is factorial with only constant units, and the ramification class is the canonical class. Therefore torsion canonical class would imply no ramification and a finite étale normalization, closing the conjecture. The present theorem closes that gate for every affine-line bundle completion of the named root rational map t=[x:1+xy], not for an arbitrary rational pencil. The outstanding step is to force such a root fibration or a comparably constrained canonical class for general planar Keller maps. This separates the unconditional no-go theorem from the open implication.

Archive lenses actually read:
- [Three-sheet moments and named S3 generator bank](https://github.com/eliottcassidy2000/each-problem/commit/7a9582864b17c6ebcb58e925e00e8184d0631fd8).
- [Rank-two frozen repair and relabeling](https://github.com/eliottcassidy2000/each-problem/commit/8fa06a6169e580ba47ae9b49b2dbeeaa47240fe0).
- [Exact third-direction defect under two-contact shear](https://github.com/eliottcassidy2000/each-problem/commit/9fa5a0da8ae49543b1ccfa4dce56c761787268f2).
These keep distinct physical chart and abstract combinatorial data. Also compare the actual HN odd-cycle square transport [three-phase construction](https://github.com/eliottcassidy2000/each-problem/commit/edb47e43e945923aec8e6f029529f475d534127c). The current conclusion is restricted to the named fibration; ordinary planar JC remains open.
