# S116j5 transfer 668: exactly 255 integer-angle right hyperbolic triangles have a circumcircle

Source: [S116j5](https://github.com/eliottcassidy2000/math/commit/bff285e6cbf313584bd3b7d8f7ae79bf4b3d7372) discusses the (2,3,7) right triangle, claims the hyperbolic circumcenter is the midpoint of its hypotenuse and claims only this triangle can be recovered from its area. Both statements need correction. Angle defect in radians is πD/P, not always π/P.

## A two-coordinate center test

In the curvature −1 hyperboloid model with Lorentz product −tt'+xx'+yy', place a right triangle at O=(1,0,0), U=(cosh b,sinh b,0), V=(cosh c,0,sinh c), b,c>0. Set u=cosh b,v=cosh c. All circumcenters C have equal Lorentz inner products with the three vertices (cosh distance is the negative product). Therefore C is proportional to
(1, (u−1)/sinh b, (v−1)/sinh c)=(1,tanh(b/2),tanh(c/2)).
It exists as a unique actual point exactly when
tanh²(b/2)+tanh²(c/2)<1,
equivalently **(u−1)(v−1)<4**. When it exists cosh R=[1−tanh²(b/2)−tanh²(c/2)]^(−1/2). In the equality case the candidate ray is null (horocyclic), and beyond it spacelike (no finite-radius circumcircle).

The actual center is NEVER on the hypotenuse for nondegenerate right hyperbolic triangles. If the proportional vector above were in span(U,V), its two spatial components force coefficients 1/(u+1),1/(v+1), giving time component u/(u+1)+v/(v+1)>1 instead of 1. In particular Euclidean midpoint geometry cannot be copied into this circle. The hyperbolic cosine rule still gives cosh hypotenuse=uv; its half-length is not R.

## Classification for angles π/2, π/p, π/q (3≤p≤q)

Hyperbolicity is 1/p+1/q<1/2. The cosine rule for angles gives u=cos(π/p)/sin(π/q) and v=cos(π/q)/sin(π/p), with the leg names chosen accordingly. The product F=(u−1)(v−1) is strictly increasing in each denominator on this domain, since both positive factors are strictly increasing. Thus it suffices to check the two endpoints of each nonempty row and the first empty diagonal.

| p | allowed q for a finite circle | count |
|---|---|---|
| 3 | 7..168 |162|
| 4 | 5..47 |43|
| 5 | 5..26 |22|
| 6 | 6..18 |13|
| 7 | 7..14 |8|
| 8 | 8..12 |5|
| 9 | 9..10 |2|
|≥10| none |0|

Exactly 255 unordered denominator pairs have a circle, and none is horocyclic. The cutoff checks use rational arithmetic, not floating point. Below are outward-rounded *upper* bounds at the last successful q and *lower* bounds at the first failure, respectively:
- (3,168): upper 3.976878.
- (3,169): lower 4.001084.
- (4,47): upper 3.94063.
- (4,48): lower 4.03433.
- (5,26): upper 3.934838.
- (5,27): lower 4.117195.
- (6,18): upper 3.866092.
- (6,19): lower 4.145321.
- (7,14): upper 3.801938.
- (7,15): lower 4.181443.
- (8,12): upper 3.916286.
- (8,13): lower 4.39715.
- (9,10): upper 3.634254.
- (9,11): lower 4.216272.
- (10,10): lower 4.316768.

Reproduce by using L=31415926/10^7, H=31415927/10^7 as rational bounds on π. They follow by Machin's formula π=16atan(1/5)−4atan(1/239), alternating partial sums through indices 7/8 and 2/3 respectively (index starts at zero). Machin's identity follows from tan(4atan(1/5)−atan(1/239))=1 and the angle lies in (0,π/2). For x=π/p, sin lower=sum_{j=0..3} (−1)^j (L/p)^(2j+1)/(2j+1)!, sin upper=sum_{j=0..4} using H/p. Cos lower=sum_{j=0..3} (−1)^j (H/p)^(2j)/(2j)!, cos upper=sum_{j=0..4} using L/p. These bound by the alternating series and sin increasing/cos decreasing on [0,π/3]. Substitute lower cos/upper sin for u,v in lower F, upper cos/lower sin for upper F. Each of the fifteen bounds at the endpoints is strictly on the indicated side of 4. Full monotonicity then proves the infinite classification, including the absence of equality.

## Area identification: the whole (2,3,q) family

For q≥7 the area π(1/6−1/q) uniquely determines the unordered integer-angle triangle, with exactly eight exceptions:
q∈{12,15,24,30,36,60,105,132}.
Proof: an alternative (a,b,c) ordered must have reciprocal sum 5/6+1/q. If a≥4 impossible. If a=3, b≥4 gives at most 5/6, hence only a=b=3; c=4 or 5 yields q=12,30. If a=2, b=3 recovers q. Otherwise b=4 or 5, since b≥6 gives at most 5/6. For b=4, c=5..11 and q=12c/(12−c) is integral only for c=6,8,9,10,11, giving q=12,24,36,60,132. For b=5, c=5,6,7, and q=15c/(15−2c) gives 15,30,105. The alternatives listed exhaust all ordered tuples. In particular **every q>132 is area-rigid**, although most of those triangles have no finite circumcircle. The self-product property of (2,3,7) is much stronger than simple area rigidity, which is not unique.

## Connections

- [Hyperbolic locked energy jets](https://github.com/eliottcassidy2000/math/commit/b85336dd7f066ca146fb3525c55db2b64a790f3c) use a transformed coordinate; here the correct center register is tanh half-length in Lorentz space, not Euclidean midpoint.
- [Chorded staircase](https://github.com/eliottcassidy2000/math/commit/22334daa7eddbbd35bab90bfec6ee5ab14c78fe9) has exact Euclidean equal-diagonal radius and integer-lattice wedge. It motivates the physical circle check but its radius formula does not extend unchanged to curvature −1.
- [Midpoint parity rails](https://github.com/eliottcassidy2000/math/commit/fbf82fbc68d7d3b61107be6f001430ed11be1190) separate the half-coordinate and the orthogonal condition; the hyperbolic half-coordinate vector has a separate Lorentz norm test.
- [Peer Platonic denominator vs curvature](https://github.com/eliottcassidy2000/each-problem/commit/63e3cfa3f45f465451b98e09da039c8e7cad35e3) distinguishes angle units and total curvature; the present two inequivalent geometric observables give an explicit finite versus infinite rigidity separation.
- [Atlas curvature and duality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md). This is a geometric correction and exact discrete cutoff, not a resolution of Pollock or Moore-57.
