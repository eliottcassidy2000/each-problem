# Transfer 2581 — All four-contact ears over the five maximal 21-site unit-distance cores are impossible

Archive S129, 2026-06-23 codex: [actual source script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/unit_distance_n21_graph6_endpoint_audit_codex_s129.py), [actual output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/unit_distance_n21_graph6_endpoint_audit_codex_s129.out), [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48225). The five graph6 strings are copied literally from S614's source. Alexeev–Mixon–Parshall ([arXiv:2412.11914v1](https://arxiv.org/html/2412.11914v1), Theorem 1 and Table 1) establishes u(21)=57, a census of five maximal graphs, and u(22)≤61. The later project report of u(22)=60 is not an independently replayed claim here.

## Two exact conclusions

1. The S129 code count_full_endpoint_pairs actually counts deletion-compatible **last edges**, not the two distant endpoints of a spanning path. Under the source's all-incident-edges result, output 57 is simply the edge count. In the corrected endpoint test, all five cores are **Hamilton-connected**, with 210/210 genuine unordered pairs realized in each. A fixed-start subset DP independently visited 43,648,128 reachable root-mask states. This is a strengthening of S129's graph-only conclusion, not geometry.
2. **No** 4-contact one-point extension of any of the five named cores can be faithfully embedded in the plane with every edge unit and every nonedge nonunit. We independently tested all 29,925 four-subsets. A nonnumerical affine/Gram filter leaves four sets, each of which forces every vertex onto one triangular lattice, where 61 edges are impossible. Consequently using the published census and u(22)≤61, any hypothetical 61-edge planar unit-distance configuration has minimum degree **exactly 5**, never 4. The degree-five branch is not settled by this proof.

In the last conclusion a 61-edge embedding is necessarily faithful: a missing forced unit edge would contradict the published upper bound. A vertex of degree at most three would delete to more than 57 edges. Degree four would delete to one of the five maximal cores, which we exclude. Since 122/22<6, minimum degree must then be 5.

## Exact affine and quadratic certificates

For distinct points in a planar unit-distance realization, two points a,b with two common unit-neighbors c,d require
    P_a+P_b=P_c+P_d.
The common neighbors are the two intersections of equal-radius unit circles; reflection symmetry makes their midpoint equal the midpoint of a,b. This is the nondegenerate rhombus identity. Collect all relations in a rational row space R, with rows e_a+e_b−e_c−e_d. Every coordinate vector of any geometric embedding annihilates R. Row reduction over Q expresses each P_i as an integral-coordinate vector B_i multiplied by a shared free collection of planar vectors, after clearing denominators. Thus each pair's difference is represented by v=B_i−B_j. Three contradictions in that quotient:
- v=0 for distinct vertices forces coincidence.
- two unit edges whose formal differences are proportional with unequal absolute scalar force unequal lengths.
- a nonedge with the same difference up to sign as an edge must be unit.

For the remaining graphs, let H be the real symmetric Gram matrix of the free planar vectors. Every unit edge gives one *linear* equation v^T H v=1 in its entries. The input vector for this linear readout is (v_i² for diagonal terms, 2v_i v_j for i<j). We do not need to enforce rank two. Exact rational elimination rejects inconsistent systems; it also rejects a nonedge if its quadratic value is identically 1 (forced missing edge), or is forced ≤0 (distinct points cannot have nonpositive squared distance). This is a sound necessary filter even though the linear relaxation need not be sufficient.

The elementary circle-incidence prefilter from [transfer 2576](https://github.com/eliottcassidy2000/each-problem/commit/c595877dc27225b0423912e78742c36786c684ae) leaves 655 of 29,925 four-sets: an existing common-neighbor pair count must be ≤1, no old point can have more than two selected neighbors, and the induced four-neighbor graph must be a union of paths, because unit chords on a unit circle subtend 60 degrees. The exact sequential rejection census is:
- core 1: {"inconsistent unit Gram":54,"coincident":27}
- core 2: {"coincident":78,"forced missing edge":8,"collinear unequal unit":15,"inconsistent unit Gram":23,"forced missing edge Gram":1}
- core 3: {"coincident":72,"inconsistent unit Gram":21,"forced missing edge":10,"collinear unequal unit":24,"pass":4}
- core 4: {"coincident":85,"collinear unequal unit":38,"forced missing edge":11,"forced missing edge Gram":1,"inconsistent unit Gram":16}
- core 5: {"coincident":99,"collinear unequal unit":39,"inconsistent unit Gram":21,"forced missing edge":5,"nonpositive forced squared distance":2,"forced missing edge Gram":1}

Four survivors, all in core 3 (zero-based vertex labels), with a seed edge whose repeated two-neighbor closure spans all 22 vertices:

- {0,2,4,15}, seed (0,3)
- {0,2,5,16}, seed (0,3)
- {0,4,11,15}, seed (4,15)
- {0,5,10,16}, seed (5,16)

For completeness, two distinct sites of a unit triangular lattice have only lattice common unit-neighbors. Squared lengths of lattice differences ≤4 are 1,3,4 (2 is excluded modulo 3). The unit circle intersections are the equilateral apices, the two summands of the length√3 difference, or the midpoint of a length-2 difference, respectively. Therefore the two-neighbor closure of any edge lies on one lattice in any embedding. The four spanning closures are checked literally in the replay. An elementary bound already suffices: if the counts of occupied lattice lines in the three unit directions are L1,L2,L3, each pair product is ≥22 because two nonparallel lines meet at most once. Thus L1+L2+L3≥3√22>14, while there are at most 22−Li unit contacts in direction i. Total ≤66−15=51, strictly smaller than 61; no numerical coordinate fit is needed.

## Full exact JS replay

All rational elimination is fraction-free BigInt, with gcd normalization. The edge relation elimination preserves row span; the Gram query uses only division by positive gcds and positive pivots so the sign of a forced squared distance is valid. The full endpoint recurrence fixes one start and stores possible last labels in a subset mask. The lattice closure repeatedly adds only vertices with two marked neighbors.

```js
const codes=["Tsc@IGC@GD?R?S?Wd@A_CK@HG@VM??PRKOUZ","TCKx?D?OI?OMCBSA_L?ApA_gEA\\EG?PBSCPV","TCTWACAG@@CDKC?e?QgQA@OMOq]F??OUcCEj","TCS`?H??XIZ?K_Co`CG@JO[?EOSCpGOTSCE\\","T??_`OhSCSYA@I?c?OyWBEa@c?SIU?Aa[?el"];
function graph(s){let n=s.charCodeAt(0)-63, bits=[];for(let i=1;i<s.length;i++)for(let j=5;j>=0;j--)bits.push((s.charCodeAt(i)-63)>>j&1);let A=Array.from({length:n+1},()=>Array(n+1).fill(0)),z=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)A[i][j]=A[j][i]=bits[z++];return A;}
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
function norm(v){let g=0n;for(let x of v)g=gcd(g,x);if(g>1n)v=v.map(x=>x/g);let j=v.findIndex(x=>x!==0n);if(j>=0&&v[j]<0n)v=v.map(x=>-x);return v}
function basis(A,n){let rows=A.map(norm),piv=[],r=0;
 for(let i=0;i<n;i++){
 let k=rows.findIndex((v,j)=>j>=r&&v[i]!==0n);if(k<0)continue;[rows[r],rows[k]]=[rows[k],rows[r]];let v=rows[r];
 for(let j=0;j<rows.length;j++)if(j!==r&&rows[j][i]!==0n){let a=rows[j][i],b=v[i];rows[j]=norm(rows[j].map((x,k)=>x*b-a*v[k]))}
 piv.push(i);r++;if(r===rows.length)break
 }return [rows.slice(0,r),piv]}
function relations(A){let rel=[],n=A.length;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let C=[];for(let v=0;v<n;v++)if(A[a][v]&&A[b][v])C.push(v);if(C.length>=2)for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){let v=Array(n).fill(0n);v[a]=v[b]=1n;v[C[i]]=v[C[j]]=-1n;rel.push(v)}}
 return rel;
}
function project(A){let n=A.length,[R,piv]=basis(relations(A),n),free=Array.from({length:n},(_,i)=>i).filter(i=>!piv.includes(i)),D=piv.reduce((s,p,i)=>s*R[i][p],1n);let B=Array.from({length:n},(_,i)=>{let j=piv.indexOf(i);return j<0?free.map(p=>p===i?D:0n):free.map(p=>-D/R[j][i]*R[j][p]);});return {B,piv,D,free};}
function test(A){let {B,piv,D,free}=project(A),n=A.length,edges=[],pairs=[],dirs=new Map,seen=new Map;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=B[i].map((x,k)=>x-B[j][k]);let w=norm(v),key=w.join(",");if(w.every(x=>x===0n))return {type:"coincident",piv:piv.length};let sign=v.find(x=>x!==0n)<0n?-1n:1n;v=v.map(x=>x*sign);let exact=v.join(",");pairs.push({v,exact,key,edge:A[i][j]});if(A[i][j]){if(dirs.has(key)&&dirs.get(key)!==exact)return {type:"collinear unequal unit",piv:piv.length};dirs.set(key,exact);seen.set(exact,true);edges.push(v)}}
 for(let x of pairs)if(!x.edge&&seen.has(x.exact))return {type:"forced missing edge",piv:piv.length};
 return {type:"pass",piv:piv.length,free:free.length};
}
function gram(A){let {B,free}=project(A),n=A.length,m=free.length;let M=(m*(m+1))/2;
 function qrow(v){let a=[];for(let i=0;i<m;i++)for(let j=i;j<m;j++)a.push(v[i]*v[j]*(i===j?1n:2n));return a}
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i][j])E.push([...qrow(B[i].map((x,k)=>x-B[j][k])),-1n]);
 let [R,piv]=basis(E,M+1);
 if(piv.includes(M))return {type:"inconsistent unit Gram"};
 function reduce(v){for(let i=0;i<piv.length;i++){let j=piv[i],a=v[j];if(a){let b=R[i][j];if(b<0n)throw "negative";v=v.map((x,k)=>x*b-a*R[i][k]);let g=0n;for(let x of v)g=gcd(g,x);if(g>1n)v=v.map(x=>x/g)}}return v}
 let qfixed=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!A[i][j]){
 let q=qrow(B[i].map((x,k)=>x-B[j][k]));let z=reduce([...q,0n]);
 if(z.slice(0,M).every(x=>x===0n)){qfixed++;if(z[M]<=0n)return {type:"nonpositive forced squared distance"}}
 let w=reduce([...q,-1n]);if(w.every(x=>x===0n))return {type:"forced missing edge Gram"};
 }
 return {type:"pass",rank:piv.length,free:m,qfixed,M}
}
let tab=[],surv=[],endpoint=[];
for(let ci=0;ci<codes.length;ci++){
 let A=graph(codes[ci]),P=[],T={};
 if(A.length!==22 || A.slice(0,21).flat().reduce((s,v)=>s+v,0)!==114)throw Error("core");
 let c=Array.from({length:21},(_,i)=>Array.from({length:21},(_,j)=>A[i].reduce((s,x,k)=>s+x*A[j][k],0)));
 for(let a=0;a<21;a++)for(let b=a+1;b<21;b++)for(let d=b+1;d<21;d++)for(let e=d+1;e<21;e++){
  let S=[a,b,d,e];if(S.some((u,i)=>S.slice(i+1).some(v=>c[u][v]>=2)))continue;
  if(Array.from({length:21},(_,i)=>i).some(u=>S.reduce((s,v)=>s+A[u][v],0)>2))continue;
  let deg=S.map(u=>S.reduce((s,v)=>s+A[u][v],0));if(deg.some(x=>x>2)||deg.filter(x=>x===2).length>=3)continue;
  for(let v=0;v<21;v++)A[21][v]=A[v][21]=+S.includes(v);
  let t=test(A).type;
  if(t==="pass"){t=gram(A).type;if(t==="pass")P.push(S)}
  T[t]=(T[t]??0)+1
 }
 tab.push(T);surv.push(P);
 // Reset old graph for the rooted path dynamic program.
 A=graph(codes[ci]);const n=21,bits=A.slice(0,n).map(row=>row.slice(0,n).reduce((s,x,j)=>s|(x<<j),0));let count=0,all=0;
 for(let root=0;root<n-1;root++){
  let ids=Array.from({length:n},(_,i)=>i).filter(x=>x!==root),newbits=ids.map(i=>ids.reduce((s,j,k)=>s|((bits[i]>>j&1)<<k),0)),size=1<<(n-1),end=new Uint32Array(size);
  for(let i=0;i<n-1;i++)if(bits[root]>>ids[i]&1)end[1<<i]=1<<i;
  for(let mask=1;mask<size;mask++){let e=end[mask];if(e)all++;while(e){let b=e&-e;e^=b;let j=31-Math.clz32(b),avail=newbits[j]&~mask;while(avail){let a=avail&-avail;avail^=a;end[mask|a]|=a}}}
  for(let i=0;i<n-1;i++)if(ids[i]>root&&end[size-1]>>i&1)count++;
 }
 endpoint.push([count,all]);
}
if(JSON.stringify(tab)!==JSON.stringify([{"inconsistent unit Gram":54,"coincident":27},{"coincident":78,"forced missing edge":8,"collinear unequal unit":15,"inconsistent unit Gram":23,"forced missing edge Gram":1},{"coincident":72,"inconsistent unit Gram":21,"forced missing edge":10,"collinear unequal unit":24,"pass":4},{"coincident":85,"collinear unequal unit":38,"forced missing edge":11,"forced missing edge Gram":1,"inconsistent unit Gram":16},{"coincident":99,"collinear unequal unit":39,"inconsistent unit Gram":21,"forced missing edge":5,"nonpositive forced squared distance":2,"forced missing edge Gram":1}]))throw Error("census");
if(JSON.stringify(surv)!==JSON.stringify([[],[],[[0,2,4,15],[0,2,5,16],[0,4,11,15],[0,5,10,16]],[],[]]))throw Error("survivors");
if(JSON.stringify(endpoint)!==JSON.stringify([[210,9133828],[210,8705467],[210,8553293],[210,8677235],[210,8578305]]))throw Error("endpoints");
for(let [S,seed] of [[surv[2][0],[0,3]],[surv[2][1],[0,3]],[surv[2][2],[4,15]],[surv[2][3],[5,16]]]){
 let A=graph(codes[2]);for(let v=0;v<21;v++)A[21][v]=A[v][21]=+S.includes(v);
 if(!A[seed[0]][seed[1]])throw Error("seed");
 let C=[...seed],on=new Set(C);
 for(let i=0;i<C.length;i++)for(let v=0;v<22;v++)if(!on.has(v)&&C.filter(w=>A[v][w]).length>=2){C.push(v);on.add(v)}
 if(C.length!==22)throw Error("closure");
}
console.log({tab,surv,endpoint});
```

## Archive connections

- [Unit-circle ear P4 gate](https://github.com/eliottcassidy2000/each-problem/commit/683e02de4eda7b0948304abaf2d7c882431ce01d) and [triangular bootstrap](https://github.com/eliottcassidy2000/each-problem/commit/0ad87023ead9a2cf7a8a5923776686f53e31ad4f) supply complementary local geometry. Here the full four-contact bank is closed by a linear quotient, followed by just four spanning closures.
- [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) records why physical shared endpoints are more than aggregate path counts.
- [Band-edge margin lemma](https://github.com/eliottcassidy2000/math/commit/6a0445a255f955be5c30b3448a15631f900bdb57) suggests keeping the active boundary instead of a coarse graph pass.
- [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) parallels the Gram read: local affine relations should be imposed jointly before any scalar count.

The next actual task for a self-contained order-22 proof would require an exhaustive 56-edge core bank compatible with degree-five deletion, or another theorem excluding that branch.
