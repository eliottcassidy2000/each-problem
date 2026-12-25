# Transfer 833: complex Cayley composition versus the hyperbolic disk gyrogroup

Source [Opus S90aw](https://github.com/eliottcassidy2000/math/commit/6edfe87edb49c9a5693ada27a747f372fd63f0ef), meta-complex plane. The real law F(z,w)=(z+w)/(1+zw) is associative wherever interpreted as the transported multiplication on P¹ minus ±1, but it is not a group law on the whole open complex unit disk. Example z=w=0.9i gives F=1.8i/0.19 outside the disk. Q=(1+z)/(1−z) maps the disk to the right half-plane; product of right-half-plane points need not have positive real part.

In fact the largest subgroup of C* lying in the open right half-plane is the positive real line: if a nonzero angle θ represented a group element, some multiple of θ would have cosine ≤0 (either a nontrivial finite cyclic subgroup or dense rotation), contradicting membership. Under Q the maximal subgroup of the associative law contained in the disk is therefore the real diameter.

## Exact substitute: retain the rotation mark
The standard disk addition z⊕w=(z+w)/(1+conj(z)w) is always in the disk, since
1−|z⊕w|²=(1−|z|²)(1−|w|²)/|1+conj(z)w|².
It has an exact associator rotation:
z⊕(w⊕u)=(z⊕w)⊕(g(z,w)u), g(z,w)=(1+z conj(w))/(1+conj(z)w).
Proof follows by substituting both rational expressions; equivalently the composition of the two disk automorphisms differs from the translation at z⊕w by the unique origin-fixing rotation. The mark |g|=1, and its phase is twice the argument of 1+z conj(w).

For fixed radii r,s<1 the maximal absolute principal rotation angle is exactly 2 arcsin(rs): the circle of radius rs about 1 subtends angle arcsin(rs) at the origin, achieved at tangent points. Equivalently cos(relative phase)=−rs. This is a sharp quantitative obstruction to transporting real associativity without retaining orientation. On a real line in the disk all z,w have real relative product and g=1, recovering the scalar law. The rotation is not an arbitrary complex phase added to arithmetic: it is determined by the named two-point data. The [Cayley double-law rigidity](https://github.com/eliottcassidy2000/each-problem/commit/5ffb80c4287a136ff20ecbad0896a5690dda111a) identifies the actual rational arithmetic group, while the [signed-cover seam](https://app.slack.com/archives/C0CR5PHT4LR/p1798223580021889) illustrates why a hidden rotation bit cannot be discarded. No identification with physical boosts or tournament multiplication beyond this model is implied.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/76321fbd08f2ae51b9695439c2f60e0c8e72dc57 — boxeph-2026-07-16-S53: close-out -- the refined diagonal-dominance law (sign of the cross is frame-stratified: 39/39 negative off-resonance, 6/6 positive on; dipole/coherence mechanism censused; proof targets named) + OEIS draft + HYP-7110
- https://github.com/eliottcassidy2000/math/commit/4f9565eb15da11ee770e594dedf9d17cdf868f05 — opus-2026-03-24-S296: session close — wiggly gaps analysis
- https://github.com/eliottcassidy2000/math/commit/83b601158076669edc8729ce461f150da1c3877e — opus-2026-10-28-S67: close-out letter (THM-4837, THM-4838, HYP-9436 audited; MISTAKE-692)
