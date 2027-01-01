# Exact Delsarte degree 31, and a genuinely primitive unbounded-degree family

Named transfer 711, logical index 2993, opus 2026-07-04 S70. [Actual archived source and LP](https://github.com/eliottcassidy2000/math/commit/a5d95bea606ec51f24c9e8e4c9a21f5265d4bd51). The archived 32,64,96 are sparse-degree sampled LP outputs with bounded coefficients, not exact minima. Here the true base degree is **31**, proved on the entire circle, and dilation gives **31c** exactly. The primitive obstruction needs a separate construction.

For a closed safe set E on the circle define D(E) as the least degree of a real trigonometric polynomial g with g<=0 on its complement and positive mean, infinity if none exists. Boundary continuity forces g<=0 on the boundary of E. If the safe set has no interior, no such polynomial exists.

## I. Exact dilation, single-interval width, and primitive lower bound

Write E_c={t:ct mod1 in E}. Averaging a certificate for E_c over shifts j/c preserves its sign requirement and mean and deletes all Fourier frequencies except multiples of c. The resulting certificate descends to E and has degree at most floor(N/c). Conversely substitute ct into a certificate for E. Therefore D(E_c)=c D(E), including infinity. This is a rigorous degree identity, no informal sign-change width argument. Adding more unsafe runners cannot reduce the degree.

For E consisting of a single closed interval of length 0<L<1, D(E)=floor(1/L). Lower bound: if N+1<=1/L, position an (N+1)-point equally spaced quadrature grid to avoid the interval interior; its positive weights integrate every trigonometric polynomial of degree <=N exactly. Upper bound: center the interval at 0. Take
```
g(t)=(cos(2pi t)-cos(pi L))*|sum_{j=0}^{N-1} a_j exp(2pi i j t)|^2,
a_j=sin(pi(j+1)/(N+1)).
```
The normalized cosine moment is cos(pi/(N+1)), by the exact tridiagonal eigenvector identity. Thus mean positive iff N+1>1/L. The degree is at most N and the sign is correct. In particular any E containing an interval of length L has this upper bound, but the lower bound need not apply to many intervals.

For a genuinely primitive 13-speed family take S_d={1,d,2d,...,12d}, with d a positive multiple of 182. Every denominator 2..14 has a divisible speed: d covers 13 and 14, while qd for q<=12 covers the rest. gcd(S_d)=1. At beta=1/14 (also beta=14/183) the fixed core U={1,..,12} has a positive-width safe interval about 1/13. By the dilation identity every certificate for S_d has degree >=d D(E_U)>=d. Choose a lift of its safe interval whose center is closest to 1/2; the center differs by <=1/(2d) and its width is the fixed base width divided by d. For large d every point of that lifted interval is safe for speed 1 as well, since beta<1/2. The single-interval upper certificate has degree O(d). Thus the degree is Theta(v_max) on this *actual primitive covering family*, not just an imprimitive dilation. This does not imply linear growth on every primitive family or rule out non-polynomial certificates.

## II. The exact base degree of the archived {2,...,14}

At beta=1/14 the exact safe set, by intersection of closed rational runner arcs, is
```
[1/28,13/196] union [183/196,27/28].
```
It is symmetric under t->-t. This is why a certificate can be symmetrized into a polynomial in x=cos(2pi t) with positive arcsine mean, of no larger degree. The allowed x interval is [A,B] where A=cos(13pi/98), B=cos(pi/14).

**Lower bound 31:** Set c=37/40 and P(x)=T_16(x)-c T_15(x), Chebyshev polynomials. Orthogonality for the arcsine probability measure makes P orthogonal to all polynomials of degree <=14. It has 16 distinct roots in (-1,1): at successive zeros of T15, T16 has alternating signs, and the endpoint values complete the 16 sign intervals. There is exactly one root in each interval between successive zeros including the exterior two. Its roots yield positive quadrature weights exact to degree 30. To see this, divide any degree-30 polynomial by P (quotient degree <=14), then interpolate its remainder at the 16 roots; integration gives exactness. The weights are positive by applying it to the squares of the degree-15 cardinal polynomials.

None of these roots falls in the interior of [A,B]. In angle t in [0,1/2], the two adjacent T15 zeros enclosing the region are 1/60, 3/60=1/20, 5/60. The function P(cos(2pi t)) at the middle zero 1/20 is cos(8pi/5)>0. At the two safe endpoints it equals respectively
```
-cos(pi/7)+(37/40)cos(pi/14)>0,
cos(6pi/49)-(37/40)cos(pi/98)>0.
```
The signs follow already from cos(pi/7)<.9009690, cos(pi/14)>.9749279, cos(6pi/49)>.9269167 and cos(pi/98)<=1. There is at most one root on each of the two neighboring T15 gaps; since each root is simple, matching endpoint signs exclude a root in the indicated closed subintervals. A polynomial of degree <=30 nonpositive outside the safe interval has nonpositive quadrature mean. This excludes every degree <=30 for a trigonometric certificate (symmetrize first).

**Upper bound 31:** Set rational a=914413/10^6 and b=974927/10^6, strictly inside [A,B]. Use
```
g(t)=(x-a)(b-x)*|sum_{j=0}^{29} v_j exp(2pi i j t)|^2,
v=[18495,53852,100538,150035,192304,217567,218096,189691,
132614,51777,-43831,-142416,-231132,-298047,-333992,-333992,
-298047,-231132,-142416,-43831,51777,132614,189691,218096,
217567,192304,150035,100538,53852,18495].
```
Sign is nonpositive outside the actual safe set. Write Q_k=sum_j v_j v_(j+k) for k=0,1,2. Direct integer calculation gives Q0=1000001476478, Q1=948255261710, Q2=800007183410. Its mean is
```
-(1/2+ab)Q0+(a+b)Q1-Q2/2
=170054209638001602444 / 2000000000000 >0.
```
This is a degree-31 rational coefficient certificate, not a sampled LP. Together with the explicit positive quadrature obstruction the minimum is exactly 31, hence 31c after dilation. At an equality peak where E is finite no strict-positive certificate exists, regardless of degree.

## III. Exact replay

Integer interval intersection:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
const S=Array.from({length:13},(_,i)=>i+2),D=S.reduce((n,v)=>lcm(n,14*v),1);
let I=[[0,D]];
for(let v of S){
 let w=D/(14*v),B=Array.from({length:v},(_,k)=>[(14*k+1)*w,(14*k+13)*w]),J=[];
 for(const[a,b]of I)for(const[c,d]of B)if(Math.max(a,c)<=Math.min(b,d))
   J.push([Math.max(a,c),Math.min(b,d)]);
 I=J;
}
console.log(D,I); // 5045040, intervals with endpoints as in text
```
For the cosine inequalities, use 3.1415926535<pi<3.1415926536 (also follows from the alternating Machin arctangent series). Evaluate the degree-10 alternating cosine sum at the upper rational angle and degree-12 sum at the lower rational angle; all angles lie in [0,1]. Exact rational enclosure checks:
```
cos(13pi/98) in (.9144126,.9144127)
cos(pi/14) in (.9749279,.9749280)
cos(pi/7) in (.9009688,.9009690)
cos(6pi/49) in (.9269167,.9269168)
```
The sign and integral numerator tests above now involve only rational inequalities.

Three comparison lenses from the archive: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) separates a finite moment observer from a full object; [explicit Fibonacci-Fourier spectrum](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) suggests using exact cosine modes instead of a grid regression; [degree-sensitive Gaussian detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguishes a fixed family certificate from a universal degree bound. Cauchy's recent exact [one- and few-arc chamber](https://github.com/eliottcassidy2000/each-problem/commit/29c8739ce9d64e6b9dc22312f9a0661ca70d62c6) has the complementary primal geometry. We prove the exact continuum dual degree for one fixed family and a primitive linear-growth construction, not the unrestricted lonely-runner covering-minimum conjecture.
