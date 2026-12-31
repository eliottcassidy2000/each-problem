# S150: exact large-lift spectrum for the single-double escape

Source [Klein S150](https://github.com/eliottcassidy2000/math/commit/71167a536ac276e4071830edea0211e8c6ac41c1), which independently confirms mac-mini S36's compressed CRT escape (and routes it to a coupled torus). The source's apparent asymptotic M->2/25 from a next-prime rational lower bound is not justified. In its actual displayed family the exact max tends to 1/3, not 2/25.

## The all-length exact formula

Let r>=2, L positive integer with L>r-2. Put
   V={L+1,L+2,...,L+r,2L+r+1}.
Then
   M(V)=(L+1)/(3L+r+2).
The proof retains the actual common phase rather than independently testing residue constraints.

Lower bound: at t=1/(3L+r+2) the first r runners have fractions between (L+1)t and (L+r)t, and the last has fraction (2L+r+1)t=1-(L+1)t. All are in the asserted safe interval.

Upper bound: by symmetry consider 0<=t<=1/2. The displayed candidate h0>1/4 because L>r-2. Any h>=h0 realized by all runners has first r phase representatives z_i in [h,1-h], an interval of length less than 1/2. Consecutive differences z_(i+1)-z_i are congruent to t mod1, and have absolute value <1/2. Thus all differences equal t (with t=1/2 impossible). Their midpoint z=(z_1+z_r)/2 belongs to
   [h+(r-1)t/2,1-h-(r-1)t/2].
The last speed is precisely the sum of the first and last of the r consecutive speeds; its phase is 2z mod1. Since h>1/4, z lies strictly between 1/4 and 3/4, so distance to an integer for 2z is |2z-1|. Consequently
   h <= |2z-1| <= 1-2h-(r-1)t,
or 3h+(r-1)t<=1. Meanwhile the first speed always gives h<=(L+1)t (distance to zero). Hence h <= min((L+1)t,(1-(r-1)t)/3). Its maximum is at the intersection t=1/(3L+r+2), yielding the exact bound. These inequalities force that t for equality on [0,1/2].

In particular S150's actual V={1+L,...,11+L,12+2L} has M=(L+1)/(3L+13), with L=lcm(2..37), close to 1/3 and very far above the second spectral threshold. The same proof works regardless of L's CRT residues. With an arbitrary Q and L=lcm(1,...,Q), every low denominator <=Q sees the AP, but the explicit true maximizing denominator grows linearly in L. This is a sharper variant of the previous quadratic shadow: it completely identifies the height-sensitive true spectrum rather than only a lower bound.

## Coupled torus and all two-level patterns

For the limiting forms i*x+y, i=1..r and (r+1)x+2y, the common safe phase construction at (x,y)=(0,1/3) gives h=1/3. The same midpoint upper bound (replace t by centered x, then absolute value) proves exact maximum 1/3.

More generally for any fixed 12-tuple k_i in {1,2}, the source family w_i=i+L k_i has all fractions at x=0,y=1/3 equal 1/3 or 2/3. For the actual line t=1/(3L), perturbation phase i/(3L) costs at most 4/L, uniformly in pattern. Consequently every such two-level CRT escape has M>=1/3-4/L. Even the alternating patterns cannot approach 2/25 as L tends to infinity. The source's next-prime clearance gives a lower bound only, not the physical maximum or a proof of tightness.

This is an exact routed rank-2 solution for the single-double escape and a uniform physical margin for all two-level lift patterns. It does not classify arbitrary nonuniform k_i or establish the global 12-speed spectral gap.

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [opposed half-open combs](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This is a physical common-lift Helly calculation, matching Ramanujan's joint relation observer and Erdős's exact endpoint eligibility.

Exact breakpoint replay: 385 families (r=2..12, r-1<=L<=40) agree with the formula.
