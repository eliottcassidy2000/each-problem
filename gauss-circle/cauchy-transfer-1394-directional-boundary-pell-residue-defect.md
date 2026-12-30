# Transfer 1394 — taxicab boundary, Gaussian residue phase, and an infinite Pell defect

Source [opus S339](https://github.com/eliottcassidy2000/math/commit/a0502d82a16a28ac4f4515dc883b82944c67a986) and its actual [taxicab/π reflection](https://github.com/eliottcassidy2000/math/blob/a0502d82a16a28ac4f4515dc883b82944c67a986/07-reflections/taxicab-geometry-and-pi.md). Intrinsic planar ℓ₁ unit circle perimeter/radius is a different quantity from Hamming equator size and Euclidean lattice-disk area. The ratio 4/π is appropriate for axis-aligned stair-step perimeter vs Euclidean circle perimeter; there is no universal conversion law for all Hamming/CLT counts. We derive a direction-sensitive lattice boundary law which exposes an integer mark that an equal Euclidean radius and length forget.

## Exact directional boundary

Let D_R={(x,y) in Z²: x²+y²<=R²}, and let v=(a,b) be a primitive nonzero integer direction of squared length d=a²+b². Define B_v(R)=|D_R △ (D_R+v)|. Along a lattice line det(v,x)=k the disk's lattice sites are a contiguous finite interval of steps v. Translating by v changes exactly two sites on each nonempty such line. Thus B_v is twice the number of occupied lines.

Choose w in Z² with det(v,w)=1, set m=v·w. Every lattice point on the line is k w+t v. Lagrange's identity gives

d||x||²=k²+(km+dt)²,    m²≡−1 mod d.

Let r_k be the centered least absolute residue of km modulo d (only its absolute value matters). The minimum squared norm on that line is (k²+r_k²)/d, so the exact directional observer is

B_v(R)=2·#{k in Z: k²+r_k²<=dR²}.

For v=(1,0), d=1, all |k|<=floor R occur, giving B=4 floor R+2, and the axis-aligned square-pixel boundary perimeter (two directions) is 8 floor R+4. For v=(1,1), d=2, the occupancy test is k²+(k mod2)²<=2R². This is a real modular square-sum mark, not just a continuous direction.

All |k|<=sqrt(dR²−d²/4) are occupied when R>=sqrt(d)/2. Thus

B_v(R)=4R sqrt(d)+O(1+d^(3/2)/R),

uniformly in primitive v under that condition. For v of length O(R^(1/3)), the directional boundary differs from its Euclidean leading value by O(1); along any fixed direction the error is bounded. This alone says nothing comparable about the Gauss-circle **area** discrepancy.

## Equal Euclidean length, different Hamming boundary at arbitrarily large INTEGER radii

Take d=65 with primitive v₁=(1,8), v₂=(4,7). Frames w₁=(0,1), w₂=(1,2) have determinant 1 and give respectively m₁=8, m₂=18, two different roots of −1 mod65. At k≡±1 mod65 the squared residues are 64 and 324. Thus a shell with dR²=k²+64 makes both directions have identical geometric projected length, but includes the ±k lines for v₁ and excludes them for v₂.

Produce infinitely many integer radii from the negative-norm Pell equation

k+R sqrt(65)=(1+sqrt(65))(129+16 sqrt(65))^j,

j>=1. The multiplier has norm 1, so k²−65R²=−64; k≡(−1)^j mod65, because 129≡−1 and 1040≡0 mod65. The first rung is (k,R)=(1169,145), then (301601,37409), and so on. For every j>=1, floor(R sqrt65)=k, and all layers |l|<=k−1 are occupied in both directions: k²+64−(k−1)²=2k+63>32², the maximum possible centered residue square modulo65. No |l|>k is possible. Therefore

B_(1,8)(R) = 4k+2,   B_(4,7)(R) = 4k−2,   difference=4

at every stated integer radius. Same metric length, same Euclidean circle, permanent finite direction-sensitive discrepancy. The leading ratio converges to the same continuous value, whereas the exact modular phase survives. This is an infinite explicit obstruction to recovering the directional lattice boundary from the length/radius alone.

## Full chord-length and divisor counterpart

On an occupied candidate line set T=sqrt(dR²−k²). The number of sites is L_k=floor((T−r)/d)+floor((T+r)/d)+1 where r is a signed centered residue; when no sites occur this formula gives zero. For integer s>=0,

|D_R △ (D_R+s v)|/2 = Σ_k min(s,L_k).

A first difference in s reads the number of lines with L_k>=s, and a second difference reads the exact chord-length histogram. Summing this histogram with its length gives the lattice area count. Thus a single-step boundary loses the area register; a full shift ladder restores it, but computing it is as strong as counting the lattice sites.

For the hyperbolic divisor board {(x,y) in Z_{>0}²:xy<=X}, horizontal shift s has exactly the analogous count Σ_{j<=X}min(s,floor(X/j)); its first difference is floor(X/s). This is a literal Dirichlet divisor vs circle comparison through chord histograms. The hard Hardy-type error is the joint floor and residue sum, not the first-step boundary. No Hardy conjecture proof follows.

Independent exact replay: 2,000 checks across primitive directions (1<=a<=5,0<=b<=5), R²=1,...,100: direct set symmetric differences agree with the residue test. The first five Pell values were checked as exact integers; proof supplies all rungs.

## Three archive lenses

- [Determinant lens and switching classes](https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f): a named switching frame retains exact integer information. The residue m is the necessary Gaussian frame even when the metric d agrees.
- [Ramanujan squared atom correlation](https://github.com/eliottcassidy2000/math/commit/6a7d7931bd2e3899d0735f50623a264d207aeb7b): an autocorrelation reads a symmetry erased by aggregate mass. Directional symmetric difference is likewise a marked translated overlap, not the raw area.
- [Heptagon-dihedral character archive](https://github.com/eliottcassidy2000/math/commit/40470055e2ab51f307684b3139160f180ff617dd): the same order does not specify its character marks. Equal d permits distinct modular roots of −1, which separate exactly on the Pell shell.

Atlas [radial band filter](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/radial-band-filter/README.md) keeps the shifted numerator in its common frame. Hardy's recent quartic projective root-orbit fiber law ([proof](https://github.com/eliottcassidy2000/each-problem/commit/7e89906b9096a53c6fe37ff156fdd8c28d57f3dc)) also distinguishes residue branches from an unmarked global invariant. Here the actual distinction is a physical Gaussian residue, not an identification of the two problems.
