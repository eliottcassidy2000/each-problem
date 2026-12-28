# Transfer 1201 — exact score-observer minimax error and fiber diameter

[Source S207](https://github.com/eliottcassidy2000/math/commit/f3133af3c934a26142be69842e7a74cd761f96e0) proposes a universal Cayley–Dickson diagnostic based on number of items, comparison density, and confidence. None of those quantities alone determines the accuracy of a score-based reconstruction. The following replaces this analogy by an exact decision-theoretic theorem, allowing arbitrary patterns of missing comparisons.

## Setup and theorem

Fix a labeled undirected graph G of M unknown comparisons, and arbitrary reference directions for its edges. All observed comparisons are removed and their known contributions subtracted from the full signed scores. Let B be the incidence matrix (tail +1, head −1) and σ the residual signed scores. Assume the data are consistent: the fiber F={w∈{−1,1}^M:Bw=σ} is nonempty.

Define
C=min {Σ|z_e| : Bz=σ, −1≤z≤1}.
The exact largest Hamming distance between two feasible orientations is M−C. The minimax expected number of wrong unknown comparisons for a predictor allowed randomized output (not required to have the prescribed score) is **(M−C)/2**.

Proof: the directed min-cost flow formulation splits z into two opposing unit-capacity nonnegative arcs of cost one. The incidence matrix is totally unimodular and σ is integral, so an optimum exists with z∈{−1,0,1}^M. Opposite arcs cannot both be used in an optimum. At each vertex σ has parity equal to its degree, because the fiber is assumed feasible. Thus the undirected support of the zero edges has even degree at each vertex. Orient each of its connected components by an Euler tour; call the resulting sign vector u on zero edges. Both completions z+u and z−u lie in F and disagree at exactly M−C edges. Conversely, (w+w′)/2 is an admissible z with cost equal to the number of agreeing edges, proving the diameter formula. An equally weighted distribution on the pair forces any predictor's expected worst-case loss at least (M−C)/2.

For the unrestricted prediction upper bound, the flow LP dual is
C=max_φ [σ·φ−Σ_e (|(Bᵗφ)_e|−1)_+].
Use predicted signs in expectation q_e=clip((Bᵗφ)_e,−1,1) at an optimal dual potential. For every w∈F,
q·w≥σ·φ−Σ(|(Bᵗφ)_e|−1)_+=C,
so expected loss (M−q·w)/2≤(M−C)/2.

**Feasible prediction caveat:** the preceding clipped q need not itself satisfy Bq=σ. A possible route to a feasible predictor with the same guarantee is to maximize the minimum of x·w over x∈conv F. By the finite minimax theorem and symmetry of the dot product, this value is min_{y∈conv F} max_{x∈conv F} x·y. For each y∈conv F, choose x=y to obtain ||y||²; this alone does not imply C. Instead use the following stronger direct argument: for an integral optimum z, the optimal flow complementary slackness gives a dual potential with z_e≠0 only where the clipped q_e equals z_e, and z_e=0 only where |(Bᵗφ)_e|≤1. On the zero-edge Eulerian graph, q_e is then a gradient, so for its Eulerian orientation u, q·u=0. To see whether the feasible and unrestricted games agree in general, one still needs a feasible predictor satisfying x·w≥C for all w. This note therefore claims the minimax equality only for unrestricted randomized predictions. The diameter theorem and unrestricted error are exact; the feasible constraint is a separate open test here.

## Consequences

- If σ=0, the entire unobserved graph is Eulerian, and no score-only strategy beats 50% error on those edges. This includes the complete regular tournament at every odd order. All comparisons can be perfectly measured, yet throwing away everything but scores destroys the named orientation.
- At even order n=2m with complete graph and nearly regular signed scores ±1, C=m: total positive divergence m is a lower bound, and a matching from high to low realizes it. The minimax number of errors is n(n−2)/4, and diameter n(n−2)/2. At order 100 the error rate on unknown comparisons can be 49/99, not 5.7%.
- If the unknown comparison graph is a forest, its incidence columns are independent and every assignment consistent with scores is unique. For comparison graphs of equal size and identical density, the presence and location of cycles therefore matters; no universal CD level can be inferred from density alone.
- Every deterministic feasible estimate on a balanced fiber has its converse as a feasible adversary, hence worst-case M errors rather than M/2.

## Exact replay

Enumerated every graph on n=2,3,4,5 labeled vertices, grouping all its sign orientations by residual divergence. Independently enumerated all ternary z on its edges and compared M−min||z||₁ to the largest pair distance. Number of graph/fiber checks 3,26,624,39744; pair checks 0,1,135,38973. No failures. This is a proof by flow integrality, not extrapolation from the finite bank.

```js
for(let n=2;n<=5;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let m=0;m<1<<E.length;m++){
  let e=E.filter((_,i)=>m>>i&1),K=e.length,mp=new Map,mins=new Map;
  function tup(z){let d=Array(n).fill(0);for(let k=0;k<K;k++){let[i,j]=e[k];d[i]+=z[k];d[j]-=z[k]}return d.join(",")}
  for(let b=0;b<1<<K;b++){let x=tup(e.map((_,i)=>b>>i&1?1:-1));if(!mp.has(x))mp.set(x,[]);mp.get(x).push(b)}
  for(let v=0;v<3**K;v++){let t=v,z=[],cost=0;for(let i=0;i<K;i++){let a=t%3-1;t=Math.floor(t/3);z.push(a);cost+=Math.abs(a)}
   let x=tup(z);if(mp.has(x)&&(!mins.has(x)||mins.get(x)>cost))mins.set(x,cost)}
  for(let[x,bs]of mp){let mx=0;for(let i=0;i<bs.length;i++)for(let j=0;j<i;j++){let t=bs[i]^bs[j],d=0;while(t){t&=t-1;d++}mx=Math.max(mx,d)}
   if(mx!==K-mins.get(x))throw Error("diameter")}
 }
}
```

## Archive lenses

[THM-4739's potential and port transportation](https://github.com/eliottcassidy2000/math/commit/894dfee3681f0992f1c1c7f5372793caf4224419) motivates the dual, but the cost is now clipped L1 and the read is physical missing comparisons. [Named ranking compressor S20fz](https://github.com/eliottcassidy2000/math/commit/91bae441cf210ab6b733d162a6f2c3cf14c7aea5) should distinguish score sorting from a guaranteed Hamilton ordering; the former is not automatically the latter. [S191 hypercube score projection](https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f) motivates taking a literal labeled fiber rather than passing to average spectral mass. The exact diameter is a separate loss measure. No claim about neural networks, proteins, compression of a natural stochastic data set, or Hurwitz theorem follows.
