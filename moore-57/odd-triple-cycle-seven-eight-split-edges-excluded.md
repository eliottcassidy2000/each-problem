# Odd seven-head triple cycles: seven and eight split pairs are impossible

Conditional on the seven-head, size-14, triple-weight odd cycle chart of the [coherent seam theorem](https://github.com/eliottcassidy2000/each-problem/commit/22219ce0b50e09534a6b83cd04002367f9e2c3b0) and the [six-edge exclusion](https://github.com/eliottcassidy2000/each-problem/commit/7ea2db5021171c8535f7ab26f1abef33a82b8f1a). In this restricted chart every seam must now split at least **nine unordered branch pairs**, i.e. eighteen directed entries. This does not settle Moore-57 or even-cycle components.

Write B for the undirected even-degree split graph on seven branches. In an odd cycle the branch table is constant, and U is skew, zero on B/diagonal, ±1 off B, with zero row sums. Write δ_i for the balanced ±1 row on split neighbors of branch i. The local identity is UᵀU+mean(DᵀD)=7I−J, with D containing the δ_i rows and the mean over cells.

## Rigidity of the small signed sidecars

For |B|≤8 no row has degree six: its six distinct neighbors would each have odd degree until at least three more edges were added. A degree-two row contributes a fixed outer product. If there is only one degree-four row, every product between two of its supported coordinates has an integral mean by the Gram identity and the fixed contributions of the other rows. An odd number of ±1 signs cannot have integral mean other than ±1, so all such products are constant. The row is fixed up to its overall sign, which merely swaps the two physical labels.

If there are two adjacent degree-four rows i,j, anchor row i at column j. Its products with that column and each other supported column are rigid by exactly the same argument: row j has zero at column j, all other rows have fixed products, and |B|≤8 permits at most two degree-four rows (three would consume at least 9 edges even if pairwise adjacent). Anchor row j at column i as well. If two degree-four rows are nonadjacent, |B|≤8 forces all eight edges incident to one of them, and all four neighbors common because their degrees must be even. This is K_(2,4) plus an isolated branch. Each of the four degree-two rows contributes −1 to the split Gram entry between the hubs. Their coherent rows share only the isolated branch as a nonzero column, so the corresponding entry of UᵀU is ±1, not the +3 required by the Gram law. Thus the only moving-sidecar case at eight edges is excluded before any gauge search.

## The seven-edge obstruction

The exact even-degree graph census (code below) has four orbit representatives. At seven edges only the three-page book has any branch Gram certificate. It fails by one forced physical pair, without scanning seams:

Let the book's two spines be α,β, its three leaves u,v,w; the last two vertices are outside. The coherent rows of α,β are supported only on the two outside branches and have opposite signs there. The Gram entry for α,β requires their inner product +2 since each of the three leaves contributes −1 in the sidecar. Thus the two coherent rows are identical. Gauge α0 to send forward to β and one leaf a, and β0 to send forward to α and one leaf b. For a leaf λ, the Gram equations for (α,λ) and (β,λ) have equal coherent term. The respective variable split terms are +1 iff λ=b and +1 iff λ=a, while all other split terms are zero. Hence a=b. Call the other two leaves v,w. Gauge v0,w0 to send forward toward α and backward toward β. On the forward seam they share the same α site (the one whose backward split set includes both leaves); on the backward seam they share the same β site (the one whose forward split set includes both leaves). This is a forbidden double common neighbor for the pair v0,w0. Equivalently the backward and forward Gram registers overlap on a named physical pair irrespective of coherent matching bits.

The other three shapes have zero branch Gram tables. For triangle plus disjoint square this also follows analytically: the eigenvalue-three sidecar space is the zero-sum space on the triangle, and the coherent matrix U commutes with the sidecar Gram. It would have to kill this supported eigenspace, since its triangle block is zero, but UᵀU acts there as 4I. For a seven-cycle the sidecar is the distance-two cycle Laplacian. Its three nonconstant real Fourier planes have distinct eigenvalues; a commuting real skew matrix preserves each and acts on each by a scalar rotation. It is therefore circulant, and its row must be [0,0,s,t,−t,−s,0] for s,t∈{±1}, indexing along the cycle. The row Gram at distance two is ±2, whereas the required value is zero.

## Exact branch census

Upper-triangle lexicographic bit numbering uses pairs (0,1),(0,2),…,(5,6). Reps are smallest masks. “Balanced U” means row sums zero before imposing any Gram equation. Odd-length sidecar choices modulo row sign are exhausted as proved above; the K_(2,4) row in the table is supplementary and not needed for the argument.

| Split edges | Shape | Mask | Labelled split graphs | Sign banks | Balanced U | Passing (U,D) |
|---:|---|---:|---:|---:|---:|---:|
| 7 | three-page book | 463 | 210 | 9 | 76 | 12 |
| 7 | triangle-square, common vertex | 327759 | 1260 | 3 | 68 | 0 |
| 7 | triangle plus square | 1671235 | 105 | 1 | 60 | 0 |
| 7 | seven-cycle | 1642627 | 360 | 1 | 60 | 0 |
| 8 | adjacent degree-four pair | 262863 | 1260 | 9 | 44 | 0 |
| 8 | triangle-pentagon, common vertex | 1638479 | 1260 | 3 | 38 | 0 |
| 8 | K_(2,4) | 336399 | 105 | 9 | 48 | 0 |
| 8 | two squares, common vertex | 664079 | 630 | 3 | 40 | 0 |

Reproduction functions: choose all b edges; reject odd degrees; quotient the remaining labelled graphs by adjacent branch transpositions, which generate S7. For each reduced graph enumerate the coherent signs, then compare the integer Gram entries.

```js
const shapes = (b)=>{
const n=7,E=[],id=Array.from({length:7},()=>[]);for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){id[i][j]=id[j][i]=E.length;E.push([i,j]);}
const SW=Array.from({length:6},(_,a)=>Array.from({length:7},(_,i)=>i).filter(i=>i!==a&&i!==a+1).map(i=>[id[a][i],id[a+1][i]]));
const seen=new Set(),sh=[];
function add(m){if(seen.has(m))return;let d=Array(7).fill(0);for(let i=0;i<21;i++)if(m>>i&1){let [a,b]=E[i];d[a]++;d[b]++;}if(d.some(x=>x%2))return;const Q=[m];seen.add(m);for(let u of Q)for(let sw of SW){let v=u;for(let [a,b] of sw)if(((v>>a)^(v>>b))&1)v^=(1<<a)|(1<<b);if(!seen.has(v)){seen.add(v);Q.push(v);}}sh.push({m,d,edges:E.filter((_,i)=>m>>i&1),orbit:Q.length});}
function go(i,r,m){if(!r){add(m);return}for(let j=i;j<=21-r;j++)go(j+1,r-1,m|(1<<j));}go(0,b,0);return {total:seen.size,sh};
};
const gram = (edges)=>{
  const n=7, B=Array.from({length:n},(_,i)=>edges.flatMap(([u,v])=>u===i?[v]:v===i?[u]:[]));
  const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!B[i].includes(j))E.push([i,j]);
  let A=[[]];
  for(let i=0;i<n;i++){
    const a=B[i], opts=a.length===0?[[]]:a.length===2?[[a[0]]]:a.slice(1).map(j=>[a[0],j]);
    A=A.flatMap(y=>opts.map(u=>[...y,Array.from({length:n},(_,j)=>a.includes(j)?(u.includes(j)?1:-1):0)]));
  }
  let R=0,T=0; const U=Array.from({length:n},()=>Array(n).fill(0));
  for(let k=0;k<2**E.length;k++){
    E.forEach(([i,j],s)=>{U[i][j]=k>>s&1?1:-1;U[j][i]=-U[i][j]});
    if(U.some(r=>r.reduce((x,y)=>x+y,0)))continue;
    R++;
    for(let D of A){let ok=true;
      for(let i=0;i<n&&ok;i++)for(let j=i;j<n;j++)
        if(U.reduce((s,row,k)=>s+row[i]*row[j]+D[k][i]*D[k][j],0)!==(i===j?6:-1)){ok=false;break;}
      if(ok)T++;
    }
  }
  return [A.length,R,T];
};
for (let b of [7,8]) {
  const x=shapes(b);
  console.log(b,x.total,x.sh.map(s=>[s.m,s.orbit,gram(s.edges)]));
}
```

An independent physical seam replay of the seven-edge survivors used all 196,608 matching banks and found the two forced shared physical pairs in every book gauge, agreeing with the analytic obstruction.

## Cross-links and next exact question

- [Determinant decomposition in the LRC rigidity margin](https://github.com/eliottcassidy2000/math/commit/3035cf44a01088bf8ed4c0972fc48404437d085b): an exact local equality can force which mark must be retained, here the anchored sign products.
- [Farey component-length obstruction](https://github.com/eliottcassidy2000/math/commit/47b008f6904afcaa8fc00eb55dc7459c6ad15ace): a seemingly flexible next step can be blocked by one component; here one named physical pair kills the whole book seam.
- [Tile-diagonal classification](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483): forget a gauge only after identifying what the relabeling preserves. Here row signs can be forgotten only after the odd-average rigidity.

Nine split pairs is the first level where degree six can occur and the first level not covered by this argument. Are the coupled row products at that level still forced by the exact Gram law, or do genuinely moving sidecars occur?
