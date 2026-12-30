# An actual ordinary three-node cubic fourfold with a rational finite-base point but no rational line through it

2026-12-30. This converts the [cyclic trace index-three theorem](https://github.com/eliottcassidy2000/each-problem/commit/73b09e4807fdcef4fc91ccd02370b64aa83029b1) into a concrete obstruction to the proposed tangent-line decoder for a rational finite-base point. This is NOT a fifteen-node transitive counterexample and NOT a counterexample to cubic rational solubility: the parent has a rational point.

For any cyclic cubic number field K/Q put, in six rational coordinates (x in K and s,t,u scalars),

    F=N_K(x)+Tr_K(x)(st+u²)+s²u+2st²+t³/4.

Theorem: F defines a geometrically integral cubic fourfold with exactly its three ordinary conjugate nodes, and p=(0,1,0,0) is a smooth rational finite-base point. No line defined over any finite E/Q of degree prime to three on X passes through p. In particular a quintic field does not fix the line obstruction. All statements about nodes are checked geometrically below, not merely by counting rational points of a special reduction.

## The no-line proof

At p the only nonzero first derivative is the u-derivative, so a line through p lies in u=0. Over E, K⊗E is a field (K/Q cyclic cubic and [E:Q] prime to three). The norm plane s=t=u=0 is E-point-free. A line through p must therefore have projecting direction independent of p in the (s,t)-plane; otherwise it intersects the norm plane at an E-point. Normalize its graph as x=tw, with z=(s,t,0). Substitution gives

    F(tw,s,t,0)=st²(Tr(w)+2)+t³(N(w)+1/4).

So a line exists iff Tr(w)=-2, N(w)=-1/4. Set y=w+1, so Tr(y)=1. Newton's cubic identity says for r=Tr(y),
    4Tr(y³)-r³=3r³+12N(y-r).
Indeed N(y-r)=N(y)-r e2(y) and Tr(y³)=r³−3r e2+3N(y). Consequently the two conditions on w give a point on the anisotropic cyclic trace cubic over E. The preceding index-three theorem excludes it.

The same identity also gives the projective equivalence of that genus-one curve with a trace hyperplane section of the norm equation N(w)=-r³/4, Tr(w)=-2r. Thus the tangent auxiliary can have genuine index three, not simply a failed search.

## Exact geometric ordinary-node certificate

Split K over the algebraic closure and use three x-coordinates x1,x2,x3. Set a=x1+x2+x3 and q=st+u². The form is x1x2x3+aq+s²u+2st²+t³/4.

At u=0 the derivative in u forces s=0 and then the t derivative forces t=0. Thus the only singular points there are the three coordinate points of the x-plane. At each, e.g. x1=1, the affine quadratic part is x2x3+st+u², nondegenerate in characteristic zero. These are three ordinary double points.

It remains to exclude every singularity with u≠0. Set u=1. The three x-partials give x2x3=x1x3=x1x2=-q. Consider two cases.

1. q=0. At most one x-coordinate is nonzero, N(x)=0, and st=-1, so t≠0, s=-1/t. The s and t gradients give a=2/t²−2t=−4t+3t³/4. The equation F=0 then gives:
    P0=8+8t³−3t⁵=0,
    R0=4−8t³+t⁵=0.
These are coprime: modulo 11 the successive Euclidean remainders in increasing coefficient order are [9,0,0,6], [5,0,4], [9,9], [9]. The leading coefficients of both original polynomials are nonzero mod11. In particular the rational resultant is nonzero.

2. q≠0. All three x_i equal x≠0 with q=−x². The s derivative gives s=−3xt/2−t². If t=0, then s=0 and x²=-1; F=-2x³+s²+2st²+t³/4=2x≠0. If t≠0 the t derivative reduces to
    18x²+36xt+16t²−3t=0.
The q identity is 2x²−3xt²−2t³+2=0.
Subtract nine times the latter from the former: A x+B=0, with
    A=36t+27t², B=−18−3t+16t²+18t³.
At t=-4/3, the only nonzero root of A, B=-254/9≠0. Hence x=-B/A. Substitute into the q identity and the cubic equation (the latter becomes -8x³+9x²t²−4t⁴+t³=0):
    P=2B²+3BA t²+(2−2t³)A²,
    R=8B³+9B²A t²+(t³−4t⁴)A³.
The actual coefficient lists, low to high, are
    P=[648,216,1458,456,-28,45],
    R=[-46656,-23328,120528,286200,53244,-420840,-480853,-127224,5832,-3645].
Both leading coefficients are nonzero mod11. The Euclidean remainders of P,R mod11 (first remainder P itself) are
    [10,7,6,5,5,1],
    [6,6,2,6,7],
    [6,10,8,7],
    [3,6,10],
    [2,1],
    [9].
They are coprime over Q. This finite resultant contradiction excludes all singularities in the affine chart over the algebraic closure, not only F11-rational ones.

There are therefore exactly three ordinary nodes. The hypersurface is geometrically integral: a repeated component or two distinct components of a reducible hypersurface in P5 would give a positive-dimensional singular locus.

## Arithmetic conclusion and scope

This is an explicit realization of the blocked plane-cubic decoder, with the q_i all the same nonsingular conic st+u² and p in the finite base. It has actual rational points, but that rational base point cannot be converted into a rational line through itself, even after any prime-to-three extension. The global fifteen-node chart may impose extra restrictions absent here. This does not rule out a different line elsewhere, a rational point converter, or the conditional primitive-recursive algorithm.

Archive lenses: [moving monic critical curves](https://github.com/eliottcassidy2000/math/commit/108b2eccfab5fecd49acde901780532403a38888) keep actual critical-value guards rather than an inferred inverse; [mixed Platonic eight tangent sieve](https://github.com/eliottcassidy2000/math/commit/2a4c4efddd523cb4181ebb30f0b0c23472ddbbb9) keeps a named tangent separate from global representability; [Tribonacci all-prime trace-norm clock](https://github.com/eliottcassidy2000/math/commit/26630bd5621c9f53ee6b5cce5bd67d28a0c9affa) illustrates the difference between a separable residue test and the global norm. The reviewed [quartic smoothing converter](https://github.com/eliottcassidy2000/each-problem/commit/6468339ad7a5a0a369e283d1d6d841d69deb6a33) would descend a supplied quintic line, so this explicitly separates its input condition from existence of a marked point.
