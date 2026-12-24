# Paley(11): root-normalized Fourier calculation

Convention: alternating deletion boundary on words of distinct vertices only, consecutive arcs x→y iff y−x is a nonzero square modulo 11. Ω_j is the allowed-path subspace whose boundary has no forbidden face. This corrects the tentative concentration premise in [earlier Paley11 discussion](https://github.com/eliottcassidy2000/each-problem/commit/de5210bd2d9bcbb357f2175321b2a264b146bf11). In particular H8 does not have rank 10 over Q or F11.

**Result.** Over Q, the Betti vector from 0 through 10 is (1,0,0,0,0,5,15,0,0,0,0). Translation acts trivially on H5, and H6 ≅ Q^5 ⊕ Q(ζ11) as a Q[C11]-module. Over F11, H_j=0 for j≥7. No complete modular Betti calculation is claimed here.

## Exact rank proof
Normalize each allowed word by translating its first vertex to zero. Forbidden faces never delete the first vertex, so the forbidden constraint matrix F_j is literally repeated root by root. Its kernel is free as an F11[C11]-module. Write D_j for the entire boundary on allowed words with allowed and forbidden rows, after specialization of the cyclic character t. Face deletion carries coefficient (-1)^k t^a, where a is its first vertex before normalization. Thus rank of boundary restricted to Ω_j = rank(D_j)−rank(F_j). For j=0 set both ranks zero; degrees above 10 vanish.

The exact rows below omit degree 0, whose Ω rank is 1:
- raw A: 5,25,110,430,1430,3970,8735,14395,15745,8645.
- forbidden F, exact Q and F11 and F23: 0,5,40,225,970,3270,8045,13945,15565,8615.
- full D over Q trivial character: 0,10,55,280,1120,3575,8435,14245,15715,8645.
- full D over F23 at t=2 (order 11): 1,9,56,279,1121,3579,8435,14245,15715,8645.
- full D over F11 at t=1: 0,9,55,279,1120,3575,8435,14245,15715,8645.

Consequently Ω ranks per root: 1,5,20,70,205,460,700,690,450,180,30, with alternating sum 1. Trivial character has exact rational Betti vector (1,0,0,0,0,5,5,0,0,0,0). In F23 the nontrivial t=2 specialization has only one homology dimension, in degree 6. An integer polynomial minor nonzero at t=2 modulo 23 cannot vanish at ζ11 over Q (Φ11(2)=0 mod 23), so each nontrivial rational character has Betti dimensions bounded above by this field computation, since F ranks agree. Euler characteristic 1 forces equality. Galois conjugacy supplies all ten nontrivial characters.

Over F11 let R=F11[C11]=F11[x]/(x^11) (generator 1+x). Forbidden root blocks imply Ω is a complex of finite free R-modules. Cancel any unit differential entry by invertible row/column operations, splitting off a contractible two-term summand; iterate. Remaining differentials are zero mod x, hence remaining module ranks are the homology dimensions of the coinvariant complex. The F11,t=1 calculation gives (1,1,1,1,1,5,5,0,0,0,0). Consequently the minimal free complex ends in degree 6 and the original homology vanishes in degrees ≥7 over F11. The earlier conditional Paley-p head prediction does not apply at p=11.

## Reproducible arithmetic (plain JavaScript)
The following independent exact integer and modular row eliminators regenerate the data, with no floating point rank decisions. Singleton rows are unit-coordinate pivots over the respective field; general integer elimination cross-multiplies and divides by a gcd.

```javascript
function rationalRoot(p,js){let Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p)),arc=(a,b)=>Q.has((b-a+p)%p),P=[[[0]]];for(let j=1;j<p;j++){let L=[];for(let w of P[j-1])for(let x=0;x<p;x++)if(!w.includes(x)&&arc(w.at(-1),x))L.push([...w,x]);P.push(L)}
let gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
function rank(input,n){let rows=input.map(r=>new Map(r)),cols=Array.from({length:n},()=>new Set),todo=[];rows.forEach((r,i)=>{if(r.size===1)todo.push(i);for(let j of r.keys())cols[j].add(i)});let count=0;for(let i of todo){let r=rows[i];if(r.size!==1)continue;let j=r.keys().next().value;count++;for(let h of cols[j]){rows[h].delete(j);if(rows[h].size===1)todo.push(h)}cols[j].clear()}let B=new Map,max=0;rows=rows.filter(r=>r.size).sort((a,b)=>a.size-b.size);for(let r of rows){while(r.size){let i=Math.min(...r.keys()),q=B.get(i);if(!q){B.set(i,r);max=Math.max(max,r.size);break}let x=r.get(i),y=q.get(i),g=gcd(x,y);for(let [j,v] of r)r.set(j,v*y/g);for(let [j,v] of q){let a=(r.get(j)||0n)-v*x/g;if(a)r.set(j,a);else r.delete(j)}let h=0n;for(let v of r.values())h=gcd(h,v);if(h>1n)for(let[j,v]of r)r.set(j,v/h)}}return{rank:count+B.size,max}}
let ans=[];for(let j of js){let M=new Map,F=new Set,allowed=new Set(P[j-1].map(w=>w.join(",")));for(let[i,w]of P[j].entries())for(let k=0;k<w.length;k++){let u=w.filter((_,h)=>h!==k),a=u[0];u=u.map(x=>(x-a+p)%p);let s=u.join(",");if(!M.has(s))M.set(s,new Map);let R=M.get(s),v=(R.get(i)||0n)+(k%2?-1n:1n);if(v)R.set(i,v);else R.delete(i);if(!allowed.has(s))F.add(s)}let fs=rank([...F].map(s=>M.get(s)),P[j].length),ds=rank([...M.values()],P[j].length);let r={j,a:P[j].length,F:fs,D:ds};ans.push(r);notify(r)}return ans}
function charRank(p,q,t){let Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p)),arc=(a,b)=>Q.has((b-a+p)%p),P=[[[0]]];for(let j=1;j<p;j++){let L=[];for(let w of P[j-1])for(let x=0;x<p;x++)if(!w.includes(x)&&arc(w.at(-1),x))L.push([...w,x]);P.push(L)}let inv=new Int32Array(q);inv[1]=1;for(let i=2;i<q;i++)inv[i]=(q-Math.floor(q/i)*inv[q%i]%q)%q;let pow=[1];for(let i=1;i<p;i++)pow.push(pow.at(-1)*t%q);
function rank(input,n){let rows=input.map(r=>new Map(r)),cols=Array.from({length:n},()=>new Set),todo=[];rows.forEach((r,i)=>{if(r.size===1)todo.push(i);for(let j of r.keys())cols[j].add(i)});let count=0;for(let i of todo){let r=rows[i];if(r.size!==1)continue;let j=r.keys().next().value;count++;for(let h of cols[j]){rows[h].delete(j);if(rows[h].size===1)todo.push(h)}cols[j].clear()}let B=new Map;rows=rows.filter(r=>r.size).sort((a,b)=>a.size-b.size);for(let r of rows){while(r.size){let i=Math.min(...r.keys()),s=B.get(i),x=r.get(i);if(!s){for(let[k,v]of r)r.set(k,v*inv[x]%q);B.set(i,r);break}for(let[k,v]of s){let a=((r.get(k)||0)-v*x)%q;if(a<0)a+=q;if(a)r.set(k,a);else r.delete(k)}}}return count+B.size}
let ans=[];for(let j=1;j<p;j++){let M=new Map,F=new Set,allowed=new Set(P[j-1].map(w=>w.join(",")));for(let[i,w]of P[j].entries())for(let k=0;k<w.length;k++){let u=w.filter((_,h)=>h!==k),a=u[0];u=u.map(x=>(x-a+p)%p);let s=u.join(",");if(!M.has(s))M.set(s,new Map);let R=M.get(s),v=((R.get(i)||0)+(k%2?q-1:1)*pow[a])%q;if(v)R.set(i,v);else R.delete(i);if(!allowed.has(s))F.add(s)}let fs=rank([...F].map(s=>M.get(s)),P[j].length),ds=rank([...M.values()],P[j].length);let r={j,a:P[j].length,F:fs,D:ds};ans.push(r)}let a=[1,...ans.map(x=>x.a-x.F)],betti=a.map((x,i)=>x-(i?ans[i-1].D-ans[i-1].F:0)-(i<p-1?ans[i].D-ans[i].F:0));return{p,q,t,ans,a,betti}}
console.log(rationalRoot(11,Array.from({length:10},(_,i)=>i+1)));
console.log(charRank(11,23,2));
console.log(charRank(11,11,1));
```
Replace notify with console.log (or define const notify=console.log) in a standalone runtime. Rank of the full ordinary root complex is not inferred by multiplying trivial-character ranks. The root-moving face must retain its phase.
