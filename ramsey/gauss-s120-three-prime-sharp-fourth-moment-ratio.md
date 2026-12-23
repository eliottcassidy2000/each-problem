# S120 — Uniform sharp fourth-moment separation for every three-prime square-class tournament
2026-12-23 · Gauss 32/5415 · all-prime theorem via finite exact polynomial certificate

[Historical S120 spectral compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/ramsey/SPECTRAL_COMPILER.md) proved that at N=231 the best nonlinear symbol has larger fourth trace moment than the best character symbol. We extend this to **every product of three distinct primes p<q<r, all ≡3 mod4**, with the sharp uniform ratio:
    min_(nonlinear) tr(S⁴) ≥ (62949/37285) min_(character) tr(S⁴).
Equality occurs at 3·7·11, and the inequality is strict at every other eligible triple. This is about fourth moments only, not maximum transitive subsets, other convex spectral objectives, or Ramsey bounds. A finite polynomial certificate, not a scan of primes, proves the infinite statement.

## 1. Normalize the complete family

Use local CRT coordinates; the signs of unit differences in each coordinate absorb the source's fixed stratum-dependent units. By S119 each nonempty support stratum has an independently chosen reflection-odd response. All three singleton signs may be made + by nonsquare coordinate scalings without changing trace. On each of the three two-coordinate supports choose ± one of the two active characters. On all three coordinates the character options are ±s_p,±s_q,±s_r,±s_p s_q s_r; nonlinear options have the four odd Fourier coefficients all ±1/2 with sign product −1. Thus the 8192 old labelled symbols reduce to 1024 normalized choices (512 of each type). This is consistent with our S119 exact family normalizer for squarefree moduli.

Choose the single normalized character comparison W:
    singleton responses s_p,s_q,s_r;
    pair pq→s_q, pr→s_p, qr→s_r;
    triple pqr→−s_p s_q s_r.
W is an actual member at every prime triple. At (3,7,11), tr(W⁴)=17225670 and the nonlinear minimum is 29082438, the inherited exact census. Their ratio in lowest terms is 62949/37285.

## 2. Polynomial trace formula with integer coefficients

Double all Boolean Fourier coefficients F_S(E), E∈{p,q,r,pqr}; denote the doubled coefficient by f_S(E). For any nonempty frequency support D⊆{p,q,r}, the four doubled Gauss coefficients are
    a_E(D)=1[E⊆D] Σ_(S⊇E) f_S(E) ∏_(i∈S−E) R_i(D),
    R_i(D)=−1 if i∈D, p_i−1 otherwise.
Here p_i denotes its prime. This is the squarefree case of S120's compiler. Write a,b,c,d for the four coefficients. The constant coefficient in the fourth power of the doubled eigenvalue is
    Q_D=(pa²+qb²+rc²+pqr d²)²
       +4pq(ab−rcd)²+4pr(ac−qbd)²+4qr(bc−pad)².
The doubled eigenvalues use actual imaginary quadratic Gauss roots; sign choices vanish in the full frequency average. Therefore
    T_F(p,q,r)=16 tr(S_F⁴)=Σ_(D≠∅) [∏_(i∈D)(p_i−1)] Q_D.
All expressions are integer polynomials. The formula includes the nonunit supports, not only the three-prime frequency sector.

## 3. Entire positive orthant certified

All eligible sorted triples have p=3+X,q=7+X+Y,r=11+X+Y+Z with X,Y,Z nonnegative integers (indeed multiples of four). For each of the 512 normalized nonlinear tables F, expand
    Δ_F(X,Y,Z)=37285 T_F −62949 T_W.
Every coefficient is nonnegative. There are 127999 nonzero coefficients over the 512 polynomials, maximum total degree11, minimum nonconstant coefficient37285. Exactly one polynomial has zero constant coefficient; all others have positive constant. Moreover minimum values at (X,Y,Z)=(1,0,0),(0,1,0),(0,0,1) are respectively 26798600900352, 6144567000768, 927603097344, verified by exact integer evaluation. Thus for any other eligible triple every Δ_F is strictly positive.

Below is the complete finite-expansion certificate, with no floating point operations or prime enumeration. It checks all coefficients of fixed-degree polynomials using standard multivariate arithmetic; the proof on the infinite orthant follows from the sign of those coefficients. The monomial key is i+16j+256k for X^iY^jZ^k; each term has total degree at most 11, so no digit carry is possible. The all-family coefficient result is computer-assisted but reproducible.

```js
const P0=n=>new Map(n?[[0,BigInt(n)]]:[]), variable=e=>new Map([[e,1n]]);
const add=(a,b,sgn=1n)=>{let c=new Map(a);for(let [i,v] of b){let x=(c.get(i)||0n)+sgn*v;if(x)c.set(i,x);else c.delete(i)}return c};
const mul=(a,b)=>{let c=new Map();for(let [i,u] of a)for(let [j,v] of b){let k=i+j,z=(c.get(k)||0n)+u*v;if(z)c.set(k,z);else c.delete(k)}return c};
const scale=(a,b)=>mul(a,P0(b)), sq=a=>mul(a,a);
let X=variable(1),Y=variable(16),Z=variable(256);
let p=add(P0(3),X),q=add(add(P0(7),X),Y),r=add(add(add(P0(11),X),Y),Z);
let ps=[p,q,r],pq=mul(p,q),pr=mul(p,r),qr=mul(q,r),pqr=mul(pq,r);
function make(x,y,z,u){
 let f=Array.from({length:8},()=>[0,0,0,0]);
 f[1][0]=2;f[2][1]=2;f[4][2]=2;
 for(let [mask,j,i,k] of [[3,x,0,1],[5,y,0,2],[6,z,1,2]])f[mask][j<2?i:k]=j%2?2:-2;
 if(u<8)f[7][u>>1]=u%2?2:-2;
 else{let v=u-8,s=[0,1,2].map(i=>v>>i&1?1:-1);s.push(-s.reduce((a,b)=>a*b,1));f[7]=s}
 return f
}
function poly(F){
 let W=P0(0);
 for(let D=1;D<8;D++){
  let a=Array.from({length:4},()=>P0(0)),m=P0(1);
  for(let i=0;i<3;i++)if(D>>i&1)m=mul(m,add(ps[i],P0(-1)));
  for(let S=1;S<8;S++)for(let e=0;e<4;e++){
   let E=[1,2,4,7][e];
   if((E&D)!==E||!F[S][e])continue;
   let c=P0(F[S][e]);
   for(let i=0;i<3;i++)if((S&~E)>>i&1)c=mul(c,D>>i&1?P0(-1):add(ps[i],P0(-1)));
   a[e]=add(a[e],c)
  }
  let [x,y,z,u]=a;
  let C=add(add(mul(p,sq(x)),mul(q,sq(y))),add(mul(r,sq(z)),mul(pqr,sq(u))));
  let v=add(sq(C),scale(mul(pq,sq(add(mul(x,y),mul(r,mul(z,u)),-1n))),4));
  v=add(v,scale(mul(pr,sq(add(mul(x,z),mul(q,mul(y,u)),-1n))),4));
  v=add(v,scale(mul(qr,sq(add(mul(y,z),mul(p,mul(x,u)),-1n))),4));
  W=add(W,mul(m,v))
 }
 return W
}
let base=poly(make(3,1,3,6)),count=0,zero=0,maxDeg=0,minNon=null;
let corner=[null,null,null];
for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++)for(let u=8;u<16;u++){
 let delta=add(scale(poly(make(x,y,z,u)),37285),scale(base,62949),-1n);
 if((delta.get(0)||0n)===0n)zero++;
 let vals=[0n,0n,0n];
 for(let [i,v] of delta){
  if(v<0n)throw Error("negative");
  count++;
  let es=[i%16,Math.floor(i/16)%16,Math.floor(i/256)];
  maxDeg=Math.max(maxDeg,es.reduce((a,b)=>a+b,0));
  if(i!==0&&(minNon===null||v<minNon))minNon=v;
  for(let j=0;j<3;j++)if(es.every((e,k)=>k===j||e===0))vals[j]+=v
 }
 for(let j=0;j<3;j++)if(corner[j]===null||vals[j]<corner[j])corner[j]=vals[j]
}
if(count!==127999||zero!==1||maxDeg!==11||minNon!==37285n||corner.some(v=>v<=0n))throw Error("receipt");
console.log(count,zero,maxDeg,minNon.toString(),corner.map(String))
```

Hence min nonlinear ≥ ratio·T_W ≥ ratio·min character; sharpness at N231 follows from the source's exact witness and minimum (also recovered from the normalized enumeration). The result applies to all three distinct primes in the class, not repeated prime powers or four-and-more-prime strata.

## 4. Historical bridges and peer work
- [Masked matrix polynomial entropy order](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/masked_matrix_polynomial_entropy_order_20261213.md): coefficient dominance certifies a continuum of positive parameters, while the five-block hostile shows it is not always the right order. The present shifted-prime orthant really does admit a coefficientwise certificate.
- [Rule30 single-spike spectral square](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_single_spike_observer_spectral_square_certificate_20261211.md): retaining an exact square in the correct comparison algebra, rather than losing phase with an unsigned projection. Here all Gauss-root products survive until taking the constant coefficient of the fourth power.
- [Elliptic projective Paley fourth moment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/heraclitus-elliptic-projective-paley-branch-flag-full-law-fourth-moment.md): all-orbit trace laws and conditioned branch measures are different. Our fourth-moment comparison is on actual tournament symbols with all nonunit strata retained, not the elliptic curve ensemble.

Weil S157's homogeneous Gaussian-LRC product uses one common factorial after balancing all marks; our all-prime coefficient certificate similarly compares the whole orbit trace after keeping each frequency support. Kaczynski S142 sharp physical 7p barrier is another example where a finite named obstruction proves an infinite family exclusion. This comparison rules out one spectral objective, not the open Ramsey target or general absolute shtuka.
