# Mass-five residual bank: all 76 literal short models and independent torsion bounds

30 December 2026. Independent check of Lagrange's 130 affine-unsolved, locally surviving bivariate cubics, after [Hardy's lower-degree/local/tangent split](https://github.com/eliottcassidy2000/each-problem/commit/e4840bb5f3b19b8c15b9fba44172e1bc3390bc75). This note certifies the invariant collapse and every torsion *upper bound* independently of the published rank/torsion tables. Rank-zero for the 76 curves is a separate input; Lagrange reports the pinned Cremona result and is preparing an independent modular-tail replay. No new proof of rank zero for all 76 is asserted here.

## Literal quartic computation

For each of the 130 coefficient vectors left after the previous exact screens, enumerate rational infinity points [p:q:0], coprime p,q with |p|,|q|≤4, q≥0 and p=1 for q=0. Completeness follows by the rational-root theorem on the leading binary cubic, also testing each coordinate axis. Every form has a rational point at infinity; 78 have one, 34 have two, and 18 have three. Choose the first P, and Q=(0,1,0) if p≠0, otherwise Q=(1,0,0); R=(0,0,1). Expand F(sP+uQ+vR)=s²L(u,v)+sM(u,v)+C(u,v); because F(P)=0 the s³ coefficient vanishes. The discriminant D=M²−4LC is a binary quartic. For coefficients (a,b,c,d,e) in descending u-degree use classical invariants I=12ae−3bd+c², J=72ace+9bcd−27ad²−27b²e−2c³. Every 4I³−J² is nonzero, so the quadratic discriminant chart is a smooth genus-one model birational to the cubic. The cubic has a rational infinity point, and hence is isomorphic to its Jacobian over Q. The classical short Jacobian equation is Y²=X³−27IX−27J. Divide both coefficients by common fourth/sixth powers of positive integers, equivalently a rational scaling of X,Y; this does not change its rational points. Exactly 76 resulting distinct pairs (A,B) occur.

All cubic forms in each pair have the SAME count of rational infinity points, so no distinct open-coordinate guard is erased by this matching.

## Lutz–Nagell check (unconditional torsion upper bounds)

For integral short equation E:y²=x³+Ax+B, put D0=|4A³+27B²|>0. The Lutz–Nagell theorem implies any rational torsion point other than O has integer x,y; either y=0 or y² divides D0. Factor D0 by trial division and enumerate the divisors of its square part: y∈{0,±∏_p p^{j_p}:0≤j_p≤floor(v_p(D0)/2)}. For x, it suffices to test |x|≤1+ceil(max(2√|A|, cubert(4(D0+|B|)),5)): outside it |x³+Ax+B|>D0 by the triangle inequality, since |Ax|≤|x³|/4. Round bounds up, so no boundary case omitted. All arithmetic is exact integer arithmetic; the largest bound is 56,576 and largest D0 is 45,270,270,144,000. In particular the integer cubic evaluations and products fit exactly below 2^53 in the replay.

The column "reduction gcd" is only an ancillary direct finite-field check over p=5,7,11,...,71 excluding bad p; it can overestimate torsion. In fact it is larger than the required number in 13 of 76 models. Lutz–Nagell, unlike this gcd, gives exactly the needed upper bound on all 76. The listed finite candidates are actual integer points, but we do not assume that every integer point is torsion; only that every torsion point must appear in this list. The upper bound is therefore one plus the number of listed finite points.

| A | B | cubic orbits | infinity count | reduction gcd | all finite Lutz–Nagell candidates |
|--:|--:|--:|--:|--:|---|
| -11691 | -1317978 | 1 | 1 | 3 | none |
| -2619 | 7830 | 2 | 2 | 2 | (3,0) |
| -1971 | 26190 | 1 | 2 | 2 | (15,0) |
| -1728 | 30672 | 2 | 3 | 3 | (12,108); (12,-108) |
| -1323 | -42714 | 2 | 1 | 7 | none |
| -1323 | 50598 | 3 | 3 | 3 | (3,216); (3,-216) |
| -675 | -39906 | 2 | 1 | 1 | none |
| -432 | -311472 | 1 | 1 | 1 | none |
| -432 | -225072 | 1 | 1 | 1 | none |
| -432 | -38448 | 2 | 1 | 1 | none |
| -432 | -31536 | 2 | 1 | 1 | none |
| -432 | 2376 | 1 | 2 | 2 | (6,0) |
| -432 | 54864 | 2 | 1 | 1 | none |
| -432 | 61776 | 2 | 1 | 1 | none |
| -351 | -2619 | 2 | 1 | 1 | none |
| -270 | -1512 | 1 | 2 | 2 | (-12,0) |
| -189 | -1269 | 2 | 1 | 1 | none |
| -189 | -918 | 2 | 2 | 2 | (-6,0) |
| -189 | 918 | 2 | 2 | 2 | (6,0) |
| -108 | -5400 | 2 | 1 | 1 | none |
| -108 | -1161 | 2 | 1 | 1 | none |
| -108 | -297 | 1 | 2 | 2 | (-3,0) |
| -108 | 5400 | 2 | 1 | 1 | none |
| -48 | -560 | 1 | 1 | 1 | none |
| -48 | -304 | 1 | 1 | 1 | none |
| -27 | -93258 | 2 | 1 | 1 | none |
| -27 | -2862 | 2 | 1 | 1 | none |
| -27 | -1404 | 1 | 2 | 2 | (12,0) |
| -27 | 1404 | 1 | 2 | 2 | (-12,0) |
| -27 | 93366 | 2 | 1 | 1 | none |
| -19 | -18 | 1 | 2 | 2 | (-1,0) |
| -16 | -48 | 2 | 1 | 1 | none |
| -16 | 80 | 2 | 1 | 1 | none |
| -8 | 0 | 2 | 2 | 2 | (0,0) |
| -6 | -6 | 2 | 1 | 1 | none |
| -4 | -8 | 2 | 1 | 1 | none |
| -4 | 8 | 2 | 1 | 1 | none |
| -3 | 0 | 2 | 2 | 2 | (0,0) |
| -2 | -1 | 1 | 2 | 4 | (-1,0) |
| -1 | 2 | 2 | 1 | 1 | none |
| 0 | -3888 | 1 | 1 | 3 | none |
| 0 | -108 | 1 | 1 | 3 | none |
| 0 | -32 | 2 | 1 | 1 | none |
| 0 | -16 | 2 | 1 | 1 | none |
| 0 | -9 | 2 | 1 | 1 | none |
| 0 | -3 | 4 | 1 | 3 | none |
| 0 | -1 | 1 | 2 | 2 | (1,0) |
| 0 | 4 | 2 | 3 | 3 | (0,2); (0,-2) |
| 0 | 16 | 1 | 3 | 3 | (0,4); (0,-4) |
| 0 | 32 | 2 | 1 | 1 | none |
| 0 | 144 | 3 | 3 | 3 | (0,12); (0,-12) |
| 2 | -4 | 2 | 1 | 1 | none |
| 2 | -1 | 2 | 1 | 1 | none |
| 4 | -8 | 2 | 1 | 1 | none |
| 4 | 8 | 2 | 1 | 1 | none |
| 6 | -2 | 2 | 1 | 1 | none |
| 13 | 14 | 1 | 2 | 4 | (-1,0) |
| 16 | -48 | 2 | 1 | 1 | none |
| 16 | 80 | 2 | 1 | 1 | none |
| 54 | -918 | 2 | 1 | 1 | none |
| 54 | -189 | 3 | 2 | 8 | (3,0) |
| 135 | -1026 | 1 | 2 | 2 | (6,0) |
| 135 | 297 | 1 | 3 | 3 | (3,27); (3,-27) |
| 135 | 432 | 2 | 2 | 2 | (-3,0) |
| 135 | 1026 | 1 | 2 | 2 | (-6,0) |
| 216 | -1512 | 1 | 2 | 4 | (6,0) |
| 216 | 1512 | 1 | 2 | 4 | (-6,0) |
| 297 | -1998 | 1 | 2 | 2 | (6,0) |
| 621 | -12690 | 1 | 2 | 4 | (15,0) |
| 621 | 9774 | 1 | 3 | 3 | (3,108); (3,-108) |
| 864 | -432 | 2 | 3 | 3 | (12,108); (12,-108) |
| 1269 | -50490 | 2 | 1 | 1 | none |
| 1269 | 42822 | 3 | 3 | 3 | (3,216); (3,-216) |
| 2565 | -7722 | 2 | 2 | 2 | (3,0) |
| 5157 | -15498 | 1 | 2 | 4 | (3,0) |
| 11637 | -1201338 | 1 | 1 | 3 | none |

There are 42 models with upper bound 1, 25 with upper bound 2, and 9 with upper bound 3. All match the exact rational infinity counts of their founders. If rank zero is certified (as in the established rank tables), the entire rational point set is torsion; it has at least as many points as the actual infinity points and at most that many by this independent calculation. Therefore every rational point is at infinity and there are no rational AFFINE points. This is a literal marked-point exclusion; mere equal Jacobians or scalar invariants are not enough without the infinity count.

Replay operations: expand by binomial coefficients in P,Q,R; use integer polynomial convolution for M²−4LC; compute I,J; divide A,B by u⁴,u⁶ whenever both divide, until no integer u>1 remains. For torsion, the following core verifiable calculation is enough (factors may be supplied or trial-divided):
```js
function candidates(A,B) {
 let D = Math.abs(4*A**3+27*B**2);
 let ydiv=[1],d=D;
 for(let p=2;p*p<=d;p+=p===2?1:2) {
  let e=0;while(d%p===0){d/=p;e++}
  let old=ydiv.slice();
  for(let k=1;k<=Math.floor(e/2);k++)for(let a of old)ydiv.push(a*p**k);
 }
 let Y2=new Set(ydiv.map(y=>y*y));Y2.add(0);
 let H=1+Math.ceil(Math.max(2*Math.sqrt(Math.abs(A)),Math.cbrt(4*(D+Math.abs(B))),5));
 let pts=[];
 for(let x=-H;x<=H;x++){
  let z=x**3+A*x+B;if(!Y2.has(z))continue;
  if(z===0)pts.push([x,0]);else {let y=Math.sqrt(z);pts.push([x,y],[x,-y])}
 }
 return pts;
}
```
This is an independent torsion exclusion check. Standard binary-quartic invariants and Lutz–Nagell are classical theorems. It does not replace the rank certificates, prove a general bound for all cubics, or assert an IΣ₁ formalization.
