# Forbidden path Smith factors as relative missing-label homology, with first tournament torsion cutoff

Extends [Euler's penultimate and triple-row sign twist](https://github.com/eliottcassidy2000/each-problem/commit/3031653e1063ba8698dd238435a8860ef681cc72) and the [sparse CRT rank warning](https://github.com/eliottcassidy2000/each-problem/commit/99d046f06c398f18271a4209946b763781c2dbce). This gives an exact topological carrier for arbitrary omitted-set size and a finite exclusion of field-dependent forbidden rank through all seven-vertex tournaments. It does not assert that homology boundary ranks themselves are field-independent.

## 1. A relative missing-label complex

Use distinct paths on n labels and consider degree k=n-r-1 (r≥2 omitted labels). Each allowed word W omits r labels. Each forbidden face F is missing r+1 labels and has exactly one illegal consecutive adjacency, because it was formed by an internal deletion of an allowed word. Its candidate source columns insert a single one of the omitted labels at the unique gap, retaining all other positions. Some candidates are not allowed.

Choose a fixed total order on labels. Append each allowed word's omitted labels in increasing order to complete a full permutation, and multiply its column by the sign of that permutation. In a forbidden row, order its r+1 missing labels t_0<...<t_r. The completed permutations for two candidates differ by moving the chosen inserted label past the intervening entries of the omitted-list block: relative signs alternate exactly as (-1)^i, up to a row-global sign. The original deletion signs are also row-global since the gap is fixed. Thus the twisted row is the oriented boundary of an r-simplex on the missing labels with possibly absent facets.

Construct a relative CW complex (X,Y) as follows. Begin with the (r−2)-skeleton of the simplex on all n labels. For each allowed word put a distinct oriented (r−1)-simplex cell on its omitted label set, with its boundary identified by labels with that common lower skeleton (parallel copies are retained). For each forbidden row and every absent candidate insert a dummy facet cell on the corresponding omitted labels. For that row attach an r-simplex along the selected present and dummy (r−1)-faces. Their boundaries agree on the common lower skeleton, so this is a well-defined cell attachment: use the canonical simplex labeling on every face before identifying it with its named copy. Let Y contain the lower skeleton and all dummy facets, but no r-cells or allowed facets.

Relative C_r has the forbidden rows as basis, relative C_(r−1) has the allowed words as basis, and C_(r−2)=0. The relative boundary is exactly the sign-twisted transpose of the forbidden matrix. Therefore

    torsion H_(r−1)(X,Y;Z) = torsion coker(M_forbidden^T),

with the same nonzero Smith factors as M_forbidden. An odd-characteristic rank jump is precisely odd torsion in this *named relative missing-label complex*. At r=2 it is a relative triangle complex with parallel edges; the two-entry signed graph is just the two-surviving-edge boundary after dummy facets are made relative. This explains why generic three-sparse arithmetic circuits are not automatically realizable: every triple must be literally supported on the three edges of one missing-label triangle and be witnessed by a common forbidden path.

There is also a separate slot description: use the chessboard complex of injective maps from the k+1 path positions to n labels; retain only facets that are allowed paths. A forbidden codimension-one face uniquely determines its deleted interior slot, so the actual forbidden matrix is a top boundary relative to non-forbidden faces and the lower skeleton. The missing-label carrier is dual to this slot interpretation, not an assertion that every chessboard subcomplex is an oriented path matrix.

## 2. Universal low-column-arity cutoff

For k≤2 every allowed column has at most one forbidden deletion, and entries are unit signs, so every nonzero Smith factor is1. For k=3 a column has at most two forbidden deletions, at positions1 and2, with opposite signs. If both are forbidden their faces are distinct (distinct vertex sets). The forbidden matrix is therefore a directed incidence matrix on the forbidden row labels, with an extra grounded row for single-entry columns (or delete that row from ordinary incidence). Spanning tree elimination gives every nonzero Smith factor1. This proof applies to all finite oriented graphs. Together with the top-degree and penultimate forbidden-matrix theorem, potential characteristic jumps require k≥4 and n≥k+3. In particular none occur among any distinct-path forbidden matrices on at most six vertices.

## 3. All seven-vertex tournaments excluded as well

The only new candidate grade at n=7 is k=4 (r=2). Enumerate 456 tournament isomorphism types by marking all 7! label actions on the 21 orientation bits. At every root in each representative, enumerate root-fixed allowed paths of length5 vertices and all forbidden faces. Reduce the actual signed row constraints (row-global signs removed) by unit pivots, keeping all row/column incidences. Exactly 3192 root banks pass, with 70,768 raw allowed columns in total and 57,194 unit pivots. Every residual row is zero. Every nonzero intermediate entry has magnitude1. This proves field-independent forbidden rank and base-change-compatible Omega dimensions for all seven-vertex tournaments at every degree. It does not certify boundary ranks or Betti numbers.

Exact replay:
```js
function torso(n,A,root=0){let rows=new Map(),P=[],m=(1<<n)-1;
function walk(w,mask){if(w.length===n-2){let c=P.length;P.push(w);for(let j=1;j<w.length-1;j++)if(!(A[w[j-1]]>>w[j+1]&1)){let key=0;for(let i=0;i<w.length;i++)if(i!==j)key=key*n+w[i];if(!rows.has(key))rows.set(key,new Map());rows.get(key).set(c,1)}return;}let avail=A[w.at(-1)]&~mask;while(avail){let b=avail&-avail;avail^=b;walk([...w,31-Math.clz32(b)],mask|b)}}
walk([root],1<<root);let B=[...rows.values()],N=P.length,C=Array.from({length:N},()=>new Set()),Q=Array.from({length:N+1},()=>[]),head=Q.map(()=>0),rank=0,max=1;function en(i){let r=B[i];if(r.size&&[...r.values()].some(z=>Math.abs(z)===1))Q[r.size].push(i)}for(let i=0;i<B.length;i++){for(let j of B[i].keys())C[j].add(i);en(i)}
while(true){let pick=-1,pj=-1;for(let s=1;s<=N&&pick<0;s++)while(head[s]<Q[s].length){let i=Q[s][head[s]++],r=B[i];if(r.size!==s)continue;let best=Infinity;for(let[j,z]of r)if(Math.abs(z)===1&&C[j].size<best){pj=j;best=C[j].size}if(best<Infinity){pick=i;break}}if(pick<0)break;let row=B[pick],pv=row.get(pj);rank++;for(let k of [...C[pj]])if(k!==pick){let r=B[k],v=r.get(pj)*pv;for(let[j,z]of row){let x=(r.get(j)||0)-v*z;if(!Number.isSafeInteger(x))throw Error("overflow");max=Math.max(max,Math.abs(x));if(x){r.set(j,x);C[j].add(k)}else{r.delete(j);C[j].delete(k)}}en(k)}for(let j of row.keys())C[j].delete(pick);row.clear()}
let rem=B.filter(r=>r.size),h={};for(let r of rem)for(let z of r.values())h[z]=(h[z]||0)+1;return{N,rows:rows.size,rank,max,rem:rem.map(r=>[...r]),h}}
function reps7(){const n=7,N=21,ix=Array.from({length:n},()=>Array(n));let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=edges.length;edges.push([i,j])}const perms=[];
function gen(a,mask){if(a.length===n){let base=0,map=[];for(let[i,j]of edges){let b=1<<ix[a[i]][a[j]];map.push(b);if(a[i]>a[j])base|=b}perms.push({base,map});return}for(let i=0;i<n;i++)if(!(mask>>i&1))gen([...a,i],mask|1<<i)}
gen([],0);let seen=new Uint8Array(1<<N),rep=[];
for(let mask=0;mask<seen.length;mask++){if(seen[mask])continue;rep.push(mask);
 for(let{base,map}of perms){let v=base,mm=mask;while(mm){let b=mm&-mm;mm^=b;v^=map[31-Math.clz32(b)]}seen[v]=1}}
return rep}
let rep=reps7(),total=0,unit=0,max=0,piv=0,raw=0;
for(let mask of rep){let A=Array(7).fill(0),j=0;for(let i=0;i<7;i++)for(let k=i+1;k<7;k++,j++)if((mask>>j)&1)A[k]|=1<<i;else A[i]|=1<<k;
 for(let root=0;root<7;root++){let x=torso(7,A,root);total++;if(!x.rem.length)unit++;max=Math.max(max,x.max);piv+=x.rank;raw+=x.N}}
if(rep.length!==456||total!==3192||unit!==3192||max!==1||piv!==57194||raw!==70768)throw Error("census");
console.log({classes:rep.length,total,unit,max,piv,raw});
```
Additional randomized searches in orders6–11, including noncomplete oriented graphs, found no residual after unit pivots; this is only exploratory evidence, not part of the universal claim. An actual odd-prime torsion carrier still needs a witnessed relative missing-label complex that survives elimination (and, for tournaments, order at least eight). 
