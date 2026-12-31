# S58: short odd relation gate for all-height 13-adic tower covers
Source: [mac-mini S58](https://github.com/eliottcassidy2000/math/commit/0ffdb61a8cc0406629d6c43617a20508a8788fbd). This is an effective rank reduction, not a proof of the entire conjectured shadow classification.

## Theorem (all finite cyclic grids, also continuous closed subgroups)
Let V=(v_1,...,v_12) be any integer vector modulo Q. If no a modulo Q has all distances ||a v_i/Q|| STRICTLY greater than 2/25, there is a vector m in [-16,16]^12 such that sum m_i is odd and m.V=0 mod Q. In fact absence of that relation gives a strictly positive product-test average >437/1000. This applies to a full denominator tower, including every nonunit numerator; merely covering the reduced unit mask at the final stage is not enough. It applies to a real one-parameter integer orbit too, replacing congruence by equality.

### Proof
Set a=21/50, k=9, b=a/k=21/450. Take f to be the periodic convolution of 18 equal normalized intervals [-b/2,b/2] (density 1/b, integral 1), centered at zero. Its support is [-a,a]; it is continuous, positive in the interior and zero on the boundary. Fourier coefficients c_n=(sin(pi b n)/(pi b n))^18, c_0=1, nonnegative. Absolute convergence and inversion give sum_n c_n=f(0)=S. The standard central spline volume formula (iterated integration of the sum-of-uniforms density) gives

S = (1/b)/17! * sum_{j=0}^9 (-1)^j binom(18,j)(9-j)^17
  = 51700671296347500/7469435990016000.

Use F(x)=prod_i f(x_i-1/2), supported on the closed safe box and positive only on its interior. The cyclic average is exactly
sum_{m.V=0 mod Q} (-1)^(sum m_i) prod c_{m_i},
by finite character orthogonality and absolute convergence. The constant term is 1. If no odd-sum relation lies in the stated box, every term INSIDE is nonnegative. The absolute contribution outside is at most
  24 S^11 sum_{n>16} c_n < 563/1000.
The bound uses a union of 12 coordinate tails and evenness. Thus the average exceeds 437/1000, and some grid point has all 12 distances strictly above 2/25. Equivalently a cover forces the named short odd relation. Centering at 1/2, instead of testing an unmarked norm of Fourier coefficients, is the reason the parity conclusion survives.

### Certified tail
For 17<=n<=100 let x=21n/450 and d=dist(x,Z). Bound |sin(pi x)/(pi x)| by the minimum of
  1/(3.14 x), d/x, (y-y^3/6+y^5/120)/(3.14 x), y=(22/7)d.
The last bound uses the alternating Taylor upper polynomial, increasing on [0,11/7], and 3.14<pi<22/7. For n>100 use the integral estimate sum n^-18 <=100^-17/17. Round each rational upper bound to 10^-40 after taking its eighteenth power; exact integer comparison below returns the tail product <0.563 (computed floor 0.562197 at six decimal places). No transcendental numerical rounding is required for the proof.

## Tower consequence
For V in Z_13^12 with every coordinate a unit and every full grid modulo 13^L covered, the finite bank of possible m is independent of L. The nested congruence subsets therefore have a common member, so m.V=0 in Z_13 and sum m_i odd. There is more: the rational relation space has rank at least two. Indeed normalized uniform grid measures converge weakly to Haar on H, the closed subgroup of T^12 annihilated by R={m in Z^12:m.V=0 in Z_13}; Fourier coefficients on each fixed character eventually agree. R is saturated by torsion-freeness of Z_13. Thus H is connected. If R=0 then H is the full torus and contains the open safe box. If rank R=1 with primitive generator m, its support is at least two since all coordinates are units. If sum m even the point (1/2,...,1/2) belongs to H; otherwise ||m||_1>=3 and shift each coordinate from 1/2 by signed 1/(2||m||_1) (zero where m_i=0) to make m.x integral. Each coordinate is in [1/3,2/3], hence in the strictly safe box. In either case H has positive Haar measure on the open box, contradicting zero measures of the covering grids. So the covering p-adic set is contained in a countable union of rational codimension-at-least-two subspaces and has Hausdorff dimension at most ten in the twelve p-adic coordinates (each linear subspace has finite-dimensional p-adic charts). Full shadow rigidity would require rank eleven, AND a classification of the remaining rational ratios. Neither follows yet.

## Explicit finite-shell count
Condition on v_r=r mod13 for r=1..12. Every admissible short relation has m.r=0 mod13. Up to overall sign, the 13-primitive relation vectors in the box, with odd sum, satisfying this condition number 32,074,798,364,347,620. Each fixes one independent 13-adic coordinate to precision L-1, so has conditional probability 13^-(L-1). The only all-13-divisible vectors in the box are m=13u with u_i in {-1,0,1}; for L>=2 the possible underlying u's (odd sum and u.r=0 mod13) number 10,220 up to sign, each imposes a precision L-2 condition. For L=2 this is still an upper bound (the probability is 1 for any eligible u); for L>=2 a cover fraction is bounded by
min(1, 32074798364347620 / 13^(L-1) + 10220 / 13^(L-2)).
At L=16 the bound is <0.627, L=17 <0.049, L=18 <0.00371. This is a worst-case deterministic finite-grid filter plus a uniform counting bound; not an assertion that actual physical integer speeds are random, and not a density statement about unrestricted LRC. Counts come from a 13-residue by 2-parity DP over the named coefficients. The enormous constant is a separate obstacle to using the count at L=3.

## Connections
Cauchy's [nearest-lattice zonotope compiler](https://github.com/eliottcassidy2000/each-problem/commit/593f640f036986043af707cbc381253debdfab71) reads the entire relation lattice; this result first forces a small marked odd-parity generator and locates the next rank obligation. The S57 two-sheet mask theorem keeps local marks; this finite Fourier test keeps a genuinely global linear relation, rather than asserting compatibility from local masks alone. The next task is a bounded SECOND independent relation or a rank-reduction certificate that uses the actual finite shell rather than only its limiting subgroup.

## Node replay
```js
const fac=n=>{let a=1n;for(let i=2n;i<=BigInt(n);i++)a*=i;return a};
const C=(n,k)=>fac(n)/(fac(k)*fac(n-k));
const k=9,P=18n,Q=10n**40n,K=450n;
let A=0n;
for(let j=0;j<=k;j++)A+=(-1n)**BigInt(j)*C(18,j)*BigInt(k-j)**17n;
const Sn=K*A,Sd=21n*fac(17);
function ceildiv(n,d){return (n+d-1n)/d}
function cap(n){
 let x=21n*BigInt(n),r=x%K,d=r<K-r?r:K-r;
 let cn=50n*K,cd=157n*x;
 if(d*cd<cn*x){cn=d;cd=x}
 let yn=22n*d,yd=7n*K;
 let pn=120n*yn*yd**4n-20n*yn**3n*yd**2n+yn**5n,pd=120n*yd**5n;
 pn*=50n*K;pd*=157n*x;
 if(pn*cd<cn*pd){cn=pn;cd=pd}
 return ceildiv(Q*cn**P,cd**P)
}
let t=ceildiv(Q*(50n*K)**P,3297n**P*(P-1n)*100n**(P-1n));
for(let n=17;n<=100;n++)t+=cap(n);
let num=24n*Sn**11n*t,den=Sd**11n*Q;
if(1000n*num>=563n*den)throw Error("tail");
function count(B){
 let d=Array.from({length:13},()=>[0n,0n]);d[0][0]=1n;
 for(let r=1;r<=12;r++){
  let e=Array.from({length:13},()=>[0n,0n]);
  for(let x=0;x<13;x++)for(let o=0;o<2;o++)for(let m=-B;m<=B;m++)
   e[((x+r*m)%13+13)%13][o^((m%2+2)%2)]+=d[x][o];
  d=e;
 }return d
}
let D=count(16),Z=count(1),div=Z.reduce((s,x)=>s+x[1],0n);
let prim=(D[0][1]-div)/2n,nonprim=Z[0][1]/2n;
if(prim!==32074798364347620n||nonprim!==10220n)throw Error("count");
console.log({S:String(Sn)+"/"+String(Sd),tailUpperDecimal:Number(num*1000000n/den)/1e6,prim:String(prim),nonprim:String(nonprim)});

```
