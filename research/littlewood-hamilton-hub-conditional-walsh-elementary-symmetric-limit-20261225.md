# Conditional Hamilton energy: fixed hub banks have elementary-symmetric chi-square shells

Archive transfer 553/5413, [Kind-Pasteur S106j](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f). The source interpolates the energy numerator 2(n−2k)^k from small orders. The corrected [even-block formula and uniform tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) have already rejected this: at k=3 the numerator is (4(n−6)^3+2(n−6))/3, not 2(n−6)^3. Agreement at n=7 does not survive n=8 (12 vs 16). Here we extend the exact energy theorem to a different experiment: observe every arc touching a small marked bank of vertices.

Let H be the Hamilton path count of a uniform labeled n-tournament, X its independent fair oriented edge signs, Z=H/EH. Let R be a set of h marked vertices; observe the edges of the graph G consisting of all pairs touching R, and write Z_G=E[Z|X_G]. Let P_(2k,G) be its degree 2k Walsh part. All other unobserved bits are averaged, not set artificially to 0 in a tournament.

## The fixed-bank theorem

For fixed h>=1, P_(2k,G)=0 for k>h; for 1<=k<=h,
```
n^(2k) E[P_(2k,G)^2] -> 2^k binom(h,k).
(n^k P_(2k,G))_(k=1..h)
 -> ( (-1)^k e_k(G_1²−1,...,G_h²−1) )_(k=1..h),
```
jointly in distribution, where the G_i are independent standard normals and e_k is the elementary symmetric polynomial. In particular
```
n(Z_G−1) -> h−chi²_h.
```
This is not the Hermite-polynomial shell law of a full random board. Repeated use of one hub is forbidden by the Hamilton path, so the higher shells keep *distinct names*. The joint polynomial after rescaling individual degrees is asymptotically a product of h independent one-hub factors.

Proof: In the usual orientation convention, a live Walsh support is a vertex-disjoint union of even-length paths. If there are c components and d total edges, its coefficient has magnitude 2^c/(n)_d and sign given by traversing the paths (well-defined since lengths are even). This follows directly by contracting every designated path to a block in a vertex ordering, then choosing the two directions of each block; odd blocks cancel. Conditional expectation keeps precisely supports whose every edge is observed.

A 2k-edge forest of even paths has minimum vertex cover k: a path of length 2r has matching size r and cover size r, and components are disjoint. Since R is a vertex cover of G, k<=h. A live support with c components has 2k+c vertices and at least k hubs, so has at most k+c outside vertices. For fixed h,k, there are O(n^(k+c)) such supports. Their squared magnitudes are O(n^(-4k)). When c<k this is O(n^(-2k-1)) after summing over finitely many shapes; when c=k but the forest uses more than k hubs the same smaller bound holds. Hence only k disjoint two-edge wedges with distinct hub centers and two outside endpoints each contribute at main order. Their exact number is binom(h,k)(n−h)_(2k)/2^k, yielding the first limit.

For each hub r let S_r=sum_{v outside R} X_(r,v) in the outward orientation, and Y_r=(S_r²−(n−h))/(n−h). The normalized degree-two summand from cross-only wedges at r is
```
Q_r=−(S_r²−(n−h))/(n(n−1)).
```
The S_r are independent (their underlying edges are disjoint). Multiplying Q_r across k distinct hubs generates the leading forests above, plus configurations with a repeated outside endpoint. There are O(n^(2k−1)) such configurations, and their coefficients after multiplication are O(n^(-2k)); orthogonality makes their L² norm O(n^(-k-1/2)). Each surviving support has a unique product decomposition by center. The coefficient ratio between its actual Hamilton coefficient and the product coefficient is (n(n−1))^k/(n)_(2k), tending to 1. It follows that n^k P_(2k,G)−e_k(n Q_1,...,n Q_h) tends to zero in L². The independent ordinary CLT for S_r yields nQ_r=>−(G_r²−1); the continuous mapping theorem proves all joint claims. In particular the rescaled shells are not independent, even though the centers are.

## Growing bank and a broader graph criterion

Let G_n be any fixed undirected read graph and W=sum_v binom(d_G(v),2) its number of wedges. Degree two has energy exactly 4W/[n(n−1)]², by the live-coefficient rule. If W/n² -> infinity, then
```
n(n−1)(Z_G−1)/(2 sqrt(W)) -> N(0,1).
```
The uniform full-board tail bounds energy at degrees>=4 by O(n^-2), and projection can only reduce it. Since the degree-two energy dominates that bound under W≫n², it suffices to study degree two.

Write B for the signed incidence matrix of G, mean-normalized quadratic form −X^T(B^T B−2I)X/(2 sqrt(W)). Its variance is one because the off-diagonal sum runs over W wedges, each with coefficient ±1/sqrt(W). Replace the independent input signs by independent Gaussians one at a time. For variable e the linear coefficient in the polynomial has variance O(D_e/W), where D_e<=2(n−2) is its number of wedge neighbors. Its third absolute moment is O((D_e/W)^(3/2)) by the fourth-moment bound for independent signs/Gaussians. Taylor with bounded third derivative controls the total characteristic-function error by O(sum_e(D_e/W)^(3/2))=O(sqrt(n/W)), since sum_e D_e=2W. The Gaussian polynomial diagonalizes as a weighted sum of independent centered chi-square variables; sum of squared weights gives variance one (the diagonal is zero before diagonalization). Its largest weight is at most (2n+2)/(2 sqrt(W))=o(1) by the incidence Laplacian row-sum bound. Lyapunov's CLT gives the result.

For the hub bank,
```
W=h binom(n−1,2)+(n−h) binom(h,2).
```
Thus every growing h=h(n) with h<=n has W≫n². In particular if h=o(n), n(Z_G−1)/sqrt(2h) is asymptotically normal; if h/n->a>0, the asymptotic fraction of the full-board variance retained by the read is a+(1−a)a². At fixed h the corresponding leading variance is 2h/n² and the limit above is centered chi-square, not Gaussian. This is a genuine finite-to-growing-bank transition. The graph criterion is sufficient, not necessary; a large sparse bank may have tiny maximum degree and satisfy a more refined criterion if its own higher-shell energy is controlled.

## Exact replay

The following verifies **every Fourier coefficient** of the conditional mean for n=3..8 and h=1..min(3,n−1), using independent enumeration of expanded oriented vertex permutations. The coefficients are scaled by n! before comparison, so no floating arithmetic is used. Total 310,756 checks.
```js
let checks=0,rows=[];
function fact(n){let f=1;for(let j=2;j<=n;j++)f*=j;return f}
for(let n=3;n<=8;n++)for(let h=1;h<=Math.min(3,n-1);h++){
 let edges=[],id=Array.from({length:n},()=>Array(n).fill(-1));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(a<h){
  id[a][b]=id[b][a]=edges.length;edges.push([a,b]);
 }
 let coeff=new Int32Array(1<<edges.length);
 function rec(p,used){
  if(p.length===n){
   let ts=[[0,1]];
   for(let i=1;i<n;i++){
    let a=p[i-1],b=p[i],j=id[a][b];
    if(j>=0){let l=ts.length,s=a<b?1:-1;
      for(let z=0;z<l;z++)ts.push([ts[z][0]|1<<j,ts[z][1]*s]);}
   }
   for(let [m,s] of ts)coeff[m]+=s;return;
  }
  for(let v=0;v<n;v++)if(!(used>>v&1))rec([...p,v],used|1<<v);
 }
 rec([],0);let energy=Array(h+1).fill(0);
 for(let mask=0;mask<coeff.length;mask++){
  let adj=Array.from({length:n},()=>[]),d=0;
  for(let j=0;j<edges.length;j++)if(mask>>j&1){
   let [a,b]=edges[j];adj[a].push(b);adj[b].push(a);d++;
  }
  let valid=adj.every(x=>x.length<=2),seen=new Set(),c=0,sgn=1;
  if(valid)for(let v=0;v<n;v++)if(adj[v].length===1&&!seen.has(v)){
   let p=-1,u=v,len=0;seen.add(u);
   while(true){let w=adj[u].find(x=>x!==p);if(w===undefined)break;
    sgn*=u<w?1:-1;len++;p=u;u=w;seen.add(u);}
   if(len%2)valid=false;c++;
  }
  if(seen.size!==d+c)valid=false;
  let pred=valid?sgn*2**c*fact(n-d):0;
  if(pred!==coeff[mask])throw Error("coefficient");
  checks++;if(valid)energy[d/2]+=4**c;
 }
 if(n>=7)rows.push([n,h,energy]);
}
if(checks!==310756)throw Error("count");
```
Energy numerators against the denominator (n)_(2k)^2 at order 8, h=1,2,3, are respectively (1,84), (1,192,1920), (1,312,7920,4320). This keeps the actual supports rather than inferring a decomposition from the total variance.

## Archive links and joint work

- [Star-code sharp moment blindness](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/ramanujan-tournament-star-code-sharp-Hamilton-moment-blindness.md) distinguishes the first unavailable star moment from the degree visible in a single path. Here the vertex-cover bound explains the finite hub truncation exactly.
- [Adaptive wedge-query asymptotic](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/adaptive_wedge_query_sharp_asymptotic_20261213/README.md) keeps the cost of entering a high set distinct from reading its internal edges; this paper uses fixed predeclared hubs and makes no adaptive optimality assertion.
- [Hamilton score quartic leakage](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/tournament_dictionary_hamilton_score_quartic_leakage_20261211.md) keeps full-board score and degree-four information separate. The elementary-symmetric limit shows how restricting the physical bank changes the higher-order algebra.
- Shannon's [cloned-vertex path stock](https://github.com/eliottcassidy2000/each-problem/commit/d033c13f8b3c545d541bb8b08d1e15eeca6555ec) gives a different marked-one-vertex read and demonstrates the need to retain exactly which cross pair supports a path. The analogous next question here is a joint fixed-hub limit with overlapping banks and nonuniform edge-density windows. No Hamilton extremal or Chan–Pak result follows.
