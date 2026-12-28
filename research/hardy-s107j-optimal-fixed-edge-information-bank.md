# S107j transfer — the best small fixed bank for predicting Hamilton path count is exactly a star

Pinned archive source [S107j every-field survey](https://github.com/eliottcassidy2000/math/commit/a7bb8732b42ee1cfc5f9f667e5de3ca840b10a32), chronological index 299, manifest 7aa86d85a019c1b5744e217af7c38e608234b470. The source advocates information compression from the scalar H and a variance formula. The variance formula is corrected in our earlier transfers; variance concentration alone does not imply an exact entropy. Here is a different exact information theorem for fixed edge queries. This is mean-square prediction, not an entropy claim or a Chan–Pak solution.

Let T be uniformly random labeled n-vertex tournament, H its Hamilton path count, X=H/(n!/2^(n−1)). For a fixed undirected graph G of k measured arcs among K_n, reveal their orientations and use the conditional expectation of X as estimator. Define explained variance V(G)=Var(E[X|G orientations]).

**Theorem.** If 0≤k≤n−1, then
  V(G) ≤ 4 binom(k,2)/(n(n−1))²,
with equality precisely when every two measured edges intersect (vacuous at k≤1). Thus a full star is optimal for k≥4; at k=3 either a star or triangle ties; for k=2 the two edges must share a site. In addition, for arbitrary k, the entire random variable H is independent of the measured orientations iff G is a matching (isolated vertices allowed). For a matching the relabelings swapping its separate endpoints act transitively on its orientation assignments while preserving H and the uniform law. Conversely if G contains a wedge, its nonzero degree-two Fourier coefficient shows the conditional mean is nonconstant.

## Exact Fourier proof

Expanding X as the uniform sum over permutations of products (1±x_e), where x_e are independent fair signs, gives a coefficient at F⊆E(K_n) equal to the signed average over permutations containing all selected edges consecutively. Such a permutation exists only if F is a linear forest. Each path component can be traversed in either direction; reversing a component with odd edge count changes the sign, so any odd-length component cancels. For all-even components, magnitudes are exactly 2^c/(n)_j, where j=|F|, c=#nontrivial paths and (n)_j falling factorial. This is the archived [even-path wedge support](https://github.com/eliottcassidy2000/math/commit/937b25122120be9a045db5b83a25397566a41c3d) with its signed coefficient. The proof counts contracted blocks: 2^c(n−j)! orders divided by n!.

Conditional expectation retains exactly coefficients with F⊆E(G). Parseval now gives V(G) as their squared sum. Write W=number of intersecting measured edge pairs, D=binom(k,2)−W. Degree two contributes exactly 4W/(n)_2². Every all-even linear forest of j≥4 edges contains a disjoint pair, so has at most D binom(k−2,j−2) candidate supports (overcounting is fine); its squared coefficient is at most 2^j/(n)_j². Thus the entire higher correction divided by 4D/(n)_2² is bounded by
  Σ_{j≥4 even, j≤k} 2^(j−2) binom(k−2,j−2)/(n−2)_(j−2)².
If D=0 the correction vanishes outright. Otherwise for k≤n−1, with l=j−2 the summand is ≤2^l/[l! (n−2)_l]. At n≤4 there are no j≥4 candidates. For n≥5, l=2 gives ≤1/3; all even l≥4 sum to at most Σ 2^l/(l!)² <0.029 (first term 1/36 and subsequent ratios ≤1/225). Hence the higher-degree compensation is strictly smaller than the lost degree-two variance whenever D>0. This proves the stated optimal bank law without truncating the spectrum. Pairwise-intersecting simple edges form a star or a triangle: if three nonstar edges meet pairwise they are a triangle and no fourth distinct edge touches all three.

In units of H, multiply V by (n!/2^(n−1))². In particular the best n−1 fixed arc observations (one entire star) explain exactly 2(n−2)/(n²(n−1))=O(n⁻²) normalized variance. The known total normalized variance is asymptotic to 2/n, so even this optimal small bank captures only O(1/n) of the fluctuations. This corrects the temptation to convert scalar-valued variance concentration into the archive's information percentage. Optimizing mutual information or adaptive edge-query prediction is a different problem.

## Finite replay

Independent enumeration of every tournament through n=6, subset-end dynamic programming for H, integer Walsh transform, subset-zeta transform of squared integer coefficients, and exact cross multiplication for 5379 banks (7,42,386,4944 at n=3,4,5,6). At n6, k=3 the 80 optima are 6 binom(5,3)+binom(6,3); at k=5 exactly six optima.

```js
function pop(x){let z=0;for(;x;x&=x-1)z++;return z}
let summaries=[];
for(let n=3;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let M=E.length,N=1<<M,F=new Float64Array(N);
 for(let t=0;t<N;t++){let adj=Array(n).fill(0);for(let e=0;e<M;e++){let [i,j]=E[e];if(t>>e&1)adj[i]|=1<<j;else adj[j]|=1<<i}
 let dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<(1<<n);s++)for(let j=0;j<n;j++)if(dp[s*n+j])for(let u=adj[j]&~s;u;u&=u-1){let k=31-Math.clz32(u&-u);dp[(s|1<<k)*n+k]+=dp[s*n+j]}
 let h=0;for(let j=0;j<n;j++)h+=dp[((1<<n)-1)*n+j];F[t]=h}
 for(let b=1;b<N;b*=2)for(let t=0;t<N;t+=2*b)for(let j=0;j<b;j++){let a=F[t+j],c=F[t+j+b];F[t+j]=a+c;F[t+j+b]=a-c}
 let score=Float64Array.from(F,x=>x*x);score[0]=0;
 for(let i=0;i<M;i++)for(let t=0;t<N;t++)if(t>>i&1)score[t]+=score[t^(1<<i)];
 let stats=Array.from({length:n},()=>({count:0,max:-1,winners:0,expected:0}));let checks=0;
 for(let t=0;t<N;t++){let k=pop(t);if(k>=n)continue;let s=stats[k];s.count++;checks++;let d=Array(n).fill(0);for(let i=0;i<M;i++)if(t>>i&1){d[E[i][0]]++;d[E[i][1]]++}
 let W=d.reduce((a,x)=>a+x*(x-1)/2,0);let all=W===k*(k-1)/2;if(all)s.expected++;let bound=2*k*(k-1)/(n*n*(n-1)*(n-1));let left=BigInt(score[t])*BigInt(n*n*(n-1)*(n-1)),right=BigInt(F[0])**2n*BigInt(2*k*(k-1));if(left>right||(left===right)!==all)throw Error("bound");if(left===right)s.winners++;s.max=bound;
 }
 summaries.push({n,checks,stats});}
text(summaries)
```

Three archive lenses: [binary wedge graph support](https://github.com/eliottcassidy2000/math/commit/937b25122120be9a045db5b83a25397566a41c3d), [undirected sparse edge-count observer crossover](https://github.com/eliottcassidy2000/math/commit/72264d6cd32f02f8e9e47fe8a6a89734c9961179) distinguishes conditioning on an aggregate from a physical bank, [third-order observer with two degree inventories](https://github.com/eliottcassidy2000/math/commit/5e7d8a0526f0115433a5c8809ac83b7d7aafef1b) retains wiring after fixing degrees. Littlewood's [transitive-apex prefix distance law](https://github.com/eliottcassidy2000/each-problem/commit/df93d11119445eab9e3701b2d6cf556b79fb5bab) likewise shows that one marked star has a richer order structure than a scalar degree. The next exact problem is the smallest budget beyond n−1 where a nonstar graph maximizes the true conditional variance, versus the classical wedge-only degree extremum.
