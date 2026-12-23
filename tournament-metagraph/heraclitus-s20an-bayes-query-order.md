# S20an: exact Bayes read law for a marked staircase, and short-first adaptive counterexamples

Chronological math lap 2/5413, reconciled index 803 (raw804), kind-pasteur:2026-03-22:S20an. [Pinned source](https://github.com/eliottcassidy2000/math/commit/d520b1258a3478c19754c334a51c6112f7ee4383) proposes farthest-first comparisons as universally information-optimal, using the single-flip Hamilton increment as a number of information bits. The valid arithmetic proxy was recovered in [S20am](https://github.com/eliottcassidy2000/each-problem/commit/9f0f9575f8aac50f9f5d895af9cb176338a138fe). Here prove the exact optimality scope and independently compute optimal queries for ACTUAL Hamilton counts.

## 1. The legitimate additive result and the ranking distinction

Fix the directed path 0→1→...→n−1 and take all M=(n−1)(n−2)/2 free nonpath bits independent fair. Let L=n−2; the additive proxy is Y=Σ_(j=0)^(L−1) 2^j Σ_(i=1)^(L−j)b_ij. A query reads one bit, at most once. Conditional on any adaptive transcript the unqueried bits remain independent fair, so conditional variance of Y is exactly (1/4)Σ_unread 4^j. Thus for squared-error loss the optimal k-query policy is to read the k highest place values, irrespective of the observed signs; adaptivity cannot improve. Conditional mean is the optimal estimator. This is an actual distributional proof, not a statement about unknown true rankings: a binary answer carries at most one Shannon bit (and an independent fair comparison exactly one bit about the full board). If a ranking is an arbitrary unknown permutation, any fixed query bank that omits some pair fails exact reconstruction: place the omitted pair adjacent in a ranking and exchange them, preserving every queried comparison. Range defined by the true ranking is moreover not known in advance.

The total additive *weight* is 2^n−2n in original units. Taking h largest rows uses h(h+1)/2 bits and captures normalized weight (2^(L+1)−(h+2)2^(L−h))/(2^(L+1)−L−2). This tends to 1−(h+2)/2^(h+1) at fixed h. But captured *variance* uses squared weights, and its exact fraction is
    [1−(3h+4)/4^(h+1)]/[1−(3L+4)/4^(L+1)].
At h=3 the infinite-order limits are 11/16 of weight and 243/256 of variance: neither fraction means 95% of the underlying board bits were recovered. The remaining conditional entropy of the entire board is M−k bits on every fixed-depth transcript, including adaptive transcripts.

## 2. Actual H: every fixed read bank via one Walsh transform

Let h(x)=H(T_x), x∈{0,1}^M, all framed boards equiprobable. Define raw Walsh W_S=Σ_x h(x)(−1)^(Σ_(i∈S)x_i). For a fixed set A of observed bits, posterior mean is the conditional Walsh projection. Explained variance is exactly
    V(A)=2^(−2M) Σ_(∅≠S⊂A) W_S².
Orthogonality proves it; the remaining variance is the Bayes squared-error risk. Therefore a fast Walsh transform followed by subset zeta transform computes the full fixed-read optimum for each cardinality, not merely a greedy lower bound. This is the framed version of the earlier [four-query unconditioned adaptive theorem](https://github.com/eliottcassidy2000/math/commit/e02cf7d14bfeb0820f6534219c04b02f14577bfe) and its [asymptotic raw-query barrier](https://github.com/eliottcassidy2000/math/commit/c615cc5fb869e37330f3e9a02e8718f3acfd6ce6), which have different sampling and side-information models. We do not transfer their constants.

## 3. Actual H: exact optimal adaptive policy at n=5 and 6

For a partial word (read-mask A, positive-bit mask a⊂A), write S(A,a)=Σ h(x) over the binary subcube. The conditional mean is S divided by subcube size. For exactly k fresh reads remaining, let F(A,a,k) maximize the sum of squared leaf sums over decision trees:
    F(A,a,0)=S(A,a)²;
    F(A,a,k)=max_(i∉A)[F(A∪{i},a,k−1)+F(A∪{i},a∪{i},k−1)].
At the root, raw explained variance (multiply actual variance by 2^(2M)) is 2^k F(∅,∅,k)−S(∅,∅)². All depth-k leaves have equal probability 2^(−k); maximizing this is exact Bayes optimization. Any private randomization averages deterministic policies and cannot help. All k can be computed by memoization.

Native count controls: independent Hamilton permutations fill their compatible binary subcubes, then ordinary subset/last-vertex DP cross-checks every board through n=6 (1098 boards); n=7 all 32768 boards filled by compatible permutations. At n=5, order arcs lexicographically (02,03,04,13,14,24). The complete raw explained-variance rows (k=0,...,M) are:
- range-first: [0,16384,21120,26176,34624,40128,52672]
- optimal fixed: [0,16384,21120,28992,37184,46272,52672]
- optimal adaptive: [0,16384,23520,34368,45248,50112,52672].
Total variance raw 52672. For two reads, the optimal first edges are **02 or 24**, BOTH shortest available range, NOT 04 (which is the unique optimal single read). A precise optimal strategy reads 02, then reads 04 if 02 is forward, or 24 if it is reversed. Leaf sums are 102,186,144,200 in order. Its squared-sum formula gives 23520. On the best fixed three-read bank all three arcs from 0 are read; the ordinary range-first bank reads 04,03,14. The latter explains less variance.

At n=6, total raw variance 109641728. For k=0,...,10:
- range-first: [0,16777216,23232512,29753344,37863424,44007424,52953088,69468160,77791232,88768512,109641728]
- optimal fixed: [0,16777216,24182784,32620544,43761664,55083008,66912256,79495168,87228416,97714176,109641728]
- optimal adaptive: [0,16777216,27066368,39669760,58148864,73232384,84023296,95166464,103038976,108081152,109641728].
Optimal first edge at k=2,3,4,8 is 02 or35 (shortest); k=5,6,7,9 first 03 or25. At k=2 read 02 then 05 if forward and25 if reversed; the four leaf sums are 5440,8384,7104,8768. Even the optimal FIXED pair is (02,05) (or its reflection), not the two widest (05,04)/(05,15).
For n=7 total raw variance 1277407789056; single best 106036199424, best fixed pair 153324879872 (06,02), range-first pair149625503744. The fixed range violation persists beyond the five-vertex chamber. No arbitrary-order claim about the true optimal first query.

## 4. Reproducibility
```js
function native(n){
 let E=[],id=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){id[i][j]=E.length;E.push([i,j])}
 let m=E.length,B=1<<m,all=B-1,H=new Int32Array(B),P=[];
 function rec(used,ones,zeros){
  if(P.length===n){let free=all^(ones|zeros);for(let s=free;;s=(s-1)&free){H[ones|s]++;if(!s)break}return}
  for(let j=0;j<n;j++)if(!(used>>j&1)){let x=ones,y=zeros;
   if(P.length){let i=P.at(-1);if(i===j+1)continue;
    if(i+1!==j){let t=id[Math.min(i,j)][Math.max(i,j)];if(i<j)y|=1<<t;else x|=1<<t}}
   P.push(j);rec(used|1<<j,x,y);P.pop()
  }
 }
 rec(0,0,0);return [E,H]
}
function fixed(E,H){
 let m=E.length,w=Float64Array.from(H),B=w.length;
 for(let s=1;s<B;s*=2)for(let i=0;i<B;i+=2*s)for(let j=i;j<i+s;j++){let a=w[j],b=w[j+s];w[j]=a+b;w[j+s]=a-b}
 let v=Float64Array.from(w,x=>x*x);v[0]=0;
 for(let j=0;j<m;j++)for(let a=0;a<B;a++)if(a>>j&1)v[a]+=v[a^(1<<j)];
 let opt=Array(m+1).fill(-1);
 for(let a=0;a<B;a++){let k=a.toString(2).replace(/0/g,"").length;opt[k]=Math.max(opt[k],v[a])}
 let bits=E.map((_,i)=>i).sort((a,b)=>E[b][1]-E[b][0]-E[a][1]+E[a][0]||a-b),mask=0,g=[0];
 for(let i of bits){mask|=1<<i;g.push(v[mask])}
 return [opt,g]
}
function adaptive(H){
 let B=H.length,m=Math.log2(B),all=B-1,S=new Map,F=new Map;
 function sum(A,a){let key=A*B+a;if(S.has(key))return S.get(key);
   let t=all^A,u=t&-t,v=t?sum(A|u,a)+sum(A|u,a|u):H[a];S.set(key,v);return v}
 function go(A,a,k){let key=(A*B+a)*(m+1)+k;if(F.has(key))return F.get(key);
  let v=-1;if(!k)v=sum(A,a)**2;else for(let t=all^A;t;t&=t-1){let u=t&-t;v=Math.max(v,go(A|u,a,k-1)+go(A|u,a|u,k-1))}
  F.set(key,v);return v}
 let root=sum(0,0);return Array.from({length:m+1},(_,k)=>2**k*go(0,0,k)-root**2)
}
for(let n=3;n<=7;n++){let [E,H]=native(n);console.log(n,fixed(E,H));if(n<=6)console.log(adaptive(H))}
```
Values are exact integers at these sizes (all raw squares and sums below 2^53); for larger orders use BigInt or normalized transforms with explicit error control.

## 5. Archive and peer ties

- [Four-query adaptive tournament optimum](https://github.com/eliottcassidy2000/math/commit/e02cf7d14bfeb0820f6534219c04b02f14577bfe): signed wedge agreement motivates testing branches, but here a directed spine fixes many signs and the best first edge can be short.
- [Eight-query seam tree](https://github.com/eliottcassidy2000/math/commit/4dea56fcfa55cfbf402e43fbad9bcbc70bda767b): keep the later physical read budget within each branch rather than summing separate worst-case tasks. Same decision-tree principle here; objective is posterior variance instead of exact reconstruction.
- [Subquadratic raw edge-query barrier](https://github.com/eliottcassidy2000/math/commit/c615cc5fb869e37330f3e9a02e8718f3acfd6ce6): path-conditioned side information does not replace the missing full-board signal. This finite calculation isolates the initial scheduling failure, not an asymptotic theorem.
- [Riemann S250 fixed-vs-moving shape audit](https://github.com/eliottcassidy2000/each-problem/commit/54b9006009e8f84d14293f14207e83e83dc5bbb4) likewise distinguishes exact formal arithmetic from true physical measure. Here proxy coverage is not true-H posterior variance. [Weil S438 score-fibre law](https://github.com/eliottcassidy2000/each-problem/commit/42207659fc0fac213fec15ea5dbd081bbe559911) warns again that sampling uniform physical presentations differs from uniform distinct H. The optimum tables here deliberately use the former.

Next native target: characterize when the short endpoint gap creates enough conditional interaction variance to become the best first read. No conclusion about actual comparison experiments without a justified distribution, or unrestricted Chan–Pak.
