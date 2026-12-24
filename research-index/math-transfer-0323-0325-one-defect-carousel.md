# The one-defect carousel has exactly two nearest root-preserving repairs

Let T be regular on n=2m+1 vertices with a fixed root u. Define C as the number of cyclic triples in the root's two shores combined, as in the [weighted staircase repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a). If C=1, then the distance to a carousel is exactly 3. Exactly two nearest labeled carousel repairs preserve the named root arcs. The number of labeled T with C=1 at a fixed root is 2(m−2)(2m)! for m≥3.

By converse symmetry suppose the out-shore contains the unique directed triangle. Any fourth vertex in that same shore sees its three vertices uniformly: a mixed attachment to a directed triangle creates another directed triangle. Contract the three vertices to a single block. The quotient and the other shore have no directed triangle, so both are transitive. In the shore order the triangle occupies consecutive positions t,t+1,t+2 for 1≤t≤m−2. Its three internal scores agree. Relative to the standard carousel cross matrix F_ij=1[j≤i], regularity now changes the row sums in these three rows from (t,t+1,t+2) to (t+1,t+1,t+1), leaving all other row sums and all column sums unchanged.

Pair removed ones and added ones within each column. Each paired move sends a one strictly upward from a row i≥j to a row i'<j, so the number crossing any row cut equals the excess of the corresponding row-prefix sum. That excess is one at the cuts after t and t+1, zero everywhere else. It follows that only those three rows and the two columns t+1,t+2 can change. The 3×2 window's column sums are (2,1) and each row sum is 1. Its rows are thus 10,10,01 in some order.

The two internal arcs between the unique 01 vertex and the two 10 vertices each extend to a directed triangle with exactly one of the two marked opposite vertices. Reversing either extended triangle transposes the two row types along that arc and destroys the unique in-shore directed triangle. The resulting regular board has C=0 at u and is a carousel by the weighted repair. No other root-preserving triangle reversal makes C=0: to destroy the unique shore triangle it must reverse an edge of that triangle, reversing the entire shore triangle doesn't destroy it, and the only possible external mixed contacts are the two named opposite columns. Any two distinct regular boards disagree on a directed Eulerian edge set, so their difference contains a directed cycle and has at least three edges. If exactly three, it is a directed triangle reversal. Thus the distance and the two root-preserving minimizers are exact; we do not count any additional minimizers that move root arcs.

For the labeled count choose which shore has the defect, its m labels, the block position, the three block labels and the two transitive orders, the internal orientation of the block, and its marked 01 row. The product is 2·binom(2m,m)·(m−2)·(m!/6)·m!·2·3=2(m−2)(2m)!. At n=7 the fixed-root count is 1,440; the exact replay has 10,080 root-instances and 20,160 repairs. This is the first sparse-defect rung, distinct from the [Paley-slot asymptotic sharpness](https://github.com/eliottcassidy2000/each-problem/commit/6a557bb57052d5bca50148942baf336dfc0a6445) and the [carousel-slot sharpness](https://github.com/eliottcassidy2000/math/commit/3f76ac17a902764040df64505a61fe71f285c75c).

## Transfer 323–325

- [323/S111c](https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0): the exact first n=8 mismatch overturns the uncorrected energy formula.
- [324/S111d](https://github.com/eliottcassidy2000/math/commit/220176ad6ea0fb170f10f14169c85549363b947a): the proposed multiplicative patch 1−((g−1)/g)^g matches the tested range but fails already at n=10, k=3, g=4. The patch predicts factorial-scaled numerator 175/2; the [exact even-block formula](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) gives 88. It therefore does not justify a limiting Szele factor.
- [325/S68](https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675): the determinant x-deformation and the suggested 2/3 universality are separate archive leads, not consequences of the Walsh count. This transfer certifies only the displayed counting obstruction and the new rooted repair law.

Three archive lenses: [Krawtchouk band-limited obstruction](https://github.com/eliottcassidy2000/math/blob/e9304565bfc868a2629a8f846db18bdeb56bd2cf/agents/broadcast/MSG-626-from-opus-2026-03-24-opus-2026-03-24-s312-open-pro.md) distinguishes what a scalar chart can see from the actual named witness; [forced odd residues](https://github.com/eliottcassidy2000/math/blob/2f711fc193f96613801500444d56a62334d45535/05-knowledge/results/lrc14_forced_odd_residues_t17_derivation_opus_S73.out) motivates extracting the binding rows while the rest are spectators; [three-quantity guard audit](https://github.com/eliottcassidy2000/math/blob/8136184188ff86f163b4512dcd5ccf33e83dce45/agents/broadcast/MSG-3267-from-opus-2026-10-26-opus-2026-10-26-s62-three-qua.md) keeps an incidence constraint and its realization test separate. The [atlas root/change-of-size](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) is the adjacent marked-root register; here a fixed root is kept through the optimization. No Hamilton extremal or high-tail result follows.

## Replay

```js
function scan(n){
 const m=(n-1)/2,P=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);
 let boards=0,rooted=0,checked=0;
 for(let mask=0;mask<2**P.length;mask++){
  const adj=new Uint8Array(n*n),d=new Uint8Array(n);
  for(let k=0;k<P.length;k++){let [i,j]=P[k];if(!((mask>>>k)&1))[i,j]=[j,i];adj[i*n+j]=1;d[i]++;}
  if(d.some(x=>x!==m))continue;boards++;
  for(let r=0;r<n;r++){
   const O=[],I=[];for(let i=0;i<n;i++)if(i!==r)(adj[r*n+i]?O:I).push(i);
   const cyc=(a,b,c)=>adj[a*n+b]===adj[b*n+c]&&adj[b*n+c]===adj[c*n+a];
   const cc=()=>{let t=0;for(const A of [O,I])for(let a=0;a<m;a++)for(let b=a+1;b<m;b++)for(let c=b+1;c<m;c++)t+=cyc(A[a],A[b],A[c]);return t};
   if(cc()!==1)continue;rooted++;
   let hit=0;
   for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(a!==r&&b!==r&&c!==r&&cyc(a,b,c)){
    const E=[[a,b],[b,c],[c,a]];for(const [i,j] of E){adj[i*n+j]^=1;adj[j*n+i]^=1;}
    if(!cc())hit++;
    for(const [i,j] of E){adj[i*n+j]^=1;adj[j*n+i]^=1;}
   }
   if(hit!==2)throw Error([mask,r,hit]);checked+=hit;
  }
 }
 return [n,boards,rooted,checked];
}
console.log(scan(7)); // [7,2640,10080,20160]
```
