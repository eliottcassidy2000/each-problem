# Complete mass-seven four-active-variable shell, sharp height seven

Normalize positive constant C. Constant zero gives the origin. A linear-only variable has a witness of height≤S−2=5 by the [linear-port lemma](https://github.com/eliottcassidy2000/each-problem/commit/d2fb93b93eeb02e6b4326cf969a4415dcc48878b), since r≥4. Otherwise each of the four active variables has a square/cube mark. As each degree≤3 monomial marks at most one variable, C=1,2,3. There are four unit markings plus 3−C spare mass units, which can double existing coefficients or add monomials.

The independent exact enumeration of all 12,190,000 normalized marked signed inputs gives:
- C=1: 11700000 signed, 221875 unsigned weighted supports, 10110 permutation support orbits, 11580406 at height 1, 900 residual signed classes
- C=2: 480000 signed, 16250 unsigned weighted supports, 815 permutation support orbits, 446228 at height 1, 350 residual signed classes
- C=3: 10000 signed, 625 unsigned weighted supports, 45 permutation support orbits, 6149 at height 1, 61 residual signed classes
Total height-one count 12,032,783; residual exact counts H=2:154222, H=3:2328, H=4:272, H=5:80, H=7:8, insoluble:307. There are no height-six entries. The residual height≥5 genuine-cubic types are:
- [[2,[0,0,0,2]],[1,[0,0,2,0]],[1,[0,1,1,1]],[1,[0,2,0,0]],[1,[2,0,0,0]]]; 24 signed, height 5, witness [[0,1],[-5,1],[-4,1],[-3,1]]
- [[2,[0,0,0,2]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[1,1,1,0]],[1,[2,0,0,0]]]; 8 signed, height 7, witness [[-6,1],[-7,3],[-6,1],[-5,3]]
- [[1,[0,0,0,2]],[1,[0,0,1,1]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[1,1,0,1]],[1,[2,0,0,0]]]; 48 signed, height 5, witness [[4,1],[-5,2],[-3,2],[3,1]]
- [[1,[0,0,0,2]],[1,[0,0,2,0]],[2,[0,1,1,1]],[1,[0,2,0,0]],[1,[2,0,0,0]]]; 8 signed, height 5, witness [[-3,4],[-5,2],[-5,2],[-5,4]]
The monomial ordering is given by the generator below. Every remaining unresolved input is a strictly positive quadratic. Its 16 orbit representatives are:
- C=1, [[1,[0,0,0,1]],[2,[0,0,0,2]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (8)
- C=1, [[1,[0,0,0,1]],[1,[0,0,0,2]],[1,[0,0,1,0]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (24)
- C=1, [[1,[0,0,0,1]],[1,[0,0,0,2]],[1,[0,0,1,1]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (48)
- C=1, [[1,[0,0,0,1]],[1,[0,0,0,2]],[2,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (24)
- C=1, [[1,[0,0,0,1]],[1,[0,0,0,2]],[1,[0,0,2,0]],[1,[0,1,1,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (48)
- C=1, [[3,[0,0,0,2]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (4)
- C=1, [[2,[0,0,0,2]],[1,[0,0,1,1]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (24)
- C=1, [[2,[0,0,0,2]],[2,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (6)
- C=1, [[2,[0,0,0,2]],[1,[0,0,2,0]],[1,[0,1,1,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (24)
- C=1, [[1,[0,0,0,2]],[2,[0,0,1,1]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (12)
- C=1, [[1,[0,0,0,2]],[1,[0,0,1,1]],[1,[0,0,2,0]],[1,[0,1,0,1]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (48)
- C=1, [[1,[0,0,0,2]],[1,[0,0,1,1]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[1,1,0,0]],[1,[2,0,0,0]]] (12)
- C=2, [[1,[0,0,0,1]],[1,[0,0,0,2]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (8)
- C=2, [[2,[0,0,0,2]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (4)
- C=2, [[1,[0,0,0,2]],[1,[0,0,1,1]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (12)
- C=3, [[1,[0,0,0,2]],[1,[0,0,2,0]],[1,[0,2,0,0]],[1,[2,0,0,0]]] (1)
All have positive square coefficients, and at most two spare units after the four squares and constant. Two cross units are absorbed by |uv|≤(u²+v²)/2. Two distinct linear units cost at most 1/2 by completing squares, or one cross plus one linear unit costs at most 1/2 (the cross leaves at least half of the relevant square). A lone linear coefficient two does not appear among the unresolved forms. Thus each residual quadratic is ≥1/2. The height-seven class is 1+x²+y²+z²+2w²+xyz, at (−6,−7/3,−6,−5/3). It is excluded at all smaller heights by the exact rational-root test. This proves sharp **7** for the full four-variable shell, not just the marked inputs.

## Complete replay
```js
const n=4,mons=[];function rec(a,k){if(a.length===n){if(a.some(Boolean))mons.push(a);return}for(let i=0;i<=k;i++)rec([...a,i],k-i)}rec([],3);let M=mons.length;const idx=new Map(mons.map((m,i)=>[m.join(","),i]));const groups=Array.from({length:n},(_,i)=>mons.map((m,j)=>m[i]>=2?j:-1).filter(j=>j>=0));let perms=[];function perm(a,b){if(!b.length)perms.push(a);else for(let i of b)perm([...a,i],b.filter(j=>j!==i))}perm([],Array.from({length:n},(_,i)=>i));let maps=perms.map(p=>mons.map(m=>idx.get(p.map(i=>m[i]).join(","))));const grid=[];function pt(a){if(a.length===n){grid.push(mons.map(m=>m.reduce((v,e,i)=>v*a[i]**e,1)));return}for(let i of [0,1,-1])pt([...a,i])}pt([]);const signMaps=Array.from({length:2**n},(_,z)=>mons.map(m=>m.reduce((v,e,i)=>v*((z>>i&1)&&e%2?-1:1),1)));let parts=[],cases=[];
for(let C=1;C<=3;C++){
let keys=new Set();function ext(a,k,start){if(!k){keys.add(a.slice().sort((x,y)=>x-y).join(","));return}for(let j=start;j<M;j++)ext([...a,j],k-1,j)}
function base(a){if(a.length<n){for(let i of groups[a.length])base([...a,i]);return}ext(a,3-C,0)}base([]);const count=keys.size;let U=0,total=0,h1=0,nc=0;
while(keys.size){let k=keys.values().next().value,a=k.split(",").map(Number),orbit=0,stab=[];for(let map of maps){let g=a.map(i=>map[i]).sort((x,y)=>x-y).join(",");if(keys.delete(g))orbit++;if(g===k)stab.push(map)}U++;let support=[...new Set(a)],weights=support.map(j=>a.filter(x=>x===j).length),remaining=new Set();for(let mask=0;mask<2**support.length;mask++){let co=weights.map((v,i)=>mask>>i&1?-v:v);total+=orbit;let ok=false;for(let p of grid){let s=C;for(let i=0;i<support.length;i++)s+=co[i]*p[support[i]];if(!s){ok=true;break}}if(ok)h1+=orbit;else remaining.add(mask)}while(remaining.size){let mask=remaining.values().next().value,co=weights.map((v,i)=>mask>>i&1?-v:v),mult=0;for(let map of stab)for(let signs of signMaps){let v=0;for(let i=0;i<support.length;i++)if(co[i]*signs[support[i]]<0)v|=1<<support.indexOf(map[support[i]]);if(remaining.delete(v))mult++}
cases.push({C,p:support.map((j,i)=>[j,co[i]]),count:orbit*mult,h:null});nc++}}parts.push({C,count,U,total,h1,nc});}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
for(let H=2;H<=4;H++){let R=[];for(let x=-H;x<=H;x++)for(let b=1;b<=H;b++)if(gcd(x,b)===1)R.push([x,b,Math.max(Math.abs(x),b)]);
let pending=cases.filter(a=>!a.h);for(let p of R)for(let q of R)for(let r of R)for(let s of R){if(Math.max(p[2],q[2],r[2],s[2])!==H)continue;let pt=[p,q,r,s];let den=pt.reduce((v,a)=>v*a[1]**3,1);let v=mons.map(m=>m.reduce((s,e,i)=>s*pt[i][0]**e*pt[i][1]**(3-e),1));for(let a of pending)if(a.h===null){let z=a.C*den;for(let [i,c]of a.p)z+=c*v[i];if(z===0){a.h=H;a.w=pt.map(x=>x.slice(0,2))}}}}
const last=cases.filter(a=>!a.h&&a.p.some(([i])=>mons[i].reduce((s,v)=>s+v,0)===3));
function R(H){let r=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++)if(gcd(a,b)===1)r.push([a,b]);return r}
function solve(c,H){const terms=c.p.map(([i,v])=>[mons[i],v]);let j=[0,1,2,3].find(j=>terms.every(([m])=>m[j]<=2)),other=[0,1,2,3].filter(i=>i!==j),r=R(H);for(let u of r)for(let v of r)for(let w of r){let pt=[u,v,w],q=[c.C*pt.reduce((s,p)=>s*p[1]**3,1),0,0];for(let [m,a]of terms)q[m[j]]+=a*pt.reduce((s,p,k)=>s*p[0]**m[other[k]]*p[1]**(3-m[other[k]]),1);let z=null;if(!q[0])z=[0,1];else {let deg=q.findLastIndex(x=>x!==0);if(deg===0)continue;let g=q.reduce(gcd,0);q=q.map(x=>x/g);for(let b=1;b<=H&&!z;b++)if(q[deg]%b===0)for(let a=1;a<=H&&!z;a++)if(q[0]%a===0&&gcd(a,b)===1)for(let s of [-1,1])if(q.reduce((v,c,k)=>k<=deg?v+c*(s*a)**k*b**(deg-k):v,0)===0){z=[s*a,b];break}}
if(z){let ans=[];ans[j]=z;other.forEach((v,k)=>ans[v]=pt[k]);return ans}}}
for(let H=5;H<=7;H++)for(let c of last.filter(a=>!a.h)){let w=solve(c,H);if(w){c.h=H;c.w=w}}
const hist=cases.reduce((s,a)=>(s[a.h]=(s[a.h]||0)+a.count,s),{});if(hist[2]!==154222||hist[3]!==2328||hist[4]!==272||hist[5]!==80||hist[7]!==8||hist.null!==307||cases.length!==1311)throw Error("histogram");console.log(parts,hist,last);
```

All arithmetic is exact: four-variable point evaluations ≤7·4^12, and the coefficient and root-divisor evaluations for H≤7 are bounded by 7·7^12, far below 2^53. The residual quadratic positivity argument covers every remaining orbit. This is not the whole mass-seven theorem, since 2- and 3-variable inputs remain.
