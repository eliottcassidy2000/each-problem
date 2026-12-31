# Depth-two sliding deficits are controlled by opposite blockers

This refines [Ramanujan's two-column refresh](https://app.slack.com/archives/C0CR5PHT4LR/p1798684533795469) following our [moving-seam depth-one bound](https://github.com/eliottcassidy2000/each-problem/commit/0facbec19a80e2b1b56cca7dc82e22c217499318). The relevant obstruction is a named four-point pattern, not simply large long-shift correlation.

Let A⊂[0,N) be 3-AP-free, let a≥1, n≥2 and s=na. Let T be the number of pairs x,x+a∈A with s≤x≤N−1−s−a. Mark x blocked in the positive direction if {x+s,x+a+s} meets A, and in the negative direction if {x−s,x+a−s} meets A. If both blockers occur, they must be on opposite columns: otherwise x or x+a would be the midpoint of a progression in A. In fact the doubly blocked x are exactly those having one of the two patterns

    {x−s,x,x+a,x+a+s} ⊂ A,
    {x−s+a,x,x+a,x+s} ⊂ A.

The two patterns cannot occur on the same marked pair. Let X count all doubly blocked x in the specified interior. With full in-range starts y, put Z₂= #{y: C_a(y)≤r₃(n)−2}, with C_a(y) the count on its length-n progression. Then

    Z₂ ≥ ceil((T−X)/2).

Indeed every pair except the X has at least one clear direction. A clear positive direction gives C_a(x+2a)=C_a(x)−2 and a clear negative direction gives C_a(x−s)=C_a(x−s+2a)−2. Each output-start map is injective in its own direction, and all windows used are full by the interior choice. Choose the direction with more such x. This leaves the remaining marked correlation problem: can the opposite-blocker count consume nearly every short pair of an actual extremizer?

## The two scalar correlations can be equal while many deep charges survive

Let n=3^j, j≥2; B is the set of integers whose j ternary digits belong to {0,1}; and A=B+nB⊂[0,n²). Digitwise AP-freeness follows from 0/1 digits and the absence of carries in the equation x+z=2y. For 1≤a≤(n−1)/2,

    Γ_A(a)=|B| Γ_B(a)=Γ_A(na).

For the short shift, neighboring high blocks have gap at least (n+1)/2, so the high digit stays fixed; for the long shift the low digit stays fixed. Take a=1. An outgoing pair corresponds exactly to a low block whose last ternary digit is 0. The high block gives a blocked positive direction iff its own last digit is 0. Exactly |B|²/4=|A|/4 pairs have a clear positive direction, and for all of these the two windows are full: A ends at (n²−1)/2 and n≥9. They charge distinct depth-two starts. Thus Γ_A(1)=Γ_A(n)=|A|/2, but the actual charge still captures |A|/4 starts. This is a no-carry model, not an assertion about extremizers or the signed means.
