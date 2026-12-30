# Positive-size three-column noise kernels: the two relation heights are exact

This answers the three-column question after the [scalar gcd-adjusted tariff](https://github.com/eliottcassidy2000/each-problem/commit/a3dd7cfd3ef1dbd3b3690fae223e7ed87f15752b). Read the actual [Noise/Defs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Noise/Defs.lean): use its literal Balls.cancel, nonpos, eq_zero, bdd_iff, and the named-projection dimension argument of the previous notes. This is conditional on ElementFunctorNoiseTheory and the split rank-one product, not a proof of those assumptions.

Let (m₁,m₂,m₃) be an eventually nonzero indexed integer row of finite relative sizes, and K be its actual hat kernel on three equal balls B_τ. Divide the row by its eventual coordinatewise gcd; call the primitive row w. At each index let Λ be the rank-two integer relation lattice perpendicular to w. Its two Euclidean successive minima have relative growth exponents α≤β. Then

    K is additively isomorphic to B_(τ−α)_+ × B_(τ−β)_+,
    hdim K = (τ−α)_+ + (τ−β)_+.

The gcd-adjusted height of the row is only α+β. In particular equal coefficient sizes and equal pairwise and total gcd sizes do not determine this dimension.

## The marked relation basis and the two reverse inequalities

Choose a shortest integer relation u at each index. It is primitive in Λ. Complete it to a lattice basis (u,v), then subtract an integer multiple of u from v to make the component along u at most ||u||/2. Since ||v||≥||u||, the sine of the angle is at least √3/2. Also ||v|| is comparable, with an absolute constant, to the second successive minimum: the perpendicular projection of any independent relation is an integer multiple of that of v. Thus the two column sizes are α,β and the largest two-row minor D has exact size α+β. The exterior product u×v is ±w by primitivity, so all quantities are moderate and α+β is the exact size of the largest primitive coefficient. These are choices of marked bases, not a claim about the complexity of finding them.

The column matrix U=(u,v) has an integer left inverse L at each index because its two-row minors have gcd one. A moderate left inverse exists: combine the three two-row adjugates by bounded Bézout coefficients for their minors. The integer identities LU=I and ULx=x for w x=0 descend to the actual hat: for the latter use that every row of UL−I is a rational multiple of primitive w, hence an integer multiple eventually. Cancel the common coefficient gcd by eq_zero. This yields genuine hat parameters z=(z₁,z₂)=Lx in a bounded product whenever x is in the kernel.

Cramer's rule on the dominant minor gives D z₁ as a combination of the two chosen coordinates with coefficients of size ≤β, hence it lies in B_(τ+β). Balls.cancel gives z₁∈B_(τ−α), including zero for a nonpositive radius. The identical argument using the u entries gives z₂∈B_(τ−β). Conversely these parameter balls map into B_τ³ by literal scalar bounds, and wUz=0. At a common high named projection this integer parametrization is definable and injective, so dim_map gives the displayed sum, as in the [size-zero chart](https://github.com/eliottcassidy2000/each-problem/commit/14f16e53f2ba1a61398e6b1df8734efbe47733c4).

## Same gcd data, different ball kernel

Choose indexed positive N of exact size one. The rows

    (N²,N²+1,2N²+1),     (N²,N²+1,N²+N+1)

each have three size-two entries, and every pairwise gcd is one. The first has saturated basis (1,1,−1), (−(N²+1),N²,0); its cross product is the primitive row. Their norm exponents are (0,2), with angle bounded away from zero. The second has saturated basis (N,−(N+1),1), (1,N,−N); its cross product is the second primitive row. The exponents are (1,1), again with angle bounded away from zero. A saturated comparable-angle basis determines the two successive-minimum exponents (a nonzero second coefficient gives at least the second vector's perpendicular length). The kernel dimensions are therefore τ+(τ−2)_+ versus 2(τ−1)_+, which at τ=1 are one versus zero. The missing register is the balance of two simultaneous relations, not any pairwise gcd.

Different coordinate radii need a genuinely weighted relation lattice; the equal-radius result does not claim that column sizes by themselves solve it. No global GLn conclusion.
