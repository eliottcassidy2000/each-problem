# No affine-plane linear target section of the supplied three-variable map
2026-12-29 — exact continuation of [simple-root compactification](https://github.com/eliottcassidy2000/each-problem/commit/9a268bd4710b11839ccf2371cf6567c778179681).

Let F=(a,b,c) be the supplied three-variable polynomial map with r=1+xy. For every nonzero complex linear functional L=αa+βb+γc and every δ∈C, the entire source hypersurface X={L(F)=δ} is **not isomorphic to A²_C**. This rules out all linear target slicing as a straightforward way to obtain a planar polynomial Keller map from that seed. It does not rule out nonlinear slicing or other reductions.

Write L(F)=A(x,y)z+B(x,y). Its coefficient
```
A=αr³+3βxr²−γx³
```
is nonzero, since the coefficient cubic α+3βt−γt³ is nonzero. Let D={A=0} in C² and Z={A=0,B=δ}. Projection (x,y,z)→(x,y) is an isomorphism above C²\D and is the product Z×A¹ above Z. The zero locus D is a disjoint union of reduced curves indexed by distinct projective roots of the binary cubic αS³+3βTS²−γT³. Multiplicities do not matter here:
- root 0 gives x=0, an affine line;
- root infinity gives r=0, a copy of C*;
- finite nonzero root t gives x−tr=0, equivalently y=1/t−1/x with x≠0, a copy of C*.
These are disjoint in C² (x=r=0 is impossible). Each is defined by a nonconstant irreducible polynomial.

Three possibilities give a complete obstruction.

1. If Z contains any whole component E of D, its defining polynomial divides both A and B−δ, so X contains E×A¹ as a component and also has a component dominating the complement of D. Hence X is reducible and cannot be A².
2. If Z misses a component E, its defining polynomial has no zero on X and gives a unit in the coordinate ring (Nullstellensatz). This unit is nonconstant because projection X→C² is dominant. An affine plane has no such unit.
3. Otherwise Z meets every component in a nonempty finite set. Compactly-supported Euler characteristic is additive and multiplicative, so
```
χ_c(X)=χ_c(C²\D)+χ_c(Z×A¹)
      =1−χ_c(D)+#Z.
```
χ_c(D) is 1 if x=0 occurs and 0 otherwise: each C* contributes zero. If D includes any C*, the intersection count #Z is at least the number of its components, so χ_c(X)≥2, unlike A². If D contains only the x=0 component, the binary cubic has only root 0 and L is proportional to c. But c=0 identically on x=0, so Z either contains or misses the entire line; case 3 is impossible.

This is independent of the discriminant sign or the size of the fibres. The same proof works for any z-affine hypersurface over C whose coefficient zero set is a disjoint union of lines and punctured lines, with at most one line, except that for a sole line one must exclude a finite singleton attachment. The topology of the entire surface is the obstruction even though the remaining target coordinates are locally nonsingular on a smooth fibre.

The three exclusive mechanisms recall the historical [Fano hidden carry corner](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/balanced_p2qr_fano_carry_planar_jacobian_20261209.md), [cube-marked five-state model](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/cube_marked_ternary_platonic_local_20261209/README.md), and [Gauss's physical fifteen](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gauss_moore_fifteen_and_simplex_ternary_lifts_20261213.md): retaining actual attachment loci rather than merely rank or a determinant is essential. The exact no-linear-section result concerns the supplied 3D seed, not the general planar Jacobian problem.
