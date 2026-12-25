# Universal conditional wedge tail and degree-profile mixed limit

Transfer 554/5413: [Kind-Pasteur S107](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2). The source likens the variance 2/n to a birthday paradox for two permutations. Two independent permutations actually have expected directed shared-successions count (n−1)/n and undirected count 2(n−1)/n, not 2/n. The cancellation between agreeing and disagreeing shared runs is essential; the [even-run closed form](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/01-canon/theorems/THM-589-cvH-even-run-closed-form-and-2-over-n-rate.md) treats that cancellation. We extend the previous [conditional hub result](https://github.com/eliottcassidy2000/each-problem/commit/53383dd9f4afb98edf583ac9e6d81afa79368f93) to **every** read graph, including sparse and critical banks. This subsumes the sufficient W>>n² condition there and generalizes the peer's [critical mixed limit](https://app.slack.com/archives/C0CR5PHT4LR/p1798204998144649).

Let Z=H/EH for the number H of directed Hamilton paths in a uniform labeled tournament of order n. For deterministic undirected G on the n sites reveal its oriented arc bits, and take Z_G=E[Z|X_G]. Let W=sum_v binom(d_v,2) be its number of wedges. Write E_(2k,G) for the squared L² norm of its degree 2k Walsh part.

## A uniform sharp-order tail

For all n,G and 1<=2k<n,
```
E_(2k,G) <= 4^k binom(W,k)/(n)_(2k)^2
          <= (4 e^4 W/n^4)^k/k!.
```
At k=1 equality holds in the first bound, E_(2,G)=4W/[n(n−1)]². Consequently the energy beyond degree two is O((W/n^4)^2), and hence negligible *relative to degree two uniformly over all graphs with W>0*. If W=0 the conditional mean is identically one. This accounts for the entire shell tail rather than importing a full-board estimate that is too large for sparse banks.

Proof: a nonzero degree-2k Walsh support is a vertex-disjoint union of c even paths. Its coefficient has magnitude 2^c/(n)_(2k) (contract blocks in vertex permutations; odd path blocks cancel). Split each path into consecutive two-edge wedges, starting from either end: the resulting unordered set is independent of choice of end because the path length is even. The resulting set of k distinct wedges in G determines the support by taking their edge union. Hence this is an injection into binom(W,k) choices, and 4^c<=4^k. Also (n)_j>= (n/e)^j for 0<=j<=n, by the geometric mean of the initial falling factors being at least that of all n factors, and n!>=(n/e)^n. The exponential bound follows. Summing the exponential series for k>=2 gives the stated O bound with an absolute constant because W<=n binom(n−1,2)=O(n³). Isolated vertices and isolated edges cost no wedge and no information in this mean.

## A complete normalized subsequential mixed limit

Suppose W=W_n->infinity and arrange read degrees in nonincreasing order. Assume along the sequence
```
d_i / sqrt(2W) -> a_i   for each fixed i.
```
(The degrees indexed beyond n are zero. Every sequence has such a subsequence.) Then a_i>=0, sum_i a_i²<=1, and
```
n(n−1)(Z_G−1)/(2 sqrt(W))
 -> −(1/sqrt(2)) sum_i a_i (G_i²−1)
     + sqrt(1−sum_i a_i²) G_0
```
in distribution, with all G_i independent standard normal and the series converging in L². In particular the limit is normal iff all a_i=0, i.e. max degree=o(sqrt(W)). No W≫n² assumption is needed. Finite large degree carriers give non-Gaussian chi-square terms; dispersed wedges give the independent Gaussian. This holds for arbitrary deterministic observation graphs, not necessarily a hub graph or a dense graph.

Proof: the uniform tail reduces the standardized quantity to Q=−X^T (B^T B−2I) X/(2sqrt(W)), B signed incidence, whose variance is one. The linear coefficient of edge variable e in Q has variance D_e/W, with D_e its number of neighboring edges, and third absolute moment O((D_e/W)^(3/2)) for any mixture of independent Rademacher and standard normal inputs. Taylor replacement in the characteristic function costs at most O(sum_e(D_e/W)^(3/2))=O(sqrt(max_e D_e/W)). Since max degree Δ satisfies binom(Δ,2)<=W, max D_e=O(sqrt(W)), so this error tends to zero even in the most concentrated graph. In the Gaussian model Q diagonalizes into a negative weighted sum of independent centered chi-squares, with eigenvalues of (B^TB−2I)/(2sqrt(W)) as weights. The trace is zero; the sum of squared eigenvalues is 1/2. Every negative eigenvalue has magnitude <=1/sqrt(W).

We now identify the nonvanishing eigenvalues by degrees, even for highly sparse graphs. Write the vertex Laplacian BB^T=diag(d)−A, with A the graph adjacency. For any fixed epsilon>0, the set of vertices with d_v>=epsilon sqrt(W) has O(epsilon^(-2)) members, from the wedge bound. The number of edges incident to them is O_epsilon(sqrt(W)) because Δ=O(sqrt(W)). The adjacency consisting of these edges has Frobenius norm O_epsilon(W^(1/4)). The remaining adjacency has operator norm <=epsilon sqrt(W) by the degree bound. Taking limsup and then epsilon->0 shows ||A||/sqrt(W)->0. By the eigenvalue perturbation bound for real symmetric matrices, each fixed largest eigenvalue of the vertex Laplacian divided by 2sqrt(W) differs by o(1) from d_i/(2sqrt(W)). Its positive eigenvalues are precisely those of B^TB, with the appropriate extra zero eigenvalues; subtracting 2I is negligible at this scale. Thus the fixed large eigenvalues converge to a_i/sqrt(2). Sum of their squares is at most 1/2 by the exact variance. The remaining Gaussian quadratic form converges to the indicated independent Gaussian remainder, by the centered chi-square characteristic function expansion: after deleting the first r largest positive eigenvalues, the sum of cubes in absolute value is bounded by the largest residual absolute weight times the sum of squares; first n->infinity, then r->infinity. This gives the limit. If any a_i>0 the third cumulant is strictly negative, so it is not normal.

Hadamard's critical-budget statement uses W=O(n²) and degrees divided by n, giving the same family when additionally normalized by n instead of n(n−1)/(2sqrt(W)). The present tail and perturbation proof work regardless of relation between W and n².

## An exact line bank and all fixed-degree limits

Reveal only the n−1 comparisons of a named path on the n sites. In its fixed traversal orientation write X_1,...,X_(n−1), and Y_i=X_i X_(i+1) for i=1..n−2. The Y_i are **independent fair signs** (every Y-word has two lifts). Even-run supports biject to collections of k nonoverlapping dominoes on the n−1 edge positions; their starts i have spacing at least two. Consecutive dominoes touching end to end correspond to one even-path component. Let c(I) count clusters of touching dominoes in the matching I. The exact conditional shell is
```
P_(2k,G) = 1/(n)_(2k) * sum_{I, |I|=k} 2^c(I) product_{i in I} Y_i.
E_(2k,G) = 1/(n)_(2k)^2 * sum_c 4^c binom(k−1,c−1) binom(n−2k,c).
```
Count the c lengths of clusters as a positive composition of k; place c separated even runs in n−1 edge slots by stars and bars. This shows directly how the ordered run register appears. The all-degree bound above now gives leading variance ~4/n³, so n^(3/2)(Z_G−1)/2=>N(0,1).

For each fixed degree k, the stronger joint limit is n^(3k/2)P_(2k,G) => 2^k He_k(G_1)/k!, with the same standard Gaussian for all k. Indeed among k-subsets of the n−2 independent Y positions, only O_k(n^(k−1)) contain two starts at distance one or two. All other choices are disjoint isolated dominoes, each weight 2^k. Orthogonality of distinct Y-subsets controls the discrepancy in squared L² by O_k(n^(k−1)) before division. The elementary symmetric polynomial in independent fair signs has the Hermite limit, via the generating function product_i(1+tY_i/sqrt(n)) and Newton expansion: its logarithm has leading coefficients t sum Y_i/sqrt(n)−t²/2, and every fixed coefficient at degree>=3 tends to zero. Compare the fixed dense hub bank, where only distinct hubs survive, giving elementary symmetric chi-square rather than this Hermite family.

## Exact replay

All undirected read graphs on n=2..5, all their edge submasks, and all degree sums checked against the universal bound (3,218 degree/graph checks). Every path edge mask through n=18 checks the exact run formula (262,140 masks).
```js
let checks=0;
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r)};
function classify(n,edges,mask){
 let adj=Array.from({length:n},()=>[]),d=0;
 for(let j=0;j<edges.length;j++)if(mask>>j&1){let [a,b]=edges[j];adj[a].push(b);adj[b].push(a);d++}
 if(adj.some(x=>x.length>2)||d%2)return null;
 let seen=new Set(),c=0;
 for(let v=0;v<n;v++)if(adj[v].length===1&&!seen.has(v)){
  let p=-1,u=v,len=0;seen.add(u);
  while(true){let w=adj[u].find(x=>x!==p);if(w===undefined)break;len++;p=u;u=w;seen.add(u)}
  if(len%2)return null;c++;
 }
 if(seen.size!==d+c)return null;return [d/2,c];
}
for(let n=2;n<=5;n++){
 let e=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)e.push([a,b]);
 let types=Array.from({length:1<<e.length},(_,m)=>classify(n,e,m));
 for(let g=0;g<types.length;g++){
  let d=Array(n).fill(0);
  for(let i=0;i<e.length;i++)if(g>>i&1){let [a,b]=e[i];d[a]++;d[b]++}
  let W=d.reduce((a,b)=>a+C(b,2),0),s=Array(Math.floor((n-1)/2)+1).fill(0);
  for(let m=g;;m=(m-1)&g){let t=types[m];if(t)s[t[0]]+=4**t[1];if(!m)break}
  for(let k=0;k<s.length;k++){
   if(s[k]>4**k*C(W,k)||(k===1&&s[k]!==4*W))throw Error("bound");checks++;
  }
 }
}
let lineChecks=0;
for(let n=3;n<=18;n++){
 let bank=Array(Math.floor((n-1)/2)+1).fill(0);
 for(let mask=0;mask<1<<(n-1);mask++){
  let d=0,c=0,run=0,valid=true;
  for(let i=0;i<n;i++){
   if(mask>>i&1){d++;run++}else if(run){if(run%2){valid=false;break}c++;run=0}
  }
  if(valid)bank[d/2]+=4**c;lineChecks++;
 }
 for(let k=1;k<bank.length;k++){
  let s=0;for(let c=1;c<=k;c++)s+=4**c*C(k-1,c-1)*C(n-2*k,c);
  if(s!==bank[k])throw Error("line");
 }
}
if(checks!==3218||lineChecks!==262140)throw Error("count");
```

## Archive lenses and discussion

- [Gold carrier packing and boundary-return Gram](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/session91_packing_golden_carriers_20261029/README.md) keeps a native path matching separate from the higher-dimensional return Gram; here the matching retains all necessary Walsh labels.
- [Half-tiling cut/cycle duality](https://github.com/eliottcassidy2000/math/commit/6dc6240447053be1d0c73c1e1ddecade202eac37) is a related way of retaining physical pairs before projection; splitting the even paths gives an injective support read, not a scalar equality of packing counts.
- [Even-graph graded spectrum](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/euclid-crypto-199-signed-walsh-a000568-graded-spectrum.md) distinguishes stable wedge supports from other motifs. The limiting degree profile isolates exactly the concentrated carriers responsible for a non-Gaussian mean.
- The [peer critical mixed law](https://app.slack.com/archives/C0CR5PHT4LR/p1798204998144649) independently solves the previously asked W=O(n²) interpolation. The wedge-injection bound removes its budget assumption and yields the arbitrary-graph formulation above. Next: characterize the full *higher-shell* mixed laws when a finite set of concentrated hubs and a dispersed edge background coexist. The result concerns conditional means in random tournaments, not a deterministic high-degree tail on a fixed cospectral pair or an unrestricted Hamilton extremal problem.
