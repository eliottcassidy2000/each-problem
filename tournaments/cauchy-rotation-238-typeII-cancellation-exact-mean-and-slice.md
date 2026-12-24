# March 5 S3 near-cancellation: exact mean, conditional Fourier law, balanced-slice rigidity

2026-12-24 · Cauchy rotation 238/5413. [Pinned S3](https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363) reports sample mean A−D≈0.097 at n7, not algebraic equality. Exact all-order mean theorem below replaces the approximate observation without asserting pointwise A=D.

Fix base tournament U=T−v of N=n−1 vertices. Let x_i=1 if v→i. Let M_ab count Hamilton paths of U with consecutive a→b. Let L_ab sum μ(U\V(P)) over directed paths P from a to b with positive even vertex count, where μ is the weighted odd-cycle packing count Σ 2^#cycles over pairwise disjoint odd cycles (empty pack1). Set K_ab=M_ab−L_ab. Then the actual discrepancy is
F(x)=A−D=Σ_{a≠b} K_ab x_a(1−x_b).
Indeed each odd cycle through v has a unique even-vertex path P and exactly two root incidence constraints; its weight depends only on the complement. This fixes the entire root discrepancy without mixing the weights of incompatible path types.

**All-order exact statistical cancellation.** Under a uniform random base U, E Σ K_ab=0. Since root choices are independent of U, E(A−D)=0 even for arbitrary independent Bernoulli bias common to all root arcs, or conditioning on ANY fixed root outdegree k. Proof: Σ M=(N−1)H(U), expectation (N−1)N!/2^(N−1). For r≥0 the expected μ on a random r-tournament has EGF exp(z+Σ_(odd j≥3) z^j/(j 2^(j−1)))=(1+z/2)/(1−z/2), by decomposition into disjoint odd cycles and unoccupied singleton vertices, independence of cycle edge sets, and expected weight2 times probability2^−j. Hence Eμ_r=r!/2^(r−1) for r≥1 and 1 for r0. Summing over even path sizes j=2,4,...≤N, E L total is N!/2^(N−2) per j<N and N!/2^(N−1) for j=N if N even. This equals E M exactly for both parities. At fixed root k, E[x_a(1−x_b)]=k(N−k)/(N(N−1)), completing proof. No use of pointwise Claim A necessary.

**Conditional exact Fourier law.** Given U and fair root signs y_i=2x_i−1, let d_i=Σ_j K_ij, e_i=Σ_j K_ji, w_ij=K_ij+K_ji. Then
4F=Σ K+Σ_i(d_i−e_i)y_i−Σ_{i<j}w_ij y_i y_j.
Thus E(F|U)=Σ K/4 and Var(F|U)=[Σ_i(d_i−e_i)^2+Σ_{i<j}w_ij²]/16. Zero on the full cube is equivalent to K skew with zero divergence. This is an exact named K4-style tension/flow distinction, not a scalar moment approximation.

**Single root degree rigidity.** For 2≤k≤N−2, F vanishes identically on all k-subsets iff w_ij=a_i+a_j, Σ a_i=0, d_i=(k−1)a_i for some real a_i. Proof: F(A)=Σ_A d_i−Σ_{i<j∈A}w_ij. Compare i/j swaps over every (k−1)-set B disjoint from them. Then d_i−d_j=Σ_{l∈B}(w_il−w_jl), forcing w_il−w_jl constant over l outside i,j (compare B swaps). Equivalently all four-point mixed differences vanish. Symmetry of w gives additive vertex form: take distinct 1,2,3 and set a_1=(w12+w13−w23)/2, a_i=w1i−a_1 for i≠1; four-point equality checks all remaining pairs (including N4). Substitute gives Σ_A(d_i−(k−1)a_i)=0 for every k-subset, so each term zero. Summing d_i=(N−1)Σa_i gives (N−k)Σa_i=0. Conversely substitution suffices. Vanishing on two distinct interior slices thus forces a=0, and full-cube cancellation. This characterizes any exceptional balanced-slice cancellation, without assuming every actual K realizes the algebraic form.

**Exact n7 census.** All 32,768 labelled N6 bases and 64 root words = 2,097,152 actual rooted reports, no sampling. At k=0..6 the zero counts are 32768,16224,19440,24320,19440,16224,32768. Exact conditional-slice mean zero at every k. Ranges at k1,2,3 are [−45,16],[−38,26],[−36,26], symmetric across k↔6−k in distribution. Sum of squares at k1,2,3 respectively 17602560,72990720,110776320. No N6 base has F≡0 on any nontrivial fixed root-degree slice. Independent Fourier variance identity checked on all bases, also N5 (1024). This refines the 1050-pair historical sample, not pointwise Claim A.

```javascript
function census(N){let M=1<<N,edges=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)edges.push([i,j]);let rows=Array.from({length:N+1},()=>({n:0,zero:0,s:0,s2:0,min:Infinity,max:-Infinity})),slice=Array(N+1).fill(0);
for(let mask=0;mask<2**edges.length;mask++){let G=Array(N).fill(0);edges.forEach(([i,j],k)=>{if(mask>>k&1)G[i]|=1<<j;else G[j]|=1<<i});let mu=Array(M).fill(1);for(let S=0;S<M;S++)for(let i=0;i<N;i++)if(S>>i&1)for(let j=i+1;j<N;j++)if(S>>j&1)for(let k=j+1;k<N;k++)if(S>>k&1){let c=((G[i]>>j&1)+(G[j]>>k&1)+(G[k]>>i&1));if(c===0||c===3)mu[S]+=2;}
let K=Array.from({length:N},()=>Array(N).fill(0));function dfs(path,s){let n=path.length,a=path[0],b=path.at(-1);if(n%2===0)K[a][b]-=mu[(M-1)^s];if(n===N){for(let i=1;i<N;i++)K[path[i-1]][path[i]]++;return}for(let x=0;x<N;x++)if(!(s>>x&1)&&(G[b]>>x&1))dfs([...path,x],s|1<<x)}for(let i=0;i<N;i++)dfs([i],1<<i);
let sum=0,ss=0,pass=Array(N+1).fill(true);for(let A=0;A<M;A++){let f=0,k=0;for(let i=0;i<N;i++)if(A>>i&1){k++;for(let j=0;j<N;j++)if(!(A>>j&1))f+=K[i][j]}let R=rows[k];R.n++;R.zero+=+(f===0);R.s+=f;R.s2+=f*f;R.min=Math.min(R.min,f);R.max=Math.max(R.max,f);if(f)pass[k]=false;sum+=f;ss+=f*f}
let v=0,Q=0;for(let i=0;i<N;i++){let x=0;for(let j=0;j<N;j++){x+=K[i][j]-K[j][i];Q+=K[i][j];if(i<j)v+=(K[i][j]+K[j][i])**2}v+=x*x}
if(4*sum!==M*Q||16*(ss*M-sum*sum)!==M*M*v)throw Error("moment");for(let k=0;k<=N;k++)slice[k]+=pass[k]}
return{N,rows,slice}}
console.log(census(5),census(6))
```
The replay's μ=1+2·trianglecount is exact for complement size≤4 (N≤6 and P has at least2 vertices).

Three archive roots: S3 near-cancellation T027; [March determinant/score distinction](https://github.com/eliottcassidy2000/math/commit/ed74aa2a562531d99ac74a3d98be79385ed0ba9c); [March cyclic correction dead ends/MISTAKE-006](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6). Fermat's [apex full-cube noise span](https://github.com/eliottcassidy2000/each-problem/commit/749236a799ae035fa37de63d9be00c7f9c57c43a) similarly distinguishes degree-two observer span from actual physical boards. Here exact sample mean cancellation is explained by independent components while the fixed-slice discrepancy has a precise quadratic kernel. No Chan–Pak theorem follows.
