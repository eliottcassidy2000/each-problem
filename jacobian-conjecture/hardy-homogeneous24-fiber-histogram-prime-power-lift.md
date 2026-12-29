# Exact finite fibers of the 24-variable cubic lift at all good prime powers

This extends [the independent reconstruction and three-variable histogram](https://github.com/eliottcassidy2000/each-problem/commit/9de283f9034220c4874507e01923a9b6b8783012) of [Thompson's pinned reduction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9). No 24-dimensional enumeration is needed.

Thompson's low map f_low on 17 variables is a chain of seven stable equivalences of normalized seed f. Its quadratic/cubic decomposition R2,R3=B gamma gives N on 23 variables by N=(R2+BW,−gamma). For each scalar s≠0, the map I+sN equals a composition of the following explicit polynomial maps:

    (X,W) -> (X,W−s gamma(X))
    (X,W) -> (s^−1 f_low(sX),W)
    (Y,W) -> (Y+sBW,W).

The first/third are shears, and dilation conjugates the middle map to f_low×identity; all are valid over fields of characteristic >3. Thus their fiber-size distribution is exactly that of f×identity in dimension 23. Left/right automorphisms give bijections of source points and target points even when f is not injective.

On the 24-variable homogenization G=(Z+tau³N(Z/tau),tau), fixing tau≠0 and dilating Z by tau gives I+tau²N, so the same statement holds for every nonzero tau. At tau=0 the first 17 coordinates are unchanged and the last six are translated by −gamma(X); hence a shear and all fibers singleton.

Let q be a finite field order with characteristic >3, and let t=(q−1)(q²+2)/6 be the exact number of three-preimage targets of f. Then the complete histogram for G is:

    M3=(q−1) q^20 t = q^20 (q−1)^2 (q²+2)/6,
    M0=2 M3,
    M1=q^24−3 M3,
    all other Mj=0.

The nonzero homogenizer choices account for q−1, and the twenty extra identity coordinates for q^20. In particular the limiting three-fiber proportion is 1/6, despite the cubic homogeneous presentation in 24 variables. At q=5 exactly 72*5^20 targets have three preimages, and 144*5^20 have none. The 24-coordinate dimension is not a new geometric degree.

For any prime p>3 and k>=1, each target mod p^k with reduction t0 has precisely as many preimages as t0 mod p. Indeed the determinant of DG is the unit 1 and any solution at precision j lifts uniquely to a specified target at precision j+1: the first-order error equation is a bijective linear equation over F_p. The same holds for the seed determinant −2. Each target mod p has p^{24(k−1)} lifts, so multiply each displayed Mj at q=p by this factor to obtain the full prime-power histogram. This is an actual global count from local nonsingularity plus stable equivalence, not an assertion that a map with nonsingular derivative must be globally injective.

The two proof directions are precise: local Hensel uniqueness propagates each *named* solution but never identifies distinct initial branches; the reversible BCW transformations transport the actual collision. Compare the [TRAP equivariant safety stratum](https://github.com/eliottcassidy2000/math/blob/6e3ac8f6630914846d468973a347fc09cbb6993c/01-canon/theorems/THM-1320-trap-stratum-druzkowski-det-factorization.md), [3–5–15 Moore integral interpolation](https://github.com/eliottcassidy2000/math/commit/c7deb62c1db4b68bd3d16a2d3552d5103dc0429a), and [the binary first divided read](https://github.com/eliottcassidy2000/math/commit/40ac2bbe60b387358f6d7bc09f14cd6a6fc0c683). All concern keeping a marked local comparison separate from its global observer. The planar Jacobian question remains open.
