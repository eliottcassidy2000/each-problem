# Mass-six four-variable shell: exact maximum least height four

30 December 2026. Independent enumeration of the next fixed-deficit shell, following the [reviewed mass-five three-variable theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/40c99a8bffd178a566cdf1a38210d7a6202f1bdb) and Hadamard's independently proposed exact-cubic C=1 enumeration. This includes **all degree-at-most-three S=6, r=4** inputs, including C=2 and quadratics. It does not cover bivariate or three-variable mass six.

Normalize nonzero constant C positive. Zero constant gives origin. The following sharpened linear-variable lemma covers all discarded cases at height ≤4, so the theorem indeed covers the whole four-variable shell. For any cubic with r≥4 active variables and nonzero constant, write p=A(y)x+B(y) if x is linear-only, and let s_A,s_B be their disjoint coefficient masses. If both are at least 2, the sign grid gives height ≤max(1,S−2). If s_A=1, A is a single unit monomial of degree ≤2, so at least one of the other ≥3 active variables does not occur in A and occurs in B. Set that variable to zero, losing at least one unit of B mass while keeping A nonzero on a sign assignment. Then |B|≤S−2 and |A|=1. If s_B=1 then B is the unit constant; A uses all the other ≥3 active variables. Since deg A≤2, some variable is not in every monomial of A. Setting it to zero preserves a nonzero polynomial and removes at least one unit of A mass. The three-point sign-grid interpolation finds a nonzero value |A|≤S−2. These branches prove height ≤max(1,S−2), hence ≤4 here, and justify confining the finite census to all four variables individually of degree at least two.

Each monomial provides a square/cube mark to at most one variable. Thus C≤2 and the only possibilities are: C=1, five distinct unit monomials; C=1, four distinct marked monomials with one doubled coefficient; C=2, four distinct unit monomials. There are 34 nonconstant monomials, five marked choices per variable, 625 four-element supports, 13,750 five-element supports covering all marks. Signed mass count after normalization is exactly 490,000.

## Independent symmetry enumeration and exact witness histogram

First quotient the weighted unsigned support by S4. There are 860 representatives. Then on each representative take the sign action together with its unsigned-support stabilizer, rather than quotienting all 490,000 signed forms directly. The total is 3,728 signed/permutation classes. Retain multiplicities by multiplying the unsigned orbit size by the relative sign orbit size. Exhaustive reduced rationals at heights 1,2,3,4 give the following **actual input counts** (not canonical class counts).

| C | total degree | count | h=1 | h=2 | h=3 | h=4 | insoluble |
|---:|---:|---:|---:|---:|---:|---:|---:|
|1|3|479616|476824|2472|312|8|0|
|2|3|9984|9088|896|0|0|0|
|1|2|384|360|0|0|0|24|
|2|2|16|11|4|0|0|1|

This independently matches Hadamard's exact genuine-cubic C=1 subbank and additionally verifies all 400 lower-degree inputs and the C=2 genuine cubics. The four insoluble canonical forms (multiplicities 8,12,4,1 respectively) are
```
1-w+w²+z²+y²+x²
1+w²-zw+z²+y²+x²
1+w²+z²+y²+2x²
2+w²+z²+y²+x²
```
Each is strictly positive over R, by completing the two displayed squares. The unique height-four orbit (eight inputs) is
 1+w²+z²−yzw+y²+x²=0.
Witness (x,y,z,w)=(−1,−4,−3,3) has sum of constant and squares 36 and yzw=36. The complete H≤3 replay excludes smaller height exactly. Hence maximum least height is FOUR on the entire S=6, r=4 shell, including the discarded linear-only inputs by the refined lemma. A PR finite-grid solver is explicit; q_exp(S+5)≥S+5 wherever defined, so the strict Laver bound holds. General mass-six solubility and the maximum for the whole affine family remain open.

## Replay (standalone JavaScript)

All integer evaluations are exact: for H≤4 and degree≤3 in four variables, after clearing common denominators via ∏b_i³ each term ≤4^12, sum≤6·4^12, below 2^53.

```js
const n=4,mons=[];
function rec(m,k){if(m.length===n){if(m.some(x=>x))mons.push(m);return}
 for(let i=0;i<=k;i++)rec([...m,i],k-i)}
rec([],3);
const idx=new Map(mons.map((m,i)=>[m.join(","),i]));
const marks=mons.map(m=>m.findIndex(x=>x>=2));
const groups=Array.from({length:n},(_,i)=>mons.map((m,j)=>marks[j]===i?j:null).filter(x=>x!==null));
const perms=[];function perm(a,b){if(!b.length){perms.push(a);return}for(let x of b)perm([...a,x],b.filter(y=>y!==x))}
perm([],Array.from({length:n},(_,i)=>i));
const pm=perms.map(p=>mons.map(m=>idx.get(p.map(i=>m[i]).join(","))));
const sm=Array.from({length:16},(_,z)=>mons.map(m=>m.reduce((s,e,i)=>s*((z>>i&1)&&e%2?-1:1),1)));
let base=[];
for(let i of groups[0])for(let j of groups[1])for(let k of groups[2])for(let l of groups[3])base.push([i,j,k,l].sort((a,b)=>a-b));
let five=new Map();
for(let m of base)for(let i=0;i<mons.length;i++)if(!m.includes(i)){
 let a=[...m,i].sort((a,b)=>a-b);five.set(a.join(","),a)}
let unsigned=new Map();
function add(C,mags){let best;for(let map of pm){let a=mags.map(([i,m])=>[map[i],m]).sort((x,y)=>x[0]-y[0]);let k=JSON.stringify([C,...a]);if(best===undefined||k<best)best=k}
 unsigned.set(best,(unsigned.get(best)||0)+1)}
for(let m of five.values())add(1,m.map(i=>[i,1]));
for(let m of base){add(2,m.map(i=>[i,1]));for(let j=0;j<4;j++)add(1,m.map((x,k)=>[x,k===j?2:1]))}
let cases=[];
for(let [k,um]of unsigned){let p=JSON.parse(k),C=p[0],a=p.slice(1),ak=JSON.stringify(a),stab=pm.filter(map=>JSON.stringify(a.map(([i,m])=>[map[i],m]).sort((x,y)=>x[0]-y[0]))===ak),signs=new Map();
 for(let z=0;z<(1<<a.length);z++){
 let v=a.map(([i,m],j)=>[i,z>>j&1?-m:m]),best;
 for(let map of stab)for(let s of sm){let g=v.map(([i,c])=>[map[i],c*s[i]]).sort((x,y)=>x[0]-y[0]),q=JSON.stringify([C,...g]);if(best===undefined||q<best)best=q}
 signs.set(best,(signs.get(best)||0)+1)}
 for(let [s,m]of signs)cases.push({p:JSON.parse(s),m:um*m,h:null,w:null})}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function rats(H){let a=[];for(let x=-H;x<=H;x++)for(let b=1;b<=H;b++)if(gcd(x,b)===1)a.push([x,b,Math.max(Math.abs(x),b)]);return a}
if(base.length!==625||five.size!==13750||unsigned.size!==860||cases.length!==3728||cases.reduce((s,x)=>s+x.m,0)!==490000)throw Error("census");
for(let H=1;H<=4;H++){let R=rats(H),pending=cases.filter(x=>x.h===null);
 for(let x of R)for(let y of R)for(let z of R)for(let w of R){
 let pt=[x,y,z,w];if(Math.max(...pt.map(a=>a[2]))!==H)continue;
 let den=pt.reduce((p,a)=>p*a[1]**3,1),v=mons.map(m=>m.reduce((s,e,i)=>s*pt[i][0]**e*pt[i][1]**(3-e),1));
 for(let a of pending){if(a.h!==null)continue;let s=a.p[0]*den;
 for(let [j,c]of a.p.slice(1))s+=c*v[j];
 if(!s){a.h=H;a.w=pt.map(a=>a.slice(0,2))}}
 }}
let hist={};for(let a of cases){let deg=a.p.slice(1).some(([i])=>mons[i].reduce((s,x)=>s+x,0)===3)?3:2;
 let k=a.p[0]+":"+deg,g=hist[k]||{};g[a.h]=(g[a.h]||0)+a.m;hist[k]=g}
console.log(hist,cases.filter(a=>a.h===4||a.h===null));
if(cases.filter(a=>a.h===null).length!==4||cases.filter(a=>a.h===4).length!==1)throw Error("residual");
```

Three reusable mechanisms: [grounded sparse repair](https://github.com/eliottcassidy2000/abstract-structures/commit/3bd82d570a8d2a3771c95f467e7e7fca8f4264e1), [sparse cubic reconstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/309ba7c3cc69b2f06cf5278fc24bf79daa8b14b6), and [quartic carry register](https://github.com/eliottcassidy2000/abstract-structures/commit/5490ee4a978b002186df58f61143d0ede728b43a). The stabilizer quotient retains literal coefficient support and signs. This is complementary to the peer protected-port compiler rather than a claim of a general height bound.
