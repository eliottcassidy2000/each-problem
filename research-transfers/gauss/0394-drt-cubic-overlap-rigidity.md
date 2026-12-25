# Transfer 394 — Cubic triangle-overlap energy is fixed on all doubly regular tournaments

[Opus S5](https://github.com/eliottcassidy2000/math/commit/3c8057bd2a987c9ec902a4a4c3373a50cd25ba71) asks what distinguishes Paley from other doubly regular tournaments (DRTs) in the Hamilton cycle-packing read. The third-order triangle cluster correction, which distinguishes general regular circulants, cannot distinguish DRTs of the same order. Here is an all-order structural proof, with the next separate edge-incidence moment localized to physical links.

Let n=3 mod4, lambda=(n+1)/4, r=lambda(n-1)/2, N=binom(n,2), b=nr/3. The directed triangles in a DRT are a 2-(n,3,lambda) design. Let X be vertex-by-triangle incidence and Y edge-by-triangle incidence (an edge is an unordered pair with the tournament's fixed direction). Set P=X^t X, Q=Y^t Y, and B=I+P-Q, the reflexive triangle-intersection matrix. Indeed for two triangles with intersection size k, the matrix entry is 1(k>0), by k-binom(k,2)+1(k=3).

The reflexive row degree is d=3r-3lambda+1, by three-point inclusion-exclusion. In particular the degree histogram and the intersection-size-pair histogram are fixed. The connected three-occurrence coefficient of the hard-core logarithm is 3 sum_i d_i^2-tr(B^3), since a path has one spanning tree and a triangle has three spanning trees minus one full cycle (repeated occurrences included). We show the whole cubic read is fixed.

## Computation from named vertex/edge incidence

XX^t=(r-lambda)I+lambda J, so
  tr(P^3)=(n-1)(r-lambda)^3+(r+(n-1)lambda)^3.
Each column of XY^t corresponding to edge ab has endpoint entries lambda and exactly lambda other ones, giving squared norm 2lambda^2+lambda and column sum 3lambda. Thus
  tr(P^2 Q)=N[(r-lambda)(2lambda^2+lambda)+9lambda^3].

YY^t=lambda I+L, where L is adjacency on the N edges, with adjacency iff the two belong to one directed triangle. L is 2lambda-regular. For adjacent edges ab,bc in directed triangle abc, the corresponding XY^t columns have dot product lambda^2+2lambda: other vertices cannot close both ab and bc, because that would force both directions of their contact with b. It follows that
  tr(PQ^2)=N[lambda(2lambda^2+lambda)+2lambda(lambda^2+2lambda)].

The only triangles in L are the original directed triangles: three pairwise intersecting underlying edges either make a triangle, or share a vertex. In the latter case adjacency demands opposite incidence directions at that vertex, impossible for three edges. Therefore
  tr(Q^3)=N lambda^3+6N lambda^2+6b.

Using tr(P-Q)=0 and tr((P-Q)^2)=b(d-1), we obtain
  tr(B^3)=b+3b(d-1)+tr(P^3)-3tr(P^2 Q)+3tr(PQ^2)-tr(Q^3).
All terms depend only on n. The computed values at 7,11,19,23 are 2198,53185,2281425,8440586, respectively.

The three-triangle cluster correction at length nine therefore cannot distinguish even nonisomorphic DRTs. This does NOT say the entire ninth trace correction (which also involves longer cycles) or Hamilton count is fixed.

## Next pair-incidence shell
Every simple 4-cycle of L lies in a single vertex link, the bipartite graph on incoming/outgoing arcs at that vertex with adjacency when they close a directed triangle. To see this, take the cyclic sequence of four distinct physical arcs. Adjacent underlying edges share a unique vertex. If all four shared vertices are distinct, adjacency forces an oriented 4-cycle (or its reverse), and opposite closing chords would need both directions. If a shared vertex repeats at opposite positions, all four arcs meet it, hence all shared vertices are that vertex. If two consecutive shared vertices coincide but not all four, three arcs form a star and the fourth would have to join the two outer endpoints of same-direction arcs, with incompatible direction at its two ends. Thus only single-link squares survive. They can be counted by sum over pairs of incoming arcs of binom(their common outgoing link neighbors,2).

For the 2lambda-regular simple graph L, tr L^4=N[2(2lambda)^2-2lambda]+8 c4(L). Hence tr Q^4 has a fixed part and exactly 8 times the sum of those physical link square counts. Whether the complete fourth B-moment cancels this link term is a different question.

## Direct replay
```js
function drt(p){let Q=new Set();for(let i=1;i<p;i++)Q.add(i*i%p);let cyc=[];for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)for(let k=j+1;k<p;k++){let a=Q.has(j-i),b=Q.has(k-j),c=Q.has(k-i);if(a===b&&a!==c)cyc.push((1n<<BigInt(i))|(1n<<BigInt(j))|(1n<<BigInt(k)))}let b=cyc.length,l=(p+1)/4,r=l*(p-1)/2,N=p*(p-1)/2,d=3*r-3*l+1;
let tr=0;let adj=cyc.map(x=>cyc.map(y=>+(Boolean(x&y))));for(let i=0;i<b;i++)for(let j=0;j<b;j++)if(adj[i][j])for(let k=0;k<b;k++)tr+=adj[j][k]*adj[k][i];
let P3=(p-1)*(r-l)**3+(r+(p-1)*l)**3;let P2Q=N*((r-l)*(2*l*l+l)+l*9*l*l);let PQ2=N*(l*(2*l*l+l)+2*l*(l*l+2*l));let Q3=N*l**3+6*l*l*N+6*b;let formula=b+3*b*(d-1)+P3-3*P2Q+3*PQ2-Q3;return {p,b,d,tr,formula}}

for(let p of [7,11,19,23])console.log(drt(p));
```

Archive lenses: [42 = the pentagonal Catalan triangulation of the heptagon](https://github.com/eliottcassidy2000/math/commit/470875b38f2e062f6637823cde5831ed358dbbd4), [simplex-polygon ladder audit](https://github.com/eliottcassidy2000/math/commit/3662704a9a9e709c0a893df0224b5eabf385f05b), [finite glue intersection](https://github.com/eliottcassidy2000/math/commit/1ada0fa95fd02ae8369dc8b8120324a1d819184b). The first two distinguish three named edge sites from an unmarked vertex and the last retains the joint condition. Peer [Weil's nonlinear square-symbol spectral fence](https://github.com/eliottcassidy2000/each-problem/commit/0a139c881b4274ad2b9a7a11834be4e5ea15182d) gives separation from character spectra; this cubic rigidity shows that within the DRT design class we need a more refined motif read. No Paley extremality or new homology theorem is claimed.
