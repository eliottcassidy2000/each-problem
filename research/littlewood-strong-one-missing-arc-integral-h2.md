# One missing arc creates integral H2 even in strong near-tournaments

Transfer 408/5413, pinned index 144 [Opus March S43b](https://github.com/eliottcassidy2000/math/commit/ca78083c7b478f04d4b531f86461d0046b01fa48). The old n5 one-missing-arc count 4/512 is correct; extend it through n6 and give a strong non-twin witness, in both path conventions. The prior DT-only claim "deficit always 1" is already corrected by [transfer 404](https://github.com/eliottcassidy2000/each-problem/commit/85618d246b228167095af9d2d8f8d5c710852fca); universal relative H2 vanishing is false by [transfer 406](https://github.com/eliottcassidy2000/each-problem/commit/29911678e71415add22395fc3171468660750409).

Fix the unique missing undirected pair {0,1}. Orient all other unordered pairs by a bit mask (lexicographic i<j, bit 1 means i→j, skipping {0,1}). Exhaustive integer unit-pivot elimination of raw ∂2, forbidden rows F3, and projected ∂3 on ker F3 gives:
|n|boards|H2=0|H2=Z|strong positive|positive twins at missing pair|
|---|---:|---:|---:|---:|---:|
|4|32|32|0|0|0|
|5|512|508|4|0|4|
|6|16384|16000|384|144|48|

All nonzero pivots in these computations are ±1; the elimination has no residual nonunit blocks. In both completions of every positive card at n≤6, integer H2 vanishes in the distinct convention. The 384 six-site cards are precisely nine isomorphism types under permutations of {0,1} and the other four vertices; seven orbits have size48 and two size24. The representative masks are 77,1024,1026,1028,1060,1213,1215,1247,1279; strong types are 77,1060,1213; twins only 1024,1279. The n5 positives have the missing sites both sources or both sinks of a directed triangle, with either orientation of that triangle.

## A single missing pair in a strong, twin-free digraph

Mask77 has arcs

    02 04 05 14 21 30 31 32 42 43 51 52 53 54

and missing pair 01. A primitive 2-cycle and dual cocycle on allowed paths are

    z = 021 − 051 + 054 − 302 + 304 − 314 − 321 + 514
    φ = −[021] + [042] + [052].

Here [abc] extracts the coefficient of that actual ordered path. ∂z=0 even on forbidden rows, φ∂3|Ω3=0, φ(z)=−1. Integer ranks (rank raw ∂2, rank F3, rank projected ∂3, dim Z2) are (19,25,6,7) for distinct and (19,37,6,7) for regular paths with nonconsecutive repeats allowed. Every pivot in these checks is a unit. The projection image is a saturated rank-six sublattice of the allowed 2-chain lattice, hence H2=Z, not simply rank one.

Both allowed completions erase the class; their corresponding tuples are (19,27,9,9) and (22,36,10,10) in distinct paths, (19,39,9,9) and (22,54,10,10) in regular paths. Thus the difference is a literal missing edge, not a change of path convention.

## Infinite strong family in regular GLMY, exactly one missing pair

For any n≥6, replace vertex 2 of mask77 by a transitive tournament of size n−5; every old external incidence is uniform across this fiber. The only missing pair is still 01, and strong connectivity follows by lifting paths in the strong base; vertex 2's fiber can reach and be reached from exterior vertices. The regular path complexes of the inflated digraph and original are chain-homotopy equivalent. Choose the first vertex in the transitive fiber as representative. The collapse r to that representative and inclusion j are digraph maps allowing equality on collapsed edges; rj=id. The map jr has an arc or equality to the identity at each vertex. On regular paths the ordinary prism

    P(x0,...,xk)=Σ_i (−1)^i (jr(x0),...,jr(xi),xi,...,xk)

is allowed modulo adjacent repetitions, and ∂P+P∂=id−jr. For Ω-chains its boundary is allowed by this identity, hence P maps Ω to Ω. This proves the homotopy equivalence. Exactly the same collapse applies after either orientation of 01, so the regular H2 is Z before completion and zero after, at every order n≥6. No claim about distinct-path homotopy invariance of the inflation: nonconsecutive repeats after collapsing can invalidate that prism in the distinct convention. No absolute tournament H2 counterexample.

## Replay

The following integer elimination checks saturation directly. In the raw arrays all faces, including forbidden, are retained. Eliminate the forbidden matrix with column operations tracked in a unimodular transition; its zero columns give an integral Ω3 basis. The full ∂2 kernel likewise gives Z2. Image ∂3 is saturated whenever its column reduction terminates with unit pivots and all remaining columns zero. The rank difference then gives a free integral H2. 
```js
function rank(cols,p=2){let B=new Map();for(let c of cols){while(c.size){let k=Math.min(...c.keys()),x=c.get(k);if(!B.has(k)){let inv=1;while(x*inv%p!==1)inv++;for(let [i,v] of c)c.set(i,v*inv%p);B.set(k,c);break;}for(let [i,v] of B.get(k)){let z=((c.get(i)||0)-x*v)%p;if(z<0)z+=p;if(z)c.set(i,z);else c.delete(i);}}}return B.size;}
function h2(A,p){let n=A.length,ps=[[...Array(n).keys()].map(i=>[i])];for(let d=1;d<=3;d++)ps.push(ps[d-1].flatMap(t=>[...Array(n).keys()].filter(i=>!t.includes(i)&&A[t.at(-1)][i]).map(i=>[...t,i])));let R=[];for(let d=2;d<=3;d++){let ok=new Set(ps[d-1].map(t=>t.join(','))),ids=new Map(),F=[],L=[];for(let t of ps[d]){let f=new Map(),r=new Map();for(let i=0;i<t.length;i++){let u=t.filter((_,j)=>j!==i),key=u.join(',');if(!ids.has(key))ids.set(key,ids.size);let k=ids.get(key),sgn=i%2?p-1:1;r.set(k,sgn);if(!ok.has(key))f.set(k,sgn);}F.push(f);L.push(r);}let a=rank(F,p),b=rank(L,p);R.push([a,b-a]);}return ps[2].length-R[0][0]-R[0][1]-R[1][1];}
function missing(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(i===0&&j===1)continue;A[(mask>>k)&1?i:j][(mask>>k)&1?j:i]=1;k++;}return A;}
function strong(A){let n=A.length;for(let v=0;v<n;v++){let s=new Set([v]),q=[v];for(let i of q)for(let j=0;j<n;j++)if(A[i][j]&&!s.has(j)){s.add(j);q.push(j);}if(s.size<n)return false;}return true;}
function twins(A){return A[0].every((x,i)=>x===A[1][i])&&A.every(row=>row[0]===row[1]);}
function pths(A){let n=A.length,ps=[[...Array(n).keys()].map(i=>[i])];for(let d=1;d<=3;d++)ps.push(ps[d-1].flatMap(t=>[...Array(n).keys()].filter(i=>!t.includes(i)&&A[t.at(-1)][i]).map(i=>[...t,i])));return ps;}
function matrices(ps,d){let ok=ps[d-1].map(t=>t.join(',')),ids=new Map(ok.map((s,i)=>[s,i]));let faces=ps[d].map(t=>t.map((_,i)=>{let key=t.filter((_,j)=>i!==j).join(',');if(!ids.has(key))ids.set(key,ids.size);return [ids.get(key),i%2?-1:1];}));let full=faces.map(a=>{let r=Array(ids.size).fill(0);for(let [i,v] of a)r[i]+=v;return r;});return {full,F:full.map(c=>c.slice(ok.length)),P:full.map(c=>c.slice(0,ok.length))};}
function unit(cols){let a=cols.map(c=>c.slice()),k=a.length,w=a[0]?.length||0,trans=a.map((_,i)=>Array.from({length:k},(_,j)=>+(i===j))),pv=[],r=0;while(r<k){let at=-1,j=-1;for(let i=0;i<w&&at===-1;i++)if(!pv.includes(i))for(let l=r;l<k;l++)if(Math.abs(a[l][i])===1){at=i;j=l;break;}if(at<0)break;[a[r],a[j]]=[a[j],a[r]];[trans[r],trans[j]]=[trans[j],trans[r]];let sign=a[r][at];if(sign<0){a[r]=a[r].map(x=>-x);trans[r]=trans[r].map(x=>-x);}for(let t=0;t<k;t++)if(t!==r&&a[t][at]){let q=a[t][at];a[t]=a[t].map((x,i)=>x-q*a[r][i]);trans[t]=trans[t].map((x,i)=>x-q*trans[r][i]);}pv.push(at);r++;}if(a.slice(r).some(c=>c.some(Boolean)))throw Error("nonunit");return {r,pv,basis:a.slice(0,r),ker:trans.slice(r)};}
function mul(cols,x){return cols[0].map((_,i)=>cols.reduce((s,c,j)=>s+c[i]*x[j],0));}
function cert(A){let ps=pths(A),m2=matrices(ps,2),m3=matrices(ps,3),u2=unit(m2.full),u3=unit(m3.F),B=u3.ker.map(x=>mul(m3.P,x)),uB=unit(B);
let red=z=>z.map((x,i)=>x-uB.basis.reduce((s,b,k)=>s+z[uB.pv[k]]*b[i],0));let rr=u2.ker.map(red),zidx=rr.findIndex(c=>c.some(Boolean));let z=u2.ker[zidx],rz=rr[zidx],j=rz.findIndex(x=>Math.abs(x)===1);let dual=ps[2].map((_,i)=>+(i===j)-uB.basis.reduce((s,b,k)=>s+(uB.pv[k]===i?b[j]:0),0));let sum=(z)=>z.map((x,i)=>x?[ps[2][i].join(''),x]:null).filter(Boolean);return {n:A.length,arcs:A.flatMap((row,i)=>row.map((v,j)=>v?''+i+j:null).filter(Boolean)),r2:u2.r,rF3:u3.r,rB:uB.r,ker:u2.ker.length,h2:u2.ker.length-uB.r,z:sum(z),dual:sum(dual),pair:z.reduce((s,x,i)=>s+x*dual[i],0)};}
console.log(cert(missing(6,77)));
for(let n=4;n<=6;n++){let hist={},pos=0,st=0,tw=0;
 for(let mask=0;mask<2**(n*(n-1)/2-1);mask++){
  let A=missing(n,mask),ps=pths(A),m2=matrices(ps,2),m3=matrices(ps,3);
  let u2=unit(m2.full),u3=unit(m3.F),B=u3.ker.map(x=>mul(m3.P,x)),uB=unit(B);
  let b=u2.ker.length-uB.r;hist[b]=(hist[b]||0)+1;
  if(b){pos++;st+=+strong(A);tw+=+twins(A);}
 }console.log(n,hist,pos,st,tw);
}
```
For the regular convention replace the path extension filter by A[last][i], and in matrices omit faces having adjacent equal sites (their regular class is zero). The displayed certificate works verbatim.

## Cross-lenses

- [S51f failed hidden-lift quotient](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a): a hidden cycle inside a boundary span cannot be detected by its aggregate rank; the literal dual here records which face is missing.
- [S51g mandatory transitive-triple coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e): the signed unit residual detects the class before extra supports are admitted, rather than counting admissible triples.
- [Sparse carousel repair by lexicographic slots](https://github.com/eliottcassidy2000/math/commit/3f76ac17a902764040df64505a61fe71f285c75c): here the slot replacement preserves a topological invariant by an explicit regular prism, not merely its asymptotic edit-distance scale.
- [Peer marked Smith-port law](https://github.com/eliottcassidy2000/each-problem/commit/62a2027f5094aa59c7fe83893a189707808b1db4): primary Smith data need marked port information; our chain saturation certificate is a different integral matrix and keeps both actual endpoints, not a scalar spectrum.

Next: characterize strong one-missing-pair examples with positive H2 and test whether any have rank≥2. The three strong six-site founders are an exact starting bank; regular inflation by transitive fibers alone cannot increase rank.
