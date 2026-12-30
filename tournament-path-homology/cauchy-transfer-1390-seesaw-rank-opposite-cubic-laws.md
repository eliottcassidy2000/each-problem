# Transfer 1390 — the seesaw rank change has both cubic signs

Source: [kind-pasteur 2026-03-25 S28](https://github.com/eliottcassidy2000/math/commit/80cd310bfbab54606972bb2deb7d776b84eb046c), actual 300-sample SVD script and output. The proposed exact +1 in rank d3 when beta1 increases is already contradicted by the reported mean +0.40. This note replaces the heuristic with an exact identity and two strong single-flip witnesses; it does not refute or prove beta1*beta3=0.

For any n-vertex tournament, let P denote the number of directed length-two paths, F the number of arcs lying in at least one directed triangle, and r_i=rank(partial_i|Omega_i). Over every field, forbidden boundary rows of allowed two-paths have disjoint column supports (each path has at most one forbidden face) and unit entries. Consequently dim Omega2=P-F. In a tournament no consecutive or nonconsecutive repeated vertex appears in a two-path, so this identity is valid in both conventions. Also P=binom(n,3)+2 c3 and F counts the reversed endpoints with a two-path. Euler exactness gives

r3=P-F-binom(n,2)+n-1+beta1-beta2.

Thus with fixed n and unchanged beta2, the seesaw's actual rank increment is 2 Delta c3 - Delta F + Delta beta1. It need not be +1 or even positive. The exact higher-dimensional relation is beta1+beta3-beta2=dim Omega3-dim Omega2+binom(n,2)-n+1-r4.

## Two physical single flips, both endpoints strong

For mask m, increasing index i<j uses the next bit in lexicographic pair order, where 1 means i→j, 0 means j→i. All four boards below are strong. Each pair differs in one bit. Raw blocked-matrix rational elimination (and modular elimination at 2,3) gives:

|mask|P|F|Omega2|r2|r3|beta1,beta2,beta3|
|---|---:|---:|---:|---:|---:|---|
|1981919|53|17|36|15|21|0,0,0|
|1998303|49|16|33|14|19|1,0,0|
|726191|55|15|40|15|25|0,0,0|
|726189|59|16|43|14|29|1,0,0|

The distinct-vertex and regular path conventions agree on these low Betti groups, but have different Omega3 and r4. See replay below.

## Unbounded opposite rank changes under uniform transitive substitution

For the *regular* GLMY convention, use the [integral transitive-fiber prism contraction](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798). Replace each vertex by a transitive t-vertex fiber; every coarse arc is replaced with the full t-by-t uniform rectangle. Projection and the first-vertex section are homotopy inverse (the direction from the selected first vertex to the original gives the standard prism). This is specifically NOT a contraction asserted for the distinct-vertex convention. The two pairs keep their beta profiles over Q,F2,F3, and all remain strong.

P_t=t^3 P + 2 binom(n,2) t binom(t,2) + n binom(t,3) by counting paths on three distinct fibers, on two fibers, and inside one. F_t=t²F: internal arcs never form a triangle, and no triangle has exactly two fiber labels. Therefore the rank changes on the two physical block flips are respectively

-4t³+t²+1 and +4t³-t²+1.

Their magnitudes are unbounded and opposite at the same order 7t while beta1 rises from 0 to 1 and beta2=beta3=0 on both sides. The block flip changes t² arcs, not one; the base t=1 is a single flip. No sign of the raw rank change can prove the archived homological seesaw. This is an exact obstruction to that proof mechanism and makes no assertion about a universal seesaw inequality.

## Three archive lenses
- [Two-lift shape closure](https://github.com/eliottcassidy2000/math/commit/6e489380cd013acd26c05765b8e99c340cb9e18e): height-uniform residue cover versus physical height. Here the fixed base Betti profile survives arbitrary transverse fiber height, but raw ranks do not.
- [Mertens-hard near resonance](https://github.com/eliottcassidy2000/math/commit/021cc0c50435caf6e5eb4f76ed9668a65f21bb0f): bare counts are insufficient because signed cancellations matter. Here the exact difference of path counts and forbidden endpoint counts replaces a scalar rank heuristic.
- [Exact weighted B5 census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5751-L5759): literal weighted bin accounting instead of uniformly overcharging a bank. The analogous separated read is P and F.

Atlas: concepts/local-update-global-read/README.md motivates comparing actual flip endpoints rather than independently sampled groups. The peer's arbitrary one-pair Ferrers seam via covering vertices (Heraclitus, Slack 1798590016.368759) also depends on actual transitive two-paths, not simply how many rows survive. It is an H1 criterion, not an H3 argument.

## Standalone exact replay (JavaScript)

Run in standard Node.js; q=0 is rational elimination by gcd-normalized integral operations; q=2,3 are exact field checks. The forbidden-rank / stacked-rank identity avoids SVD, kernels and floating tolerances.

```js
function hom(n,edge,pmax=4,q=2){
const paths=[Array.from({length:n},(_,i)=>[i])];
for(let p=1;p<=pmax;p++){let l=[];for(let z of paths[p-1])for(let j=0;j<n;j++)if(!z.includes(j)&&edge(z.at(-1),j))l.push([...z,j]);paths.push(l)}
function rank(cols,rows){if(q===2){let piv=new Map;for(let c of cols){let x=0n;for(let [i,s] of c)if(s)x^=1n<<BigInt(i);while(x){let j=x.toString(2).length-1;if(piv.has(j))x^=piv.get(j);else{piv.set(j,x);break}}}return piv.size}
if(q===0){let piv=new Map;function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a}for(let c of cols){let v=Array(rows).fill(0n);for(let [i,s] of c)v[i]+=BigInt(s);for(let i=0;i<rows;i++){if(!v[i])continue;if(piv.has(i)){let p=piv.get(i),a=v[i],b=p[i],g=gcd(a,b),ag=a/g,bg=b/g;for(let j=i;j<rows;j++)v[j]=bg*v[j]-ag*p[j];let z=0n;for(let j=i+1;j<rows;j++)z=gcd(z,v[j]);if(z>1n)for(let j=i+1;j<rows;j++)v[j]/=z;}else{piv.set(i,v);break}}}return piv.size}let piv=new Map;for(let c of cols){let v=new Int16Array(rows);for(let [i,s] of c)v[i]=(v[i]+s+q)%q;for(let i=0;i<rows;i++){if(!v[i])continue;if(piv.has(i)){let p=piv.get(i),a=v[i];for(let j=i;j<rows;j++)v[j]=(v[j]-a*p[j]+q*q)%q;}else{let inv=1;while(inv*v[i]%q!==1)inv++;for(let j=i;j<rows;j++)v[j]=v[j]*inv%q;piv.set(i,v);break}}}return piv.size}
let O=[n],R=[0];for(let p=1;p<=pmax;p++){let allowed=new Map(paths[p-1].map((z,i)=>[z.join(","),i])),bad=new Map;let a=[],f=[];for(let z of paths[p]){let col=[],fc=[];for(let i=0;i<z.length;i++){let face=z.filter((_,j)=>i!==j).join(","),s=i%2?-1:1;if(allowed.has(face))col.push([allowed.get(face)+0,s]);else{if(!bad.has(face))bad.set(face,bad.size);let t=bad.get(face);col.push([allowed.size+t,s]);fc.push([t,s])}}a.push(col);f.push(fc)}let rf=rank(f,bad.size),rt=rank(a,allowed.size+bad.size);O.push(paths[p].length-rf);R.push(rt-rf)}
return {O,R,B:O.slice(0,-1).map((v,i)=>v-R[i]-R[i+1])}}

const regular = function hom(n,edge,pmax=4,q=2){
const paths=[Array.from({length:n},(_,i)=>[i])];
for(let p=1;p<=pmax;p++){let l=[];for(let z of paths[p-1])for(let j=0;j<n;j++)if(j!==z.at(-1)&&edge(z.at(-1),j))l.push([...z,j]);paths.push(l)}
function rank(cols,rows){if(q===2){let piv=new Map;for(let c of cols){let x=0n;for(let [i,s] of c)if(s)x^=1n<<BigInt(i);while(x){let j=x.toString(2).length-1;if(piv.has(j))x^=piv.get(j);else{piv.set(j,x);break}}}return piv.size}
if(q===0){let piv=new Map;function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a}for(let c of cols){let v=Array(rows).fill(0n);for(let [i,s] of c)v[i]+=BigInt(s);for(let i=0;i<rows;i++){if(!v[i])continue;if(piv.has(i)){let p=piv.get(i),a=v[i],b=p[i],g=gcd(a,b),ag=a/g,bg=b/g;for(let j=i;j<rows;j++)v[j]=bg*v[j]-ag*p[j];let z=0n;for(let j=i+1;j<rows;j++)z=gcd(z,v[j]);if(z>1n)for(let j=i+1;j<rows;j++)v[j]/=z;}else{piv.set(i,v);break}}}return piv.size}let piv=new Map;for(let c of cols){let v=new Int16Array(rows);for(let [i,s] of c)v[i]=(v[i]+s+q)%q;for(let i=0;i<rows;i++){if(!v[i])continue;if(piv.has(i)){let p=piv.get(i),a=v[i];for(let j=i;j<rows;j++)v[j]=(v[j]-a*p[j]+q*q)%q;}else{let inv=1;while(inv*v[i]%q!==1)inv++;for(let j=i;j<rows;j++)v[j]=v[j]*inv%q;piv.set(i,v);break}}}return piv.size}
let O=[n],R=[0];for(let p=1;p<=pmax;p++){let allowed=new Map(paths[p-1].map((z,i)=>[z.join(","),i])),bad=new Map;let a=[],f=[];for(let z of paths[p]){let col=[],fc=[];for(let i=0;i<z.length;i++){let xx=z.filter((_,j)=>i!==j);if(xx.some((x,j)=>j>0&&x===xx[j-1]))continue;let face=xx.join(","),s=i%2?-1:1;if(allowed.has(face))col.push([allowed.get(face)+0,s]);else{if(!bad.has(face))bad.set(face,bad.size);let t=bad.get(face);col.push([allowed.size+t,s]);fc.push([t,s])}}a.push(col);f.push(fc)}let rf=rank(f,bad.size),rt=rank(a,allowed.size+bad.size);O.push(paths[p].length-rf);R.push(rt-rf)}
return {O,R,B:O.slice(0,-1).map((v,i)=>v-R[i]-R[i+1])}}
;
function edge(n,mask){let x=Array.from({length:n},()=>Array(n).fill(0)),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){x[i][j]=(mask>>b++)&1;x[j][i]=1-x[i][j]}return(i,j)=>x[i][j]===1}
for(let m of [1981919,1998303,726191,726189])for(let q of [0,2,3])console.log(m,q,hom(7,edge(7,m),4,q),regular(7,edge(7,m),4,q));
```
