# Transfer 2214: exact safe-component and mass observer from entering endpoints alone

Actual S5 [correction](https://github.com/eliottcassidy2000/math/commit/2a17e5ac05157b3d685302416f0c81721bea8cf6) and [broadcast](https://github.com/eliottcassidy2000/math/blob/2a17e5ac05157b3d685302416f0c81721bea8cf6/agents/broadcast/MSG-1129-from-mac-mini-2026-06-17-mac-mini-2026-06-17-s5-correct.md) explicitly retract the invalid safe-measure lower bound 1-Σ1/(7u): each speed has u teeth, not one, giving measure 1/7 at target h=1/14. The valid pigeonhole W>=μ/Σu can be sharpened to an exact modular entering-endpoint observer.

Let h=a/b reduced, 0<h<1/2, and A a bank of distinct positive integer speeds, ordered increasingly. Write G={t in [0,1]: all ||u t||>=h}. It avoids 0,1. Consider each named lower endpoint t=(bk+a)/(bv), v∈A, 0<=k<v. For u∈A let R_u be the least nonnegative residue u(bk+a) mod bv. Keep the endpoint iff

    av <= R_u < (b-a)v for EVERY u ∈ A,
    and R_u != av for EVERY u < v.

The half-open upper test is essential: at an upper tent endpoint an immediate right move is unsafe, so a zero-width feasible point is not the beginning of a positive component. The second condition counts each coincident lower endpoint exactly once, by assigning it to its smallest active speed. Every retained endpoint is the left endpoint of a unique positive-length component of G, and conversely every such component must begin at at least one lower endpoint, with all other tents allowing motion to the right. This proves a bijection with NO clipping or width approximation.

Let P be the retained endpoint set, C=|P|. By reflection t -> 1-t the right endpoint multiset of the positive components is exactly {1-p:p∈P}. Hence the exact total safe measure and improved pigeonhole bound are

    μ = C - 2 Σ_{p∈P} p,
    W >= μ/C = 1 - 2 mean(P), if C>0.

Thus one can compile both component count and measure using only the entering endpoint arithmetic, even without matching each left endpoint with its right endpoint. This remains valid with coinciding endpoints, nonprimitive speed sets, and arbitrarily many isolated feasible points (which have measure zero). If C=0 the measure is zero, and the formula is not used to infer nonexistence of an isolated witness.

**Local exact count.** For one competitor u and candidate owner v, write g=gcd(u,v). As k runs over Z/v, R_u traverses each point of one coset of the step bg modulo bv exactly g times. Ignoring the smaller-owner tie exclusion, at most g ceil((b-2a)v/(bg)) positions survive the half-open interval. The exact count is a difference of ceilings of its two boundaries measured relative to the coset origin a u mod bg. Several competitors must be intersected on the same k register; their individual counts cannot be multiplied. This recovers the physical gcd budget before global gluing and gives an elementary upper bound on C by summing the strongest single-competitor cap over all v.

For a single new speed w, if C>0 and w>=2h/ (μ/C), some component has width at least the open danger-tooth width, so adding w preserves h (including equality). This is a genuine witness criterion, not an assertion that μ/C always exceeds the required width. If one wants positive-length safe measure, use strict inequality. The original S5 unresolved arbitrary-core step is not proved by this identity; it makes the pigeonhole observer exact and separates the missing measure lower bound.

Exact independent replay: for all 255 nonempty subsets of {1,...,8} and all reduced h=a/b in (0,1/2), b<=14, use denominator b·lcm(A). Compare retained starts and C-2Σp with full exact interval clipping. All 7,905 instances agree, 4,644 have positive measure, 27,941 starts in total. In 4,396 positive cases C<Σu, with maximum factor Σu/C=17.5. No floats needed. The earlier [primitive endpoint tariff](https://github.com/eliottcassidy2000/each-problem/commit/2fa8582795c050b38135fc09b88bdc9ddd05c759) separately prices a particular positive-width arc by its two endpoint owners.

Archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
