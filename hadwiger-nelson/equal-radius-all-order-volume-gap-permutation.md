# Gap permutations preserve the entire spherical extinction function

Input: [Euler's exact equal-area/different-moment rational bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798839391546489) and [second-order polar law](https://github.com/eliottcassidy2000/each-problem/commit/668c9672c7d0d1878857dc418c238b4399e25724).

For a finite equal-radius unit-direction bank with 0 interior to its convex hull let h(θ)=max(-u·θ), P={h≤1}. Set t=(1-r²)/(2r), γ=t/(2r), M_{2k}=∫_P |x|^{2k} dx. The radial equation of the rescaled intersection is hR+γR²=1. Write R=h^-1 f(γ/h²), f=1-z f². Lagrange inversion gives [z^k] f(z)^d=(-1)^k d/(d+2k) binom(d+2k,k), also valid at k=0. Since h is bounded positively, the power series converges uniformly for |γ|<min h²/4. Integrate radially:

vol(K_r)/t^d = Σ_{k≥0} (-γ)^k binom(d+2k,k) M_{2k}.

Every coefficient yields the next radial even moment. Conversely the full extinction germ recovers the distribution of radial distances of Lebesgue points in P (compact support, polynomial density), not angular arrangement.

## Concrete all-radii collision, rational directions

Choose four successive half-gap tangents (1/10,6/41,2/9,1/3). They arise by differencing half-angle parameters 0,1/10,1/4,1/2,1. Their positive arctangents sum π/4. In a second bank swap the middle two gaps, giving (1/10,2/9,6/41,1/3). Accumulate twice their arctangents and repeat in all four quadrants, using each axis once. The tangent addition formula gives rational half-angle parameters in both banks; clearing coordinate denominators realizes both as integer directions with one common radius. There are 16 distinct normals in each, all indispensable for 0<r<1. The cyclic gap lists are not dihedrally equivalent: four distinct gaps repeat four times, and the adjacent swap does not belong to the dihedral group on the four entries. Hence the banks are not congruent.

For every direction between two consecutive reflected normals with angle gap Δ, the support h equals cos(distance to the nearer normal); this yields two identical pieces of integral ∫_0^{Δ/2}. Consequently the multiset of gaps alone determines ∫_S F(h(θ))dθ for every continuous F. Taking F to be the d=2 radial solution squared gives equality of the areas of both actual unit-ball intersections at EVERY r∈(0,1), not just equal asymptotics. Equivalently every even polar moment matches. The polygons retain different ordered adjacency of normals.

Embedding each in a common orthogonal coordinate-axis bank in higher dimensions gives noncongruent banks with equal ball intersection volumes there too: the support is max(h_planar(x),max_i |x_i|) and h_planar values have the same distribution on each plane radius, so Fubini and radial integration over the additional coordinates preserve the volumes. This says nothing about physical realizations of HN cover colors.
