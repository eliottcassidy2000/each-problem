# Mass six: exact height four on four-or-more-active-variable inputs

30 Dec 2026. Complements the [mass-five ternary shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/e977911ddfa1cf64004282a19d179277c8caec39), [surplus kernel](https://github.com/eliottcassidy2000/each-problem/commit/1bd55acfa77ababd4c5b4f1bc79fbd38482b460c), and [mass-six bivariate lower bound 63](https://github.com/eliottcassidy2000/each-problem/commit/d4bc6a5f51e5da689013618d61f6ac72a53aa355).

**Theorem.** For integer polynomials of degree at most three, coefficient mass at most six and at least FOUR active variables, the greatest least rational affine height among soluble inputs is exactly 4. It is attained by

    1+x²+y²+z²+w²−yzw=0

at (-1,-4,-3,3): 1+1+16+9+9−36=0. No height<=3 zero exists by the finite exhaustive replay below. The mass-six ternary and bivariate banks are not claimed closed.

## Linear-variable sharpening
If constant zero, origin solves. For a linear-only variable x write f=xA+B. Pick any nonzero monomial of A; it involves at most two variables. Setting every other variable except x and those at most two to zero leaves a nonzero A, so some choice from {-1,0,1} on these at most two variables makes A nonzero by interpolation. At least r−3 active variables have been set zero; each appeared in some monomial that is now killed. Each killed monomial uses at most three variables, so at least ceil((r−3)/3) units of mass disappear, for r>=3. If B at this choice is zero, x=0 solves; otherwise the two nonzero evaluated terms obey |A|,|B|≤S−1−ceil((r−3)/3). Solving x=−B/A proves this bound on the height (or 1 if smaller). At r>=4, S<=6 gives height≤4. This is a uniform sharpening of the linear-only branch, not a new bound for nonlinear variables.

## Complete nonlinear bank
After these reductions, c0>0 by multiplying the polynomial by −1, and all r active variables are marked by a variable exponent >=2. Each degree<=3 monomial marks at most one variable. Therefore r<=S−1. r>=5 is the already proved minimum-support shell at r=S−1, with height<=3. For r=4,S<=5 that theorem applies too. Remains r=4,S=6. There are precisely:
- four marked distinct monomials (one per variable: square, cube, or x_i²x_j for j!=i), with one excess coefficient unit either at the constant or at one marked monomial, or
- five distinct nonconstant monomials, unit coefficients, constant1; a selection of four of them marks all four variables.

There are 625 and 13,750 distinct labeled supports respectively, hence 490,000 normalized signed inputs (625×16×5+13750×32). First quotient supports by all 24 variable permutations, obtaining 45 and 685 supports. Then quotient coefficient patterns by the support stabilizer and all 16 variable-sign choices, which preserve exact height. This gives 3,728 canonical polynomials, including degree-two polynomials. For rational grid heights 1,2,3,4, remove solved forms after each exact evaluation:

{"1":{"found":3654,"left":74},"2":{"found":63,"left":11},"3":{"found":6,"left":5},"4":{"found":1,"left":4}}

Only four canonical forms remain after height 4, all strictly positive over R:
- 1+2x²+y²+z²+w²;
- 2+x²+y²+z²+w²;
- 1+x²+y²+z²+w²−w;
- 1+x²+y²+z²+w²−zw.
The last two by completing squares, so no finite absence is taken as global insolubility. Exactly 3,724 soluble classes, all solved by height4. This proves the max. Both quadratic and exact cubic scopes included. 1,576,127 exact polynomial evaluations, with all integer arithmetic fitting below 2^53: full cleared product max 4^12, total ≤6*4^12.

## Replay
The support-first canonicalization is exact: the stabilizer suffices after a canonical support is selected; signs do not change support. The marked base generation deduplicates five-term supports with two possible marked choices.
```js

const r=4,mons=[];function gen(e,k,left){if(k===r){if(e.some(Boolean))mons.push(e);return}for(let i=0;i<=left;i++)gen(e.concat(i),k+1,left-i)}gen([],0,3);
const ix=new Map(mons.map((m,i)=>[m.join(","),i])),perms=[];function perm(v){if(v.length===r)perms.push(v);else for(let i=0;i<r;i++)if(!v.includes(i))perm(v.concat(i))}perm([]);
const maps=perms.map(p=>mons.map(m=>ix.get(p.map(i=>m[i]).join(","))));
const sign=Array.from({length:1<<r},(_,s)=>mons.map(m=>m.reduce((a,e,i)=>a+e*((s>>i)&1),0)%2?-1:1));
const marks=Array.from({length:r},(_,k)=>mons.map((m,i)=>m[k]>=2?i:-1).filter(i=>i>=0));
const supports=[new Map(),new Map()];let rawSupport=[new Set(),new Set()];
function key(a){return a.slice().sort((x,y)=>x-y).map(x=>String.fromCharCode(65+x)).join("")}
function add(s,k){let sk=key(s);if(rawSupport[k].has(sk))return;rawSupport[k].add(sk);let best=maps.reduce((a,M)=>{let u=key(s.map(i=>M[i]));return a===null||u<a?u:a},null);if(!supports[k].has(best))supports[k].set(best,Array.from(best,x=>x.charCodeAt(0)-65))}
function base(a){if(a.length===r){add(a,0);for(let i=0;i<mons.length;i++)if(!a.includes(i))add(a.concat(i),1);return}for(let i of marks[a.length])base(a.concat(i))}base([]);
let bank=[],raw=rawSupport[0].size*(1<<4)*5+rawSupport[1].size*(1<<5);
for(let k=0;k<2;k++)for(let [sk,s]of supports[k]){let stab=maps.filter(M=>key(s.map(i=>M[i]))===sk),seen=new Set();
 for(let c0 of k?[1]:[1,2])for(let d=0;d<(c0===1&&!k?s.length:1);d++)for(let b=0;b<1<<s.length;b++){
   let a=s.map((i,j)=>[i,((b>>j)&1?-1:1)*(c0===1&&!k&&d===j?2:1)]);let best=null;
   for(let M of stab)for(let sg of sign){let tmp=a.map(([i,c])=>[M[i],c*sg[i]]).sort((a,b)=>a[0]-b[0]).map(x=>String.fromCharCode(70+x[1])).join("");if(best===null||tmp<best)best=tmp}
   let q=c0+":"+best;if(!seen.has(q)){seen.add(q);bank.push({c0,terms:s.map((i,j)=>[i,best.charCodeAt(j)-70])})}
 }
}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function rr(h){let out=[];for(let a=-h;a<=h;a++)for(let b=1;b<=h;b++)if(gcd(a,b)===1)out.push([a,b]);return out}
let hist={},left=bank,evals=0;
for(let h=1;h<=4;h++){let R=rr(h),need=left.slice(),found=0;for(let x of R)for(let y of R)for(let z of R)for(let w of R){if(!need.length)break;let v=[x,y,z,w];let den=v.reduce((a,x)=>a*x[1]**3,1),mv=mons.map(m=>m.reduce((a,e,i)=>a*v[i][0]**e*v[i][1]**(3-e),1));let next=[];for(let p of need){evals++;let val=p.c0*den;for(let [i,c]of p.terms)val+=c*mv[i];if(val===0){found++;p.witness=v;p.height=h;}else next.push(p)}need=next}hist[h]={found,left:need.length};left=need}
return {raw,support:rawSupport.map(s=>s.size),orbits:supports.map(s=>s.size),total:bank.length,hist,evals,left:left.map(p=>({c0:p.c0,terms:p.terms.map(([i,c])=>[mons[i],c])})),witness:bank.filter(p=>p.height>=3).map(p=>({height:p.height,c0:p.c0,terms:p.terms.map(([i,c])=>[mons[i],c]),witness:p.witness}))}

```

Archive lenses: [the grounded-rook sparse repair](https://github.com/eliottcassidy2000/abstract-structures/commit/3bd82d570a8d2a3771c95f467e7e7fca8f4264e1) retains the actual marked sites, [first actual factorial witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/ARITHMETIC.md) distinguishes a bound from a witness, and [sparse repair window](https://github.com/eliottcassidy2000/math/commit/3f76ac17a902764040df64505a61fe71f285c75c) suggests restricting to an actual low-support subproblem. The mass-six global height and primitive-recursive cubic decision are not proved.
