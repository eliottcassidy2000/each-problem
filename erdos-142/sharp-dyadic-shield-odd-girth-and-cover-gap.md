# Sharp dyadic shield tariff: LP gap 1+2/D, and real AP-free odd cycles

The [shielded union-blocker repair](https://github.com/eliottcassidy2000/each-problem/commit/467e576e0e54dd51f8aa8964ba4e713caee5b944) admits a multiplicative tariff. As there, let the AP-free insertion set C lie within L of c, let the AP-free exterior B have distances at least DL, with D≥8, and form the union graph G on B. Its vertex covers are precisely the legal old deletions for inserting C.

**A piecewise-linear doubling clock.** For d=|b−c|≥DL write d=2^jDL·u with 1≤u<2. Set g(d)=j+u−1. It is continuous, 1/(DL)-Lipschitz on the actual exterior range, and g(2d)=g(d)+1. An opposite-shore edge changes g by at most 2/D because its magnitudes differ by at most 2L. A same-shore edge has directed change within 1/D of +1 or −1 because the larger magnitude is twice the smaller up to L. In a closed odd walk, the number of opposite-shore steps is even and the signed ideal sum of same-shore steps is odd. There must be at least one same-shore step, so at length ℓ the accumulated error is ≤(2ℓ−1)/D. Thus odd girth is at least (D+1)/2.

Color a vertex by its shore bit plus floor(g(d_b)−θ) mod 2, where θ is uniform mod 1. If an edge is incorrectly colored, subtract its ideal integer increment from the higher-side comparison so that the endpoints differ by at most 2/D in g-coordinate. A boundary lies between those adjusted endpoints. The one immediately above that boundary is within 2/D of it. Removing vertices whose fractional part {g(d_b)−θ} lies in [0,2/D] therefore repairs all edges at once. Crucially this is a *one-sided* seam band, removing each vertex with probability 2/D rather than paying on both sides.

**Weighted cover.** Choose a half-integral optimum of the vertex-cover LP (the usual half-integrality proof: in an extreme point, the tight equations between strictly fractional variables give connected components, and any bipartite component would permit an alternating perturbation; an odd tight cycle forces every value in its component to 1/2). Include the 1-vertices and exclude the 0-vertices, which have no neighbors outside the 1-set. In the remaining half-set, delete seam vertices of total weight at most (2/D) of its weight by averaging. The surviving graph is bipartite, so the lighter side in each component costs at most half the surviving weight. The total is at most LP + weight(seam)/2 ≤ (1+2/D)LP. For rational data the clock and its breakpoints have rational formulas, so a finite phase sweep and weighted bipartite min-cut give the bound deterministically.

**Sharp physical families.** For each k choose independent rational coordinates z near 0, x_odd near −1 and x_even near +1, all in [−1,1], with C={z,x_1,…,x_(2k)}. Put S_i=Σ_(r≤i)(x_(2r)−x_(2r−1)), b=z+2S_k, p_i=b+2S_i for 0≤i≤k, n_i=2x_(2i−1)−p_(i−1) for 1≤i≤k. Take B to be the p_i and n_i. The mandatory opposite-shore contacts give the path p_0,n_1,p_1,…,n_k,p_k; the sole mandatory same-shore edge is p_k=2p_0−z. In fact these are the only identities. For a midpoint contact p_t+n_i=2x_j, the prefix difference S_t−S_(i−1) has to vanish or consist just of the i-th paired difference, giving t=i−1 or i. Its z-coefficient also rules out z as midpoint. For a same-shore completion 2u−v, the z-coefficient rules out all x_j and the negative shore, while S_k+2S_i−S_j=0 forces i=0,j=k. No old AP is forced: opposite shore signs of the z-coefficient force every such identity to be on a single shore; within either shore the largest index in a triple has an independent prefix variable absent from the other two (after removing the common ±b). No new AP is forced either, since its coordinates are independent. Avoid the finitely many remaining rational hyperplanes. Scaling to integers preserves the graph and shield ratio.

Choose the rational coordinates within O(k⁻²) of the given centers, but inside [−1,1]. The distances satisfy D=4k+O(1/k), with L=1 before scaling. The union graph is exactly C_(2k+1); the ratio of its integral and fractional cover weights for unit weights is 1+1/(2k+1). Thus both the odd-girth order and the leading constant 2 in the LP tariff are sharp. These are prescribed physical batches, not near-maximal extremizers.

Exact explicit integer selections (1,680 cycle vertices checked):
~~~javascript
function test(k){
const B=64n,L=B**BigInt(3*k+10),Q=L-2n*B**BigInt(2*k),C=[1n];
for(let i=1;i<=2*k;i++)C.push((i%2?-Q:Q)+B**BigInt(i));
let S=[0n];for(let i=1;i<=k;i++)S.push(S.at(-1)+C[2*i]-C[2*i-1]);let b=1n+2n*S[k];
let old=S.map(s=>b+2n*s);for(let i=1;i<=k;i++)old.push(2n*C[2*i-1]-b-2n*S[i-1]);
let A=old.map(()=>0), edges=0;for(const T of [old,C]){
 const t=new Set(T);if(t.size!==T.length)throw Error("duplicate");for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){let z=T[i]+T[j];if(z%2n===0n&&t.has(z/2n))throw Error("AP")}
}const Cset=new Set(C);
for(let i=0;i<old.length;i++)for(let j=i+1;j<old.length;j++){let x=old[i],y=old[j];if(Cset.has(2n*x-y)||Cset.has(2n*y-x)||((x+y)%2n===0n&&Cset.has((x+y)/2n))){A[i]++;A[j]++;edges++}}
if(edges!==2*k+1||A.some(d=>d!==2))throw Error("not cycle");const d=old.map(v=>v<0n?-v:v).reduce((a,b)=>a<b?a:b);if(d<=(4n*BigInt(k)-1n)*L)throw Error("shield");
return edges;
}
if (Array.from({length:40},(_,i)=>test(i+1)).reduce((a,b)=>a+b,0)!==1680)
  throw Error("replay");
~~~
