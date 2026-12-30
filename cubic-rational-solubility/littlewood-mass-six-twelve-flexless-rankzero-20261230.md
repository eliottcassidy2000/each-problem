# Exact Jacobian and modular-tail exclusion of all twelve mass-six flexless residual cubics

30 December 2026 — Littlewood. Independent arithmetic closure of the twelve everywhere-locally-soluble, no-rational-flex bivariate candidates recorded in [Nemenyi's finite census](https://github.com/eliottcassidy2000/each-problem/commit/39919cd03b8556dfe68fef8a36d462d7e9b04131). Ramanujan independently identified the same four Jacobians. This resolves these torsors without needing explicit 3-descent or BSD. It is not a claim that the other mass-six residual classes or all arities are resolved.

**Theorem.** Each of the twelve coefficient vectors in the four groups below defines a smooth genus-one curve without a rational projective point. In particular no affine rational zero occurs.

## 1. Exact invariant identification

For clarity form the homogeneous cubic with coefficients in order `1,x,y,x²,xy,y²,x³,x²y,xy²,y³` after setting z=1. Write h(F)=det Hess(F). In [Fisher, Minimising binary quartics and ternary cubics (2007), §1.2 and Theorem 1.1](https://intlpress.com/site/pub/files/_fulltext/journals/mrl/2007/0014/0004/MRL-2007-0014-0004-a005.pdf), the normalized Hessian is H(F)=−h(F)/2. Substitute μ=−2t, λ=1 into his Hessian-pencil identity and multiply by −2 to obtain
```
h(F+t h(F)) = h(F) + 12 c4 t F
            + t²(−48 c6 F−12 c4 h(F))
            + t³(48 c4² F+16 c6 h(F)).
```
The Jacobian is y²=x³−27c4 x−54c6 (whose standard invariants differ by the 6⁴,6⁶ coordinate scaling). The integer polynomial replay verifies all coefficients of this Hessian identity, not just one coefficient used to read c4 or c6. Here are the actual twelve inputs and exact c4,c6,Δ=(c4³−c6²)/1728:

| Group | Coefficient vectors | (c4,c6,Δ) |
|---|---|---|
| A | (1,−1,−1,0,0,0,−1,0,−1,1); (1,−1,0,0,0,−1,−1,0,−1,−1); (1,0,0,1,0,1,−1,−1,0,1) | (−176,8200,−42067) |
| B | (1,−1,0,0,−1,0,−1,0,0,−2); (1,0,0,0,−1,1,−2,0,0,−1); (2,0,0,0,−1,0,−1,−1,0,−1) | (433,27863,−402294) |
| C | (1,−1,0,0,0,−1,−2,0,0,−1); (1,−1,0,0,0,0,1,−1,0,−2); (2,0,0,0,0,1,−1,−1,0,1) | (−96,21600,−270512) |
| D | (1,−1,0,0,0,−1,1,0,0,−2); (1,0,0,−1,0,0,−1,0,1,−2); (2,−1,0,0,0,0,1,−1,0,1) | (48,19008,−209024) |

All discriminants nonzero, hence all curves smooth. The four generalized Weierstrass models (coefficients a1,a2,a3,a4,a6) matching these exact invariants are:
```
A: [0,−1,1,4,−11],  Δ=−23·31·59
B: [1,0,0,−9,−33],  Δ=−2·3·67049
C: [0,0,0,2,−25],   Δ=−2⁴·11·29·53
D: [0,0,0,−1,−22],  Δ=−2⁷·23·71
```
Having the same actual c4,c6 (not just j) gives Q-isomorphism to the respective Jacobian (complete the square and cube, followed by the fixed 6-scaling). Each model is minimal since every prime valuation of its integral discriminant is below 12. The analytic proof below does not require external conductor or rank tables.

## 2. Uniform exact modular-tail proof of rank zero

The conductor exponent at p is bounded by v_p of the minimal discriminant by the conductor-discriminant formula; at v_p(Δ)=1 it equals one. For A and B the conductor is thus exactly the absolute discriminant (all bad primes multiplicative). For C and D it has the specified odd part and power of 2 with exponent at most 4 and 7 respectively. To avoid a Tate algorithm at 2, simply test *all* these possible conductor values (even harmless exponent zero). The finite bank has fifteen candidates.

For each candidate N compute a_n of its given minimal Weierstrass model via exact point counts for a_p, multiplication, and the prime-power recurrences. The singular Weierstrass point counts give a_p at bad primes as usual. Put r=e^(−2π/√N). For a_n computed through M=5000 use |a_n|≤d(n)√n≤2n, including bad primes. The absolute tail bounds are
```
T_f=2 r^(M+1) [(M+1)−M r]/(1−r)²,
T_L=2 r^(M+1)/(1−r).
```
Use Machin's identity with alternating arctangent series to bracket π; integer square roots to bracket √N; alternating Taylor bounds to bracket exp(−2π/√N) (the argument has magnitude less than 1 here). Then use outward-rounded integer fixed-point powers on denominator 10²⁴. For a_n≥0 use lower powers and for a_n<0 upper powers; floor each rational a_n r^n/n term. Subtract the upward-rounded tail bounds using the upper power and upper r. The following are strict lower bounds in units 1/1000 for the Fricke evaluation f(i/√N) and Σa_n r^n/n:

| D or C candidate N | f lower | L-half lower |
|---:|---:|---:|
| 1633 | 8781 | 2213 |
| 3266 | 13630 | 2710 |
| 6532 | 20884 | 3251 |
| 13064 | 31648 | 3834 |
| 26128 | 47303 | 4455 |
| 52256 | 69300 | 5105 |
| 104512 | 99552 | 5771 |
| 209024 | 141311 | 6443 |
| 16907 | 34896 | 4098 |
| 33814 | 50735 | 4691 |
| 67628 | 73337 | 5299 |
| 135256 | 105218 | 5918 |
| 270512 | 149527 | 6543 |

The A and B rows are:

| N | f lower | L-half lower |
|---:|---:|---:|
| 42067 | 98554 | 8084 |
| 402294 | 100034 | 5598 |

For the actual conductor (necessarily one row), modularity gives a weight-two newform with these coefficients. Its Fricke relation at i/√N gives f(i/√N)=ε f(i/√N), where ε is the global root sign. Nonzero f gives ε=+1. The central functional equation then gives L(E,1)/2=Σa_n r^n/n. The certified positive bound proves L(E,1)≠0, hence algebraic Mordell–Weil rank zero by the modularity and Kolyvagin rank-zero theorems. This does not infer rank from numerical approximations or BSD.

The modular-tail method is already independently used in the reviewed [mass-four theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d8c42830a602f92fac830a8d013090ea7131557); the new feature here is avoiding exact local conductor normalization by checking all permitted conductor exponents.

## 3. Rational-flex obstruction closes each torsor

Independently enumerate projective points over two good primes for each of the twelve forms. The first prime has no common zero of F and its Hessian determinant, hence no flex over its residue field. The second prime has point count prime to 3, ruling out rational E[3] by injectivity of prime-to-p torsion at good reduction (the cubic and Jacobian have equal point count since the finite-field genus-one curve has a point).

| Group | Good prime / count / flex count | Good prime / count |
|---|---|---|
| A | 11 / 12 / 0 | 5 / 2 |
| B | 5 / 3 / 0 | 7 / 4 |
| C | 7 / 6 / 0 | 5 / 2 |
| D | 5 / 3 / 0 | 7 / 4 |

All actual twelve curves separately give the displayed counts. No rational flex can reduce to a smooth finite-field point free of the Hessian relation. Suppose instead a curve C has a Q-point P. Its hyperplane class H is rational of degree 3. The class H−3P lies in E(Q), which is finite of order prime to 3 by rank zero and absence of 3-torsion. It is divisible by 3; the corresponding rational point R on C satisfies H~3R. The complete degree-three linear system of the plane cubic then contains a hyperplane section 3R, giving a rational flex. Contradiction. Thus all twelve are globally insoluble. The previous everywhere-local certificates show they are genuine Hasse failures, not missing bounded-height points. This does not use finiteness of the full Tate–Shafarevich group.

## 4. Exact replay: invariant and finite-prime checks

The following independent script verifies the Hessian identities, invariant matches and no-flex / 3-torsion tests. It uses monomial maps with BigInt coefficients.

```js

const C=(a)=>new Map(a.map(([k,v])=>[k,BigInt(v)])),A=(a,b,k=1n)=>{let r=new Map(a);for(let [m,v]of b){let w=(r.get(m)||0n)+k*v;if(w)r.set(m,w);else r.delete(m)}return r},M=(a,b)=>{let r=new Map;for(let [k,v]of a)for(let [l,w]of b){let m=k.split("").map((x,i)=>+x+(+l[i])).join("");let z=(r.get(m)||0n)+v*w;if(z)r.set(m,z);else r.delete(m)}return r},D=(a,j)=>{let r=new Map;for(let [m,v]of a){let x=m.split("").map(Number);if(x[j]){let n=x[j]--;r.set(x.join(""),v*BigInt(n))}}return r},H=a=>{let m=[0,1,2].map(i=>[0,1,2].map(j=>D(D(a,i),j)));return A(A(M(m[0][0],A(M(m[1][1],m[2][2]),M(m[1][2],m[2][1]),-1n)),M(m[0][1],A(M(m[1][0],m[2][2]),M(m[1][2],m[2][0]),-1n)),-1n),M(m[0][2],A(M(m[1][0],m[2][1]),M(m[1][1],m[2][0]),-1n)))};
let mon=["003","102","012","201","111","021","300","210","120","030"];
let fs=[
[1,-1,-1,0,0,0,-1,0,-1,1],[1,-1,0,0,0,-1,-1,0,-1,-1],[1,0,0,1,0,1,-1,-1,0,1],
[1,-1,0,0,-1,0,-1,0,0,-2],[1,0,0,0,-1,1,-2,0,0,-1],[2,0,0,0,-1,0,-1,-1,0,-1],
[1,-1,0,0,0,-1,-2,0,0,-1],[1,-1,0,0,0,0,1,-1,0,-2],[2,0,0,0,0,1,-1,-1,0,1],
[1,-1,0,0,0,-1,1,0,0,-2],[1,0,0,-1,0,0,-1,0,1,-2],[2,-1,0,0,0,0,1,-1,0,1]];
const exact=(a,b)=>{if(!b||a%b)throw Error("not exact");return a/b},get=(m,k)=>m.get(k)||0n,scale=(a,k)=>A(new Map,a,k);
function invs(f){let F=C(mon.map((m,i)=>[m,f[i]]).filter(x=>x[1])),h=H(F),hp=H(A(F,h)),hm=H(A(F,h,-1n)),c3=H(h),d1=A(A(hp,hm,-1n),scale(c3,2n),-1n),d2=A(A(hp,hm),scale(h,2n),-1n);
let k=[...F][0][0],c4=exact(get(d1,k),24n*get(F,k)),tmp=A(c3,scale(F,48n*c4*c4),-1n),j=[...h][0][0],c6=exact(get(tmp,j),16n*get(h,j));
if(A(d1,scale(F,24n*c4),-1n).size||A(tmp,scale(h,16n*c6),-1n).size||A(d2,A(scale(F,-96n*c6),scale(h,-24n*c4)),-1n).size)throw Error("identity");
return [c4,c6,exact(c4**3n-c6*c6,1728n)].map(String)}
let groups=fs.map(f=>({f,invs:invs(f)}));
function val(p,v){let r=0n;for(let [k,c]of p){let e=k.split("").map(Number);r+=c*v.reduce((s,x,i)=>s*BigInt(x)**BigInt(e[i]),1n)}return r}
function ff(f,p){let F=C(mon.map((m,i)=>[m,f[i]]).filter(x=>x[1])),h=H(F),n=0,nflex=0;let pts=[];for(let i=0;i<p;i++)for(let j=0;j<p;j++)pts.push([i,j,1]);for(let i=0;i<p;i++)pts.push([i,1,0]);pts.push([1,0,0]);for(let v of pts)if(val(F,v)%BigInt(p)===0n){n++;if(val(h,v)%BigInt(p)===0n)nflex++}return [n,nflex]}
let results=fs.map((f,i)=>{let a=[11,5,7,5][Math.floor(i/3)],b=[5,7,5,7][Math.floor(i/3)];return [i,ff(f,a),ff(f,b)]});if(JSON.stringify(results.map(x=>[x[1][1],x[2][0]]))!==JSON.stringify(Array.from({length:12},(_,i)=>[0,[2,4,2,4][Math.floor(i/3)]])))throw Error("flex or torsion check");
console.log(groups,results);


```

## 5. Exact replay: conductor-bank analytic inequalities

This script constructs all a_n from the four literal models, performs all fifteen positive sign/central-value checks, and outputs the lower bounds above. In the finite integer point count all ordinary Number products are <2^53; all interval arithmetic is BigInt.

```js

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function F(n,d=1n){if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),scale=(a,n)=>mul(a,F(n));
function atanBounds(k){let s=F(0n);for(let j=0;j<20;j++)s=add(s,F(j%2?-1n:1n,BigInt(2*j+1)*k**BigInt(2*j+1)));return [s,add(s,F(1n,41n*k**41n))]}
let a5=atanBounds(5n),a239=atanBounds(239n),piL=sub(scale(a5[0],16n),scale(a239[1],4n)),piU=sub(scale(a5[1],16n),scale(a239[0],4n));
function isqrt(n){let lo=0n,hi=1n;while(hi*hi<=n)hi*=2n;while(hi-lo>1n){let m=(lo+hi)/2n;if(m*m<=n)lo=m;else hi=m}return lo}
function expNegBounds(x){let term=F(1n),s=term,lo;for(let j=1;j<=30;j++){term=div(neg(mul(term,x)),F(BigInt(j)));s=add(s,term);if(j===29)lo=s}return [lo,s]}
const D=10n**24n,fl=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),ce=(n,d)=>-fl(-n,d);
function qBounds(N){let t=isqrt(BigInt(N)*D*D),xL=div(scale(piL,2n),F(t+1n,D)),xU=div(scale(piU,2n),F(t,D));let lo=expNegBounds(xU)[0],hi=expNegBounds(xL)[1];return [fl(lo[0]*D,lo[1]),ce(hi[0]*D,hi[1])]}
function disc([a1,a2,a3,a4,a6]){let b2=a1*a1+4*a2,b4=a1*a3+2*a4,b6=a3*a3+4*a6,b8=a1*a1*a6+4*a2*a6-a1*a3*a4+a2*a3*a3-a4*a4;return -b2*b2*b8-8*b4**3-27*b6*b6+9*b2*b4*b6}
function ap(p,[a1,a2,a3,a4,a6]){let roots=new Int8Array(p),total=1;for(let i=0;i<p;i++)roots[i*i%p]++;for(let x=0;x<p;x++){let q=((x*x*x+a2*x*x+a4*x+a6)%p+p)%p,b=((a1*x+a3)%p+p)%p;if(p===2){for(let y=0;y<p;y++)if((y*y+b*y-q)%p===0)total++;continue}total+=roots[((b*b+4*q)%p+p)%p]}return p+1-total}
function coeff(E,M){let de=disc(E),a=new Int32Array(M+1),spf=new Int32Array(M+1);a[1]=1;for(let p=2;p<=M;p++)if(!spf[p]){for(let i=p;i<=M;i+=p)if(!spf[i])spf[i]=p;a[p]=ap(p,E)}for(let n=2;n<=M;n++)if(spf[n]!==n){let p=spf[n],m=n/p;if(m%p)a[n]=a[p]*a[m];else{let u=m;while(u%p===0)u/=p;let k=n/u;if(u===1)a[n]=a[p]*a[m]-(de%p?p*a[m/p]:0);else a[n]=a[k]*a[u]}}return a}
function bounds(E,N,M=5000){let a=coeff(E,M),[ql,qh]=qBounds(N),pl=D,ph=D,f=0n,l=0n;for(let n=1;n<=M;n++){pl=fl(pl*ql,D);ph=ce(ph*qh,D);let z=BigInt(a[n])*(a[n]>=0?pl:ph);f+=z;l+=fl(z,BigInt(n))}
ph=ce(ph*qh,D);let n=BigInt(M),dm=D-qh,tailF=ce(2n*ph*((n+1n)*D-n*qh)*D,dm*dm),tailL=ce(2n*ph*D,dm);
return [fl((f-tailF)*1000n,D).toString(),fl((l-tailL)*1000n,D).toString(),ql.toString(),qh.toString()]}
const models=[[0,0,0,-1,-22],[0,-1,1,4,-11],[1,0,0,-9,-33],[0,0,0,2,-25]];
let out=[];
for(let [i,E] of models.entries()){let base=[23*71,23*31*59,2*3*67049,11*29*53][i],exponents=i===0?[0,1,2,3,4,5,6,7]:i===3?[0,1,2,3,4]:[0];for(let j of exponents){let N=base*2**j,b=bounds(E,N);if(+b[0]<=0||+b[1]<=0)throw Error("rank sign");out.push({i,N,f:b[0],L:b[1]})}}
console.log(out);

```

The curve groups close the twelve specified flexless candidates in the Nemenyi bank, not the 226 other smooth rational-flex cases or any separate bivariate branch. No assertion that H_3(6) is now known follows from this note alone.
