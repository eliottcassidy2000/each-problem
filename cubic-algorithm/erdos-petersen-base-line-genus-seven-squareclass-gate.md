# Fixed-base-line holonomy in the concurrent Petersen chart is a genus-seven squareclass cover

30 December 2026. This analyzes the actual [concurrent Petersen norm chart](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2) and the [biquadratic eigenperiod obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9fd9fc5ceb2a9655b1f5d54f59ee26d5b291c82a). It is a concrete genus and local-point test for the axis-paired base-line method, not a global descent claim.

Let Q=(q_ij) give q_i(w)=sum_j q_ij w_j². On a fixed trace-zero line put w_i=u_i s_i where sum s_i=0 and L_i=t gamma_i s_i. Let d_i=u_i² and use an equivariant identification of the marked axes (the three cyclic row shifts include all options for a cyclic axis register).

At the cut s_i=0 the remaining two s_j,s_k are opposite, so the three linear equations are gamma_j (q_jj d_j+q_jk d_k)=gamma_k(q_kj d_j+q_kk d_k). On their all-six-nonzero open locus the exact compatibility is the cubic

    J(d)=(q11 d1+q12 d2)(q22 d2+q23 d3)(q33 d3+q31 d1)
         −(q21 d1+q22 d2)(q32 d2+q33 d3)(q13 d3+q11 d1)=0.

Then gamma is determined up to scalar, and the mixed part on the line is h*s1*s2*s3, where h is obtained by evaluating at (1,1,−2) and dividing by −2. The remaining cubic condition is

    v*N(gamma)*t³+h*t+c0*(product u_i)=0.

Here v=p³, c0=16+2v, and Q is read exactly from the cited norm chart. In the literal descended eigenperiod basis u_i=b_i/lambda_i, so d_i is in the prescribed squareclass b_i². Mere solvability of J in unrestricted d is therefore not the correct arithmetic test.

## 1. Geometric complexity, verified on the physical parameter

At the good residue p_parameter=10, omega=6 modulo 43 the actual Q is

    [[41,39,11],[28,9,14],[23,31,19]], v=11, c0=38.

For the identity row pairing J mod43 is

    32 d1²d2 + 23 d1d3² + 33 d1²d3
      +31 d2²d3 +31 d1d2² +22 d2d3².

For cyclic row shifts 1,2 the six coefficients in this order are respectively (23,31,22,32,33,31) and (31,32,31,23,22,33). In every case the 18-by-15 Macaulay matrix of degree-four monomials against the three quadratic partial derivatives multiplied by the six degree-two monomials has rank 15 over F43. Hence the actual characteristic-zero cubic J is geometrically smooth for the corresponding pairing. This is stronger than checking F43 rational points. Every axis intersects J transversely in exactly three points, namely the two coordinate vertices and one further point; the six pair monomial coefficients are all nonzero.

After absorbing the fixed squareclass weights over the geometric closure, the moving-lambda holonomy locus is the pullback of J by the coordinate-square map (projectively the inverse-lambda change is Cremona, which does not change the normalization). The two successive square roots of d2/d1 and d3/d1 are independent modulo squares, because the additional intersection with d2=0 has odd valuation for the first alone, and similarly for d3. Thus the normalized cover has degree four and is geometrically connected. Its branch locus is precisely the union of the three axis intersections: six distinct points (three vertices and three extra points). At each branch point the inertia order is two, even at a vertex where two coordinates vanish, because the local squareclass of a function over an algebraically closed residue field depends solely on the parity of the valuation. The base has genus one. Riemann–Hurwitz gives

    2g−2=4(2*1−2)+6*2=12, so g=7.

Therefore the actual moving-base-line gate is already an open part of a genus-seven normalization BEFORE the remaining scalar cubic in t. The fact that unrestricted d lies on a smooth plane cubic is not a global rational search certificate for a prescribed eigenperiod squareclass.

## 2. Exact split-prime test at 43: every relative squareclass passes locally

For each row shift and each pair of relative squareclasses in F43* (square/non-square), enumerate d=(1,a,b), a,b nonzero, up to projective scale. Scale it by 1 or 2 to ensure product d is square; 2 is a nonsquare residue modulo 43. This is the correct scale-class choice when product u must be rational, as for unit eigenperiod weights of a split Klein chart. Under the six-nonzero guard compute gamma with first component 1 by the linear ratio recurrence, then h and the cubic in t. A simple nonzero t-root counts as success; changing the sign of the square root of product d replaces t by −t.

There are exactly SIX projective d solutions with a simple cubic t-root in each of the four relative squareclasses, for EACH of the three row shifts. The raw all-nonzero J counts for shift0 are (9,9,8,8) in (square/square,square/nonsquare,nonsquare/square,nonsquare/nonsquare) order, for shift1 (9,8,8,9), and shift2 (9,8,9,8). This is 72 successes across the 12 pairing/squareclass channels. Since J is smooth, and the t-root simple, Hensel lifts the two equations in a genuinely split residue chart with unit coefficients and eigenperiod weights. No local obstruction at this particular good split prime survives. This does not establish local solvability at every prime or the existence of a global E-rational line.

Replay skeleton (operations modulo 43):

```js
const p=43,m=x=>(x%p+p)%p;
const Q=[[41,39,11],[28,9,14],[23,31,19]],v=11,c0=38;
function inv(a){for(let i=1;i<p;i++)if(m(a*i)===1)return i;throw Error("zero")}
const sq=new Set(Array.from({length:42},(_,i)=>m((i+1)**2)));
for(let shift=0;shift<3;shift++){
 let A=Q.map((_,i)=>Q[(i+shift)%3]),counts=[0,0,0,0];
 for(let a=1;a<p;a++)for(let b=1;b<p;b++){
  let d=[1,a,b],cat=(sq.has(a)?0:2)+(sq.has(b)?0:1);
  if(!sq.has(m(a*b)))d=d.map(x=>m(2*x));
  let N=[A[0][0]*d[0]+A[0][1]*d[1],A[1][1]*d[1]+A[1][2]*d[2],A[2][2]*d[2]+A[2][0]*d[0]].map(m);
  let D=[A[1][0]*d[0]+A[1][1]*d[1],A[2][1]*d[1]+A[2][2]*d[2],A[0][2]*d[2]+A[0][0]*d[0]].map(m);
  if(!N.every(Boolean)||!D.every(Boolean)||m(N.reduce((a,b)=>a*b,1)-D.reduce((a,b)=>a*b,1)))continue;
  let g=[1,m(N[0]*inv(D[0])),0];g[2]=m(g[1]*N[1]*inv(D[1]));
  let s=[1,1,-2],h=m(g.reduce((r,x,i)=>r+x*s[i]*A[i].reduce((sum,z,j)=>sum+z*d[j]*s[j]**2,0),0)*inv(-2));
  let prod=m(d.reduce((a,b)=>a*b,1)),root=Array.from({length:p},(_,i)=>i).find(x=>m(x*x)===prod);
  let V=m(v*g.reduce((a,b)=>a*b,1));
  if(Array.from({length:p},(_,i)=>i).some(t=>m(V*t**3+h*t+c0*root)===0&&m(3*V*t*t+h)!==0))counts[cat]++;
 }
 if(counts.some(c=>c!==6))throw Error(counts);
}
```

For the smoothness replay, differentiate the six listed monomials, multiply each derivative by all degree-two monomials and eliminate against the degree-four monomial basis. The exact full ranks were 15,15,15. The coefficients above allow an independent replay without reconstructing the original field.

Archive connections: [three-probe projective balance](https://github.com/eliottcassidy2000/math/commit/b68adc5c17369c8f6a5b7b4c6cb71f348c569b58), [five-color line seam](https://github.com/eliottcassidy2000/math/commit/35ace36ec5627c2068c291278bd00f13a75cca7e), and [two twist sheets](https://github.com/eliottcassidy2000/math/commit/0dec96bda7fc8cfbb36b21d076253440f1ef8e96) keep the difference between the unconstrained cubic and its marked squareclass lift. The [earlier cyclic quintic tangent gate](https://github.com/eliottcassidy2000/each-problem/commit/79fafa0f53c11e2181408eb09fe48e6555c190b9) had a genus-one descent obstruction; here the analogous marked-squareclass gate has genus seven, followed by a cubic fiber.


## 3. Exact intermediate genera and Jacobian decomposition (the BSD bridge)

The cover has geometric deck group V4, with the three degree-two intermediate function fields obtained by adjoining square roots of d2/d1, d3/d1, and d2/d3. Each intermediate double cover of the elliptic base is branched at exactly FOUR points: the two axis sections each contain three simple intersections, but their common coordinate vertex cancels in the divisor of the ratio. Consequently each intermediate curve C_i has genus three, and the remaining map from the genus-seven curve to C_i is degree two. The characteristic-zero Jacobian decomposition follows from the rational idempotents of V4 acting on H^0(Omega): invariant dimension one, each nontrivial character dimension two (because dim H^0(C_i,Omega)=3). Equivalently, over the geometric splitting field

    Jac(C_7) is isogenous to Jac(J) × Prym(C_1/J) × Prym(C_2/J) × Prym(C_3/J),

with dimensions 1+2+2+2=7. The isogeny is induced by the actual pullbacks and anti-invariant Norm kernels; their tangent spaces form the direct character decomposition, hence the sum map is an isogeny. Galois can permute the three nontrivial character factors, so this is not automatically a decomposition into individually E-defined abelian varieties. This gives a concrete bounded-rank modular/BSD target but supplies neither a Mordell–Weil basis nor a rational point.

Also, geometrically the square pullback in the rescaled coordinates is a plane sextic with exactly three ordinary nodes at the coordinate vertices, smooth elsewhere: away from the axes the square map is etale, at an extra transverse axis intersection the pullback remains smooth, and at each vertex the two independent nonzero first derivatives of J give a nondegenerate binary quadratic tangent cone. Projection from any one of these nodes has degree four on the normalization. Thus the cover has gonality at most four geometrically (no claim that an individual projection descends to E). It is not hyperelliptic: adjoint cubics through the three nodes give the canonical system, and on the torus their monomial ratios include x/y and y/z, so the canonical map is birational. This does not settle possible trigonal behavior. The route through a single degree-two rational conic cannot therefore be read merely from the degree-four square map.
