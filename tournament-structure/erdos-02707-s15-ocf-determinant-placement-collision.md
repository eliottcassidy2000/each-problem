# Transfer 425 — OCF plus determinant does not recover the SCC placement

Source [KPS 2026-07-01 S15](https://github.com/eliottcassidy2000/math/commit/6600060f4c1ce38841f24987149f605eb9fcabf1), index 2707. Its actual table gives OCF 4/6 and determinant 5/6 on the prior six twins, but the conclusion incorrectly infers that their joint pair splits every twin. Replaying the exact determinant and all odd cycles shows that the 3-Hamilton-path twin is missed by **both**. This is not floating-point error.

## All-order family, including the archived first failure

Let T_a be the ordered join of a transitive a-vertex tournament, a directed triangle C3, and a transitive r-a-vertex tournament, where r=n-3 and 0<=a<=r. The SCC position a is intrinsic; converse sends a to r-a. Thus there are floor(r/2)+1 merged classes. The non-self-converse classes, of which there are ceil(r/2)=floor((n-2)/2), all share the fingerprint:
- H=3 by ordered-join multiplicativity;
- automorphism order 3, so each ordinary class has one fixed-Hamilton-spine tiling;
- blue degree zero, black degree 2 for each non-SC merged class;
- OCF independence polynomial 1+x: exactly one directed cycle (the triangle);
- det(I+S)=2^n for n>=4, with S the skew adjacency.

Proof of determinant: switching the first ordered block reverses all its cross arcs and moves it to the end without changing its interior; I+S is conjugated by the diagonal sign matrix. Therefore every placement is switching-equivalent, and we may put the triangle first. Its I+S block A has determinant 4 and A^{-1}1=1 by regularity. The Schur complement on the r singleton blocks is I+S_transitive+3J, with diagonal and upper entries 4 and lower entries 2. Subtract each preceding row from its next row simultaneously (a unit lower-triangular operation), leaving first row all 4 and a single -2 in every later row at previous-column position. The determinant is 4·2^{r-1}, and multiplication by 4 gives 2^n. For r=0 the value is 4 instead. All formulas are exact.

For n=6, placements a=0 and a=1 are distinct even after converse, both black. They are precisely the archived H=3 twin, codes 2 and 9 in the [S14 canonical code](https://github.com/eliottcassidy2000/each-problem/commit/9cde2dbbf35925c180c835bc81667810eef93c3b), with det=64 and OCF=1+x. Hence (H,det) and (OCF,det) fail even with category and both degrees retained, starting at n=6. The failure grows at least linearly: any sidecar recovering the SCC location on these black classes needs ceil(log2 floor((n-2)/2)) bits. A converse-invariant scalar that does recover it is min(a,r-a); this is an actual missing position mark, not an extra arbitrary moment.

## Complete next-order replay

Enumerate fixed spine masks, where cells (i,j) in increasing i then increasing j have j>=i+2 and bit 1 reverses the arc. To avoid repeated full canonicalization, pick the least unassigned mask, run through its Hamilton paths, and assign their normalized masks and reflected masks to one merged bucket. This is exhaustive: Rédei ensures every ordinary tournament has a Hamilton path, and all spine charts of a class occur among these permutations. Count all distinct directed odd cycles with the least vertex first, in odd sizes 3,5,7, then count disjoint unordered cycle pairs (no triple fits these orders). Compute the determinant by its integer Leibniz sum.

| n | merged classes | self-converse | duplicate groups for (H,blue,black,OCF,det) | equal unordered pairs |
|---|---:|---:|---:|---:|
|3|2|2|0|0|
|4|3|2|0|0|
|5|10|8|0|0|
|6|34|12|1|1|
|7|272|88|30|32|

At n=7 the 30 groups consist of 29 pairs and one triple. After retaining converse-normalized sorted scores, 15 pairs in 15 groups still collide. Example masks 9 and 11: H=15, blue=0, black=30, OCF=1+7x, det=192, scores (0,2,2,3,4,5,5). Thus the stronger node-fingerprint question does not close, even at seven. Independently the blue subgraph is connected through n=7 (component sizes 2,2,8,12,88 respectively); odd blue-other-degree alone does not prove connectivity at arbitrary order. No claim that the determinant distinguishes all switching classes.

Exact reproducible algorithm (integers only) for the enumerative claims:
```js
const P=a=>a.length?a.flatMap((v,i)=>P(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]];
function run(n){
 let ps=P([...Array(n).keys()]),cells=[];
 for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)cells.push([i,j]);
 let L=1<<cells.length,id=new Int32Array(L).fill(-1),tr=cells.map(([i,j])=>cells.findIndex(([u,v])=>u===n-1-j&&v===n-1-i)),R=[];
 for(let mask=0;mask<L;mask++)if(id[mask]<0){
  let a=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n-1;i++)a[i][i+1]=1;
  cells.forEach(([i,j],k)=>{if(mask>>k&1)a[j][i]=1;else a[i][j]=1});
  let H=0,odd=[],det=0,i=R.length;
  for(let p of ps){
   if(p.slice(1).every((v,j)=>a[p[j]][v])){
    H++;let b=0,c=0;cells.forEach(([u,v],k)=>{if(a[p[v]][p[u]]){b|=1<<k;c|=1<<tr[k]}});
    id[b]=id[c]=i;
   }
   for(let k=3;k<=n;k+=2)if(p[0]===Math.min(...p.slice(0,k))&&p.slice(1,k).every((v,j)=>a[p[j]][v])&&a[p[k-1]][p[0]]&&!p.slice(k).some((v,j)=>j>0&&p[k+j-1]>v))
    odd.push(p.slice(0,k).reduce((s,v)=>s|1<<v,0));
   let t=1,k=0;for(let u=0;u<n;u++){t*=p[u]===u?1:a[u][p[u]]-a[p[u]][u];for(let v=u+1;v<n;v++)k+=p[u]>p[v]}det+=(k%2?-1:1)*t;
  }
  let pairs=0;for(let u=0;u<odd.length;u++)for(let v=u+1;v<odd.length;v++)if(!(odd[u]&odd[v]))pairs++;
  R.push({mask,H,ocf:odd.length+','+pairs,det,b:0,k:0});
 }
 let E=R.map(()=>new Set());for(let mask=0;mask<L;mask++){let u=id[mask],v=id[(L-1)^mask];if(tr.every((j,i)=>(mask>>i&1)===(mask>>j&1))){R[u].b++;E[u].add(v)}else R[u].k++}
 let G={};for(let v of R)(G[[v.H,v.b,v.k,v.ocf,v.det].join()]??=[]).push(v);
 let C=Object.values(G).filter(g=>g.length>1),seen=new Set(),comps=[];
 for(let u=0;u<R.length;u++)if(R[u].b&&!seen.has(u)){let stack=[u],len=0;seen.add(u);while(stack.length){let v=stack.pop();len++;for(let w of E[v])if(!seen.has(w)){seen.add(w);stack.push(w)}}comps.push(len)}
 return [R.length,R.filter(v=>v.b).length,C.length,C.reduce((s,g)=>s+g.length*(g.length-1)/2,0),comps];
}
for(let n=3;n<=7;n++)print(run(n)); // replace print with console.log under Node
```

Three distinct source lenses: [THM-3369 skew ordered-join current](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-3369-skew-deletion-response-and-ordered-join-orientation-current.md) retains position that symmetric moments lose; [SCC deficit-centre polynomial](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/scc_basins_20261020d/general.md) distinguishes a strong centre from its transitive padding; [THM-474 switching gauge](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-474-tilings-are-switching-classes.md) explains the invariant determinant. [Shannon's affine-reflection formula](https://github.com/eliottcassidy2000/each-problem/commit/a9544297f2b469330cb7544a4ab77262735135c0) also separates orbit registers from path counts. No unrestricted Chan–Pak proof claimed.
