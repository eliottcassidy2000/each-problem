# Adjacent swaps in extreme matchings: an O(k log k) middle-length threshold

Start with the transitive tournament on k early, L middle and k late sites, and reverse a perfect matching from the early to the late sites, encoded by a permutation p of {1,…,k}. For every k≥2 and
```
L ≥ k log(8 k³),
```
every adjacent inversion-increasing swap strictly raises the number of Hamilton paths. Thus the nested matching is the unique maximizer within this family at that threshold. This sharpens the eventual threshold extracted from a whole-board tail by comparing only the paths that can see the swapped edge. It is not a global fixed-radius optimum at short order.

## Coupling at one adjacent edge

Swap the images p(i)<p(i+1). Relabel the two adjacent early sites in the swapped board back to their original mate labels. The k reversed match edges now agree exactly with the original board, and the only other orientation changed is the arc between the two adjacent early sites. Thus the change in Hamilton path count, separated by r used reversed matching edges, comes only from paths that traverse this adjacent arc. In each board the forward runs are defined by that board's transitive reference order, where the two early sites are still consecutive.

A path with r descents has r+1 increasing runs. Its used reversed edges fix the run endpoints in their temporal order; each unused endpoint can be assigned to at most r+1 runs, with no free ordering inside a run. Middle sites independently choose runs and can be upper bounded by (r+1)^L.

If r=k, none of the differing paths exist because the two adjacent left sites are both used heads of distinct runs. For r=k−1 the [exact second coefficient](https://github.com/eliottcassidy2000/each-problem/commit/00f9c0cc5b0fb7cf209c9246ca1cd65fc1ab8db2) gives gain (k−1)!·(p(i+1)−p(i))·k^L, before subtracting empty-bin obstructions. Indeed omitting one matching edge with head h gives h possible runs for that head and k+1−p(h) for its tail, for every order of used descents. Empty-bin corrections affect only cases where the two unused endpoints sit together in one of at most k runs; forbidding a forward adjacency drops one middle bin. Across the two boards the absolute correction is at most 2k²(k−1)!(k−1)^L.

Now let d=k−r≥2 be the number of unused reversals. At least one of the two named adjacent heads must be unused, because used heads start distinct runs. Thus there are at most 2 binom(k−1,d−1) candidate unused sets. More importantly the two adjacent sites must occur in *the same* forward run to traverse their arc. If one is a used head then that run is specified; if both are unused their two choices coincide. Either way this saves a factor of r+1 from the 2d assignments of unused endpoints. With r! orders of used edges, the absolute difference at this level is therefore at most
```
4 binom(k−1,d−1)(k−d)! (k−d+1)^(L+2d−1).
```
This upper bound counts each board separately, so forbidden forward adjacencies do not need to cancel.

Divide by (k−1)! k^L and use j=d−1. The whole d≥2 difference is bounded by
```
4 Σ_(j≥1) k^(2j+1)e^(−j L/k)/j!
  = 4k (exp(k²e^(−L/k))−1).
```
The d=1 correction adds at most 2x, where x=k²e^(−L/k). For L≥k log(8k³) we have x≤1/(8k)≤1/16 and exp(x)−1≤(16/15)x. The error budget is less than 1 while the one-descent-deficient gain is at least 1. Hence every inversion-increasing adjacent swap is strict there.

## One more finite rung

The exact weighted-tail replay from the [four/five-slot note](https://github.com/eliottcassidy2000/each-problem/commit/00f9c0cc5b0fb7cf209c9246ca1cd65fc1ab8db2), changing only its final k-loop to k=6, also passes all 1,800 adjacent swaps at k=6. Thus k=6 has strict adjacent-swap dominance for *all* L≥1. The nested coefficients indexed from j=0 are
```
−49, 1991, −8275, −2710, 54192, 46368, 10920, 720.
```
The minimum gain at L=1 is 1,754. This exact finite check has no bearing on all-k small-L monotonicity.

Archive lenses: [two reversed arcs](https://github.com/eliottcassidy2000/math/commit/6f99cfe015ab48c72d7b17d6e66ef0c34f162c25) already distinguishes local arc order from global score; [bounded-arc configuration census](https://github.com/eliottcassidy2000/math/commit/b8cd9b1a298f2e6cb98abc9153d633f74207af41) motivates the used-edge subset count; [feedback-arc distance](https://github.com/eliottcassidy2000/math/commit/b8f60850aee16c5a4df093b9fcee211e790e7fd0) separates a named physical flip from a relabeling. The independent descents-tracked path replay below checks 240 low-layer comparisons.

```js
let checks=0;
function counts(p,L){
 const k=p.length,n=2*k+L,start=k+L;
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<j));
 const R=Array.from({length:n},()=>new Int8Array(n));
 for(let i=0;i<k;i++){A[i][start+p[i]]=false;A[start+p[i]][i]=true;R[start+p[i]][i]=1;}
 const dp=new Float64Array((1<<n)*n*(k+1));
 const ix=(mask,i,r)=>(mask*n+i)*(k+1)+r;
 for(let i=0;i<n;i++)dp[ix(1<<i,i,0)]=1;
 for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(m>>i&1){
  for(let j=0;j<n;j++)if(A[i][j]&&!(m>>j&1))for(let r=0;r<=k-R[i][j];r++)
   dp[ix(m|1<<j,j,r+R[i][j])]+=dp[ix(m,i,r)];
 }
 return Array.from({length:k+1},(_,r)=>Array.from({length:n},(_,i)=>dp[ix((1<<n)-1,i,r)]).reduce((q,x)=>q+x,0));
}
const f=n=>Array.from({length:n},(_,i)=>i+1).reduce((q,x)=>q*x,1),C=(n,k)=>f(n)/(f(k)*f(n-k));
let seed=2;
const r=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>7)%n;};
for(let k=2;k<=6;k++)for(let repeat=0;repeat<12;repeat++){
 const p=Array.from({length:k},(_,i)=>i);
 for(let j=k-1;j>0;j--){const i=r(j+1);[p[i],p[j]]=[p[j],p[i]];}
 const i=r(k-1);if(p[i]>p[i+1])[p[i],p[i+1]]=[p[i+1],p[i]];
 const q=p.slice();[q[i],q[i+1]]=[q[i+1],q[i]];
 const L=r(3),X=counts(p,L),Y=counts(q,L);
 if(Y[k]!==X[k])throw Error('lead');
 for(let d=2;d<=k;d++){let j=k-d;if(Math.abs(Y[j]-X[j])>4*C(k-1,d-1)*f(j)*(j+1)**(L+2*d-1))throw Error('layer');checks++;}
 const x=(Y[k-1]-X[k-1])-f(k-1)*(p[i+1]-p[i])*k**L;
 if(Math.abs(x)>2*k*k*f(k-1)*(k-1)**L)throw Error('sublead');checks++;
}
console.log({checks});
```
