# Exact mass-six ternary shell: height 23, with no open residual

30 Dec 2026. Continues the [mass-six four-or-more-variable theorem](https://github.com/eliottcassidy2000/each-problem/commit/1001d008fb7c9c29dcbcd164867373d63f9d7bf2), independently obtained by [Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/d2fb93b93eeb02e6b4326cf969a4415dcc48878b).

**Theorem.** Every soluble polynomial of degree at most three, coefficient mass at most six and at least three active variables has a rational affine point of height <=23, with equality attained on the ternary bank. This leaves the larger bivariate frontier (known ≥63) separate. No unrestricted primitive-recursive cubic decision claim.

The simple cases (zero constant, linear-only variable, lower mass) are already proved with height<=11. For r>=4 the height bound is 4. For r=3,S=6, normalize constant positive and select one monomial marking each variable by exponent>=2. Extra mass permits at most two further distinct nonconstant monomials, or extra coefficient units. Enumerate all possibilities with 3,4,5 distinct nonconstant monomials; raw signed bank 191,488, support counts 64,736,3984 before permutation, 16,140,706 after. Exact stabilizer/sign normalization gives 6,475 isomorphism classes. Exhaustive reduced-rational grid to height 8 yields:

{"1":{"found":6107,"left":368},"2":{"found":190,"left":178},"3":{"found":102,"left":76},"4":{"found":17,"left":59},"5":{"found":23,"left":36},"6":{"found":3,"left":33},"7":{"found":3,"left":30},"8":{"found":1,"left":29}}

The remaining 29 forms are now **all decided**. Their table, indexed by replay order:
|index|polynomial|result|
|--:|--|--|
|0|1+z²+y²+3x²|strictly positive quadratic|
|1|1+z²+2y²+2x²|strictly positive quadratic|
|2|2+z²+y²+2x²|strictly positive quadratic|
|3|3+z²+y²+x²|strictly positive quadratic|
|4|1−z+z²+y²+2x²|strictly positive quadratic|
|5|1−z+2z²+y²+x²|strictly positive quadratic|
|6|2−z+z²+y²+x²|strictly positive quadratic|
|7|1+z²−yz+y²+2x²|strictly positive quadratic|
|8|1+z²−yz+2y²+x²|strictly positive quadratic|
|9|1+z²−2yz+y²+x²|strictly positive quadratic|
|10|2+z²−yz+y²+x²|strictly positive quadratic|
|11|1+z²+y²−2xyz+x²|witness 15/4, -7, -5/4 (height 15)|
|12|1−z+z²+2y²+x²z|witness -9/4, -5/4, -2 (height 9)|
|13|2+z²−z³−y³+x²y|witness -9/4, -2, 1/2 (height 9)|
|14|1−2z−z²−y²z−x²z|witness -3/2, -1/6, -9/2 (height 9)|
|15|1+z²−y²z−2xyz−x²z|Fermat fourth-power descent|
|16|1+2z²−y²z−xyz+x²z|witness -23/15, 14/15, -5/9 (height 23)|
|17|2+z²−y²z−xyz+x²z|witness -23/15, 14/15, -9/5 (height 23)|
|18|1−z+z²−y+y²+x²|strictly positive quadratic|
|19|1−z+z²−yz+y²+x²|strictly positive quadratic|
|20|1−z+z²+y²−xy+x²|strictly positive quadratic|
|21|1+z²−yz+y²−xz+x²|strictly positive quadratic|
|22|1+z²−yz²+y²+x²+x²y|witness -10/3, -5/3, -7/6 (height 10)|
|23|1−z+z³+y²−xy+x²|witness -2/9, -1/9, -4/3 (height 9)|
|24|1−z²−z³−xyz−xy²+x²y|witness 9/2, -1/6, -2 (height 9)|
|25|1−z−z²−yz−y²z−x²z|witness -9/5, -7/5, -5 (height 9)|
|26|1−z−z²−y²z−xyz−x²z|witness -7/3, 11/12, -16/3 (height 16)|
|27|1−z²−z³−y²z−xyz−x²z|witness -1/6, 1/12, 3/4 (height 12)|
|28|1−z+z³−xy−xy²−x²y|witness 1/9, 3, -2/3 (height 9)|

All 13 listed positive witnesses independently checked in the original equations by clearing denominators. All 15 quadratic failures are strictly positive by elementary square completion (for e.g. index21, z²−yz−xz+x²+y²=(x−z/2)²+(y−z/2)²+z²/2). The nonquadratic failure index15 is 1+z²−z(x+y)²; z>0, and z=a/b reduced gives (x+y)²=(a²+b²)/(ab). Coprimality makes both numerator and denominator squares, then a,b individually squares, contradicting Fermat's nonzero fourth powers theorem. Hence exactly 16 insoluble and 6,459 soluble normalized classes. The displayed positive witnesses give the promised 23 upper bound, not a finite absence argument.

Sharpness: index16, 1+2z²+z(x²−xy−y²)=0, has least height23: (-23/15,14/15,-5/9). Necessarily z≠0. Put z=a/b,x=u/v reduced. The discriminant for the quadratic in y is 5x²−4q with q=−(1+2z²)/z; a rational root requires this discriminant to be a rational square. The following exact one-dimensional-per-z compiler checks every reduced z,x of height<=22, both roots and their reduced heights, and finds no witness. For z,x at indicated height23 the original substitution is zero. Index17 with constant2 and z² coefficient1 is also least23 (the norm ratio is related by z↦1/z), but one sharp case suffices.

```js
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function rat(n,d){let g=gcd(n,d);if(d<0)g=-g;return[n/g,d/g]}
let R=[];for(let a=-22;a<=22;a++)for(let b=1;b<=22;b++)if(gcd(a,b)===1)R.push([a,b]);
let count=0;for(let [a,b]of R){if(!a)continue;let [A,B]=rat(-b*b-2*a*a,a*b);for(let [u,v]of R){let [n,d]=rat(5*u*u*B-4*A*v*v,B*v*v);count++;if(n<0)continue;let s=Math.round(Math.sqrt(n)),t=Math.round(Math.sqrt(d));if(s*s!==n||t*t!==d)continue;for(let sign of [-1,1]){let [y,w]=rat(u*t+sign*s*v,-2*v*t);if(Math.max(Math.abs(y),w)<=22)throw Error("small root")}}}
console.log(count);
```

The full positive verification and canonical support-first bounded bank are replayable:
```js

const r=3,mons=[];function gen(e,k,left){if(k===r){if(e.some(Boolean))mons.push(e);return}for(let i=0;i<=left;i++)gen(e.concat(i),k+1,left-i)}gen([],0,3);
const ix=new Map(mons.map((m,i)=>[m.join(","),i])),perms=[];function perm(v){if(v.length===r)perms.push(v);else for(let i=0;i<r;i++)if(!v.includes(i))perm(v.concat(i))}perm([]);
const maps=perms.map(p=>mons.map(m=>ix.get(p.map(i=>m[i]).join(","))));
const sign=Array.from({length:1<<r},(_,s)=>mons.map(m=>m.reduce((a,e,i)=>a+e*((s>>i)&1),0)%2?-1:1));
const marks=Array.from({length:r},(_,k)=>mons.map((m,i)=>m[k]>=2?i:-1).filter(i=>i>=0));
const supports=[new Map(),new Map(),new Map()];let rawSupport=[new Set(),new Set(),new Set()];
function key(a){return a.slice().sort((x,y)=>x-y).map(x=>String.fromCharCode(65+x)).join("")}
function add(s,k){let sk=key(s);if(rawSupport[k].has(sk))return;rawSupport[k].add(sk);let best=maps.reduce((a,M)=>{let u=key(s.map(i=>M[i]));return a===null||u<a?u:a},null);if(!supports[k].has(best))supports[k].set(best,Array.from(best,x=>x.charCodeAt(0)-65))}
function base(a){if(a.length===r){add(a,0);for(let i=0;i<mons.length;i++)if(!a.includes(i)){add(a.concat(i),1);for(let j=i+1;j<mons.length;j++)if(!a.includes(j))add(a.concat(i,j),2);}return}for(let i of marks[a.length])base(a.concat(i))}base([]);
let bank=[],raw=0;
function compositions(n,s){if(n===0)return s===0?[[]]:[];let out=[];for(let i=1;i<=s-n+1;i++)for(let t of compositions(n-1,s-i))out.push([i,...t]);return out}
for(let k=0;k<3;k++)for(let [sk,s]of supports[k]){let stab=maps.filter(M=>key(s.map(i=>M[i]))===sk),seen=new Set();
 for(let c0=1;c0<=6-s.length;c0++)for(let v of compositions(s.length,6-c0))for(let b=0;b<1<<s.length;b++){
   let a=s.map((i,j)=>[i,((b>>j)&1?-1:1)*v[j]]);let best=null;
   for(let M of stab)for(let sg of sign){let tmp=a.map(([i,c])=>[M[i],c*sg[i]]).sort((a,b)=>a[0]-b[0]).map(x=>String.fromCharCode(70+x[1])).join("");if(best===null||tmp<best)best=tmp}
   let q=c0+":"+best;if(!seen.has(q)){seen.add(q);bank.push({c0,terms:s.map((i,j)=>[i,best.charCodeAt(j)-70])})}
 }
}
for(let k=0;k<3;k++)for(let c0=1;c0<=6-r-k;c0++)raw+=rawSupport[k].size*compositions(r+k,6-c0).length*(1<<(r+k));
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function rr(h){let out=[];for(let a=-h;a<=h;a++)for(let b=1;b<=h;b++)if(gcd(a,b)===1)out.push([a,b]);return out}
let hist={},left=bank,evals=0;
for(let h=1;h<=8;h++){let R=rr(h),need=left.slice(),found=0;for(let x of R)for(let y of R)for(let z of R){if(!need.length)break;let v=[x,y,z];let den=v.reduce((a,x)=>a*x[1]**3,1),mv=mons.map(m=>m.reduce((a,e,i)=>a*v[i][0]**e*v[i][1]**(3-e),1));let next=[];for(let p of need){evals++;let val=p.c0*den;for(let [i,c]of p.terms)val+=c*mv[i];if(val===0){found++;p.witness=v;p.height=h;}else next.push(p)}need=next}hist[h]={found,left:need.length};left=need}
return {raw,support:rawSupport.map(s=>s.size),orbits:supports.map(s=>s.size),total:bank.length,hist,evals,left:left.map(p=>({c0:p.c0,terms:p.terms.map(([i,c])=>[mons[i],c])})),witness:bank.filter(p=>p.height>=3).map(p=>({height:p.height,c0:p.c0,terms:p.terms.map(([i,c])=>[mons[i],c]),witness:p.witness}))}

```

All grid evaluations at height<=8 are exactly within 2^53; the discriminant compiler uses integer products and checks equality of integer squares, not floating acceptance. The 13 extra witnesses were found by quadratic-norm discriminant and mixed-term quadratic formulas, rather than inferring failure from the height-8 bank. No elliptic rank or BSD assumptions here.

Archive lenses: [sparse grounded-rook repair](https://github.com/eliottcassidy2000/abstract-structures/commit/3bd82d570a8d2a3771c95f467e7e7fca8f4264e1), [marked tangent direction](https://github.com/eliottcassidy2000/math/commit/f2f8f8166f1987f3caf362b7cfe4f52ee2dba10b), [quartic carry](https://github.com/eliottcassidy2000/abstract-structures/commit/5490ee4a978b002186df58f61143d0ede728b43a). The rare residuals are actual norm quadrics and the fourth-power descent, not all-input Laver bounds.
