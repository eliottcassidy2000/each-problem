# Wheels: quantitative obstruction to a negative closed skip walk

Personal detailed read of the entire [Wheels source, Section 30](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/wheels.tex), through the final figure. It proves that a constant-sign chain closes positively as an odd wheel, with the intertwining of knot-order and boundary-order by step two. The convex hull is the intersection of the unit vertex disks and has width one. The boundary and backside tests constrain circle contacts; the label graph is a closed nonbacktracking odd walk on at most five colors, and the Free Hit/Pinwheel/Crystal Lever and boundary tests rule out degree at least three. Thus the link is a simple 3- or 5-cycle repeated an odd number of times. This section is analytic, without a separately invoked computational claim. No independent verification of the whole coloring proof is asserted.

The negative-closure proof contains a quantitative margin beyond the exact unit-distance threshold.

## Theorem: angular diameter with a literal arc

Let U be a compact subset of the unit circle, with 0 in its convex hull. If U contains a full circular arc of angular length alpha in [0,pi], then its angular diameter D (maximum shortest angular distance of pairs) satisfies

 D >= (2pi+alpha)/3.

For D=pi the result is immediate. Otherwise U has no antipodal pair. The origin must be interior to the convex hull: if on a supporting line, the only available circle points on that line are antipodal, contradicting D<pi. Rotate the midpoint of the marked arc to angle 0. The ray from 0 toward direction pi hits the boundary of the convex hull of U. In the plane that point lies on a chord of two points q,r of U, one on either side of direction pi; a single point would be antipodal to the arc midpoint. Hence q at beta in (0,pi) and r at gamma in (pi,2pi) have gamma-beta<pi, and the three consecutive gaps for the triple (0,beta,gamma) are all less than pi.

Following the arc from its midpoint to either endpoint cannot pass a direction antipodal to q or r, because every pair has distance at most D<pi. Thus the pair q and the negative endpoint has distance beta+alpha/2<=D, and r and the positive endpoint has shortest distance 2pi-gamma+alpha/2<=D. The third gap gamma-beta<=D. Add the three inequalities to obtain the result.

Sharpness for the *abstract direction bank*: take the interval [0,alpha], and single directions d and 2d, where d=(2pi+alpha)/3. For alpha<pi their diameter is d, the arc midpoint and those two directions have 0 in their convex hull, and every pair meets the bound. For alpha=pi use the semicircle. This does not claim a physical wheel realizes a negative closure at equality.

## Application to approximate negative skip geometry

In the negative-sign half-walk of the source, each traversed unit circular arc runs in one common sense. Write each unit radius vector u=p-q with p in the even walk E, q in the opposite center set O. Abstractly assume diam(E),diam(O)<=A and every cross distance >=B; keep the unit radii and common sense. If the planar walk closes, its integrated tangent is zero. The length-weighted integral of u is also zero after a fixed quarter-turn, hence 0 in conv(U). Since U contains each literal arc of radius directions, let alpha be their maximum angular length.

For any two radius vectors the source identity gives

 2 u dot u' = |p-q'|^2+|p'-q|^2-|p-p'|^2-|q-q'|^2 >= 2(B^2-A^2).

By the angular theorem there exist two directions with dot product <= cos((2pi+alpha)/3). Thus a necessary condition for any such closed walk is

 A^2-B^2 >= -cos((2pi+alpha)/3) >= 1/2.

For symmetric tolerances A=1+epsilon and B=1-epsilon with 0<=epsilon<=1, the required epsilon is at least -cos((2pi+alpha)/3)/4, hence at least 1/8, strictly larger if alpha>0. The exact source has A=B=1 and is separated from closure by a nonzero quantitative error margin. This is a conditional geometric robustness result: it does not say the color Straddle Rule itself survives approximate changes.

## Backside gap

The source's Backside Test also has a direct sharp numerical margin. If both circle intersections lie in a backside arc of angular length alpha<pi/3, let u,v be their unit radii from p_i. Their angle theta<=alpha implies

 |z-p_i|=|u+v|=2 cos(theta/2)>=2 cos(alpha/2)>sqrt(3).

The midpoint direction is a genuine outward supporting normal because it lies in the backside normal interval. Projecting onto that supporting line gives dist(z,K)>=2 cos(alpha/2). Since p_i is a vertex in K, equality holds whenever the midpoint direction really is this supporting normal (as in the source configuration); the nearest point can be taken to be p_i. In particular there is a uniform gap sqrt(3)-1 above the allowed dist(z,K)<=1, even without a fixed angular slack. This bound concerns the actual backside normal chart, not arbitrary unit-circle crossing pairs.

These two sharpenings separate the intrinsic 3-direction Caratheodory obstruction from the source's 3/5 label-link classification. The number three here comes from the planar convex-hull certificate, not from assuming a regular wheel. It has no direct Chan–Pak or Fermat-prime implication.
