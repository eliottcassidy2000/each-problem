# Transfer 2634 — Signed threshold curvature separates high-denominator barcode deaths from endpoint switches

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70283 (June26 S175/HYP-3014). Extends the creative topology/tropical/current packet atlas with a real signed measure on clearance height; uses the zero-gap deck of transfer 2623.

Let B be the largest speed of a set of at least two distinct positive integer speeds. On each zero gap I, the strict safe length at h>=0 is
 ℓ_I(h)=(min_w(r_w−h/w)−max_v(l_v+h/v))_+.
Before its peak M_I the difference is concave, strictly decreasing, piecewise affine. At a change of endpoint owner its slope jumps downward; at M_I the slope jumps upward to zero. Hence on (0,1/2] the distributional second derivative of the scalar safe mass μ(h)=Σℓ_I(h) is a finite signed atomic measure, with negative masses from same-direction owner switches, and positive masses from deaths. At ties between events of different components they can cancel.

## High-denominator theorem
If a positive critical height in reduced form m/q has q>B, it cannot be a same-direction owner switch. Its threshold curvature atom consists exclusively of positive peak deaths; each such peak has exactly two distinct active speeds a,b with a+b=q, and contributes mass 1/a+1/b=q/(ab). Thus the scalar curvature at those heights is cancellation-free and every positive coefficient certifies a genuine marked pair-death somewhere. This recovers strictly more than the maximin or total safe mass at one threshold.

Proof: a switch of two distinct left owners has l_a+h/a=l_b+h/b with l_a=i/a,l_b=j/b. Clearing denominators gives h=(a j−b i)/(b−a); the denominator divides |b−a|<=B−1. The right case is identical. At a non-half peak t0=p/d reduced, its height denominator divides d and d<=2B−1 by transfer 2615. Hence q>B forces d=q. The two-sided signed-class lemma (transfer 2625) gives exactly two owners as no residue occurs twice when q>B. Their opposite slopes imply q|(a+b), with a+b<=2B−1<2q, hence a+b=q. Near the death on its left the endpoints are linear with slopes +1/a and −1/b in h; the derivative jump to zero is as stated. A common 1/2 cusp has denominator2 and does not occur in the high band. Summing the slopes proves the distributional claim. 

Quantitative consequence: for q>B, a,b≤B and a+b=q imply 4/q<=q/(ab)<=q/[B(q−B)]. If K peaks die at height m/q and curvature mass C is read, then C B(q−B)/q<=K<=C q/4, with integer rounding. The mass may still mix several named pairs, so this is not exact owner recovery at every height.

At lower denominators a genuine peak death can be masked by a same-side switch. That is why a scalar signed current remains weaker than the named barcode. The result isolates an explicitly safe band of this quotient without asserting that the band contains every LRC extremum.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/e2da65ab3629ad2d4082b25aa88261a728b98231 — 24-cell triality: distinguish local face events from a global count
- https://github.com/eliottcassidy2000/math/commit/acb7bdb217ec581008dcb5906d95a14be6a13b64 — full-frame sign census: a signed distribution need not be uniformly positive
- https://github.com/eliottcassidy2000/math/commit/ca78083c7b478f04d4b531f86461d0046b01fa48 — beta2 structural audit: inclusion data beyond a Betti scalar

Peer parallel: Lagrange's exact rational peak continuation preserves named owner ties until the first wall. Here the denominator detects a band in which upward and downward slope events cannot coincide.
