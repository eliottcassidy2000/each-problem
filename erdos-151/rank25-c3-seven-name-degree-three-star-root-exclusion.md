# Rank25 C=3, seven names: folded-degree-three star root excluded

Continues [all degree-four root types](https://github.com/eliottcassidy2000/each-problem/commit/74f403dd7f8d7b67ee010147049585520e8b0acc), the [singular degree-six closure](https://github.com/eliottcassidy2000/each-problem/commit/5614e0de7424a7455445595efe27b0832a30c91e), and [strict seven-name physical exclusion](https://github.com/eliottcassidy2000/each-problem/commit/4bd18fb27045f5e6b321128945d613245897ea9d). Restricted 12-site carrier, exactly seven distinct unordered matching support cuts, A=7,8,9, C=3. This is not an unrestricted Erdős #151 theorem.

A max folded-degree-three root has three near swaps. This note handles the type where the three exchanges share one endpoint (equivalently after complementing root, all remove the same inside site). Root 63, exchanges 0:6,0:7,0:8. Its four names form a K4 in the folded-neighbor graph, so none can have a further near neighbor. The remaining three cuts are far from the root and respect max degree3.

## Exact ordered physical incidence extension

For each growing named support list, assign every physical site its membership bitmask, and record the count of each distinct bitmask. Equality of this key is literally a bijective site relabeling carrying every ordered cut to its mate. Choose one representative for each key at every extension, with actual six-cuts oriented by containing site0. Even if this quotient keeps redundant copies due to complement conventions, it cannot omit a carrier: a physical relabeling carries the next unordered cut, whose canonical orientation is among all enumerated cuts. We do not quotient by near/far role permutations here. With the root and its three near marks fixed, the exact ordered chart counts after adding one, two, three far names are **16, 1,063, 150,600**. Max degree≤3 is tested at every prefix (near edges never disappear).

## Price checks

Use integer harmonic K60=60K and Cramer prices P=1 on each of seven named cuts. Cache by the ordered complete Gram matrix; 61,596 different matrices. All are positive determinant. A fast strict certificate applies if Cramer weights w≥0 and 4Σw < 60 det, since every off-name K60 entry is ≤4. Otherwise evaluate all 462 cuts exactly. Integer Number arithmetic is permitted only after asserting the safe-integer bound 60Σ|w|<2^53 and 60det safe; no floating tolerance used to classify the ordinary prices. Results:
- 150,559 ordinary strict certificates, all excluded by the prior strict seven-name physical theorem, independent of matching multiplicity;
- 41 overpriced charts, no singular or weak ordinary chart.

For those 41, enlarge the harmonic dual face using the same greedy suggestion as the degree-four proof. Recheck the whole cut price with exact integer determinants. There are 39 faces of size10 and two of size14. Every face passes all 462 inequalities and includes the seven named cuts. Floating point is used solely to propose a support; if a suggestion failed, it would remain unresolved rather than count as an exclusion.

On a weak face, e≥0 and harmonic surplus identity force all repeated-failure cuts into the equality face. Select one matching per name, both literal orientations and each fifteen perfect matching choices, no shared physical edges, no repeated failure off the face. Aggregate recursion nodes for the 41 residual charts by depth0..7:
`
41,1230,9840,39360,68880,0,0,0
`
Every bank dies before the fifth distinct matching. Any full carrier would contain one matching on each named support, so this exclusion works even with extra repeated matching menus.

The max-degree-three star-root branch is therefore excluded. Remaining degree-three root patterns are a two-star plus disjoint edge, three-edge path, and three pairwise disjoint exchanges (up to swapping shores). Eight/nine distinct names and other C branches remain open.

## Standalone replay

```js
const buildStar=()=>{const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;
const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),near=(a,b)=>[1,5].includes(pc(a&b)),A=63;
function build(pairs){let S=[A,...pairs.map(([a,b])=>A^(1<<a)^(1<<b))].map(cut),far=cuts.filter(x=>!S.includes(x)&&!near(x,S[0])),rep=[S];let hist=[1];for(let i=4;i<7;i++){let mp=new Map;for(let s of rep){let deg=s.map(x=>s.reduce((z,y)=>z+near(x,y),0));let cells=Array.from({length:12},(_,v)=>s.reduce((z,x,j)=>z|((x>>v&1)<<j),0));for(let x of far){if(s.includes(x))continue;let hit=s.map(y=>near(x,y));if(hit.reduce((z,y)=>z+y,0)>3||hit.some((v,j)=>v&&deg[j]>=3))continue;let arr=new Uint8Array(1<<(i+1));for(let v=0;v<12;v++)arr[cells[v]|((x>>v&1)<<i)]++;let key=String.fromCharCode(...arr);if(!mp.has(key))mp.set(key,[...s,x]);}}rep=[...mp.values()];hist.push(rep.length);console.log({pairs,i,rep:rep.length});}return {pairs,hist,rep}}
return build([[0,6],[0,7],[0,8]])};
const price=(rep)=>{const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;
const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),CI=new Map(cuts.map((x,i)=>[x,i])),K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)],KM=cuts.map(a=>Int8Array.from(cuts,b=>K(a,b)));
function det(M){M=M.map(r=>r.map(BigInt));let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
let cache=new Map,strict=0,weak=0,sing=0,bad=[],weakCharts=[],faces={};for(let s of rep){let I=s.map(x=>CI.get(cut(x))),M=I.map(i=>I.map(j=>KM[i][j])),key=M.flat().join(","),v=cache.get(key);if(!v){let d=det(M);if(d<0)throw 'Gram';let w=d?M.map((_,i)=>det(M.map(r=>r.map((v,j)=>i===j?60:v)))):[];let dd=Number(60n*d),ww=w.map(Number);if(!Number.isSafeInteger(dd)||ww.reduce((a,b)=>a+Math.abs(b),0)*60>=2**53)throw 'unsafe';v={d:dd,w:ww};cache.set(key,v)}let {d,w}=v;if(!d){sing++;bad.push(s);continue}if(w.every(x=>x>=0)&&4*w.reduce((a,b)=>a+b,0)<d){strict++;continue}
let F=[],tooHigh=false;for(let j=0;j<462;j++){let p=0;for(let i=0;i<7;i++)p+=w[i]*KM[I[i]][j];if(p>d){tooHigh=true;break}if(p===d)F.push(j)}if(tooHigh){bad.push(s);continue}if(F.length===7)strict++;else{weak++;faces[F.length]=(faces[F.length]||0)+1;weakCharts.push({s,F})}}
return {strict,weak,sing,bad,weakCharts,faces,matrices:cache.size};};
const weak=(reps)=>{const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),CI=new Map(cuts.map((x,i)=>[x,i])),K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)],KM=cuts.map(a=>Int8Array.from(cuts,b=>K(a,b)));function solve(I){let n=I.length,A=I.map(i=>[...I.map(j=>KM[i][j]),60]);for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(A[i][k])>Math.abs(A[p][k]))p=i;if(Math.abs(A[p][k])<1e-8)return null;[A[p],A[k]]=[A[k],A[p]];let v=A[k][k];for(let j=k;j<=n;j++)A[k][j]/=v;for(let i=0;i<n;i++)if(i!==k){let v=A[i][k];for(let j=k;j<=n;j++)A[i][j]-=v*A[k][j]}}return A.map(r=>r[n])}
function det(M){M=M.map(r=>r.slice());let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}
let menus=new Map;for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s;if(pc(s)!==6)continue;if(!menus.has(s))menus.set(s,[]);menus.get(s).push({m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z})}
let counts=Array(8).fill(0),sizes={},bad=[],survivors=[],ok=0;
for(let s of reps){
 let I=s.map(x=>CI.get(cut(x))),guess=false;for(let loop=0;loop<130;loop++){
  let w=solve(I);if(!w)break;let P=cuts.map((x,j)=>I.reduce((q,k,l)=>q+w[l]*KM[k][j],0));let mx=Math.max(...P),j=P.indexOf(mx);
  if(mx<60+1e-7){guess=true;break;}if(I.includes(j))break;I.push(j)
 }
 if(!guess){bad.push(s);continue;}
 // Every claimed face is verified exactly; floating search cannot certify it.
 let M=I.map(a=>I.map(b=>BigInt(KM[a][b]))),d=det(M),w=I.map((_,i)=>det(M.map(r=>r.map((x,j)=>j===i?60n:x))));
 if(d<=0n)throw Error("rank");
 let F=[];for(let k=0;k<462;k++){let p=I.reduce((q,j,i)=>q+w[i]*BigInt(KM[j][k]),0n);if(p>60n*d)throw Error("weak price");if(p===60n*d)F.push(k);}
 if(!s.every(x=>F.includes(CI.get(cut(x)))))throw Error("support");
 sizes[F.length]=(sizes[F.length]||0)+1;
 let mask=F.reduce((z,j)=>z|(1n<<BigInt(j)),0n),opts=s.map(x=>[...menus.get(x),...menus.get(4095^x)]),count=Array(8).fill(0);
 function rec(k,used,cv){count[k]++;if(k===7)return;for(let x of opts[k])if(!(used&x.m)&&!(x.z&cv&~mask))rec(k+1,used|x.m,cv|x.z)}
 rec(0,0n,0n);if(count[7])survivors.push({s,count});counts=counts.map((v,k)=>v+count[k]);ok++;
}
return {counts,sizes,bad,survivors,ok};};
const x=buildStar(),p=price(x.rep);console.log({strict:p.strict,weak:p.weak,sing:p.sing,bad:p.bad.length,matrices:p.matrices});
if(x.hist.join()!=="1,16,1063,150600"||p.strict!==150559||p.bad.length!==41||p.sing||p.weak)throw "price census";
let w=weak(p.bad);console.log(w);
if(w.bad.length||w.survivors.length||w.counts.join()!=="41,1230,9840,39360,68880,0,0,0")throw "weak chart census";
```
