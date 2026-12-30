# Exact anticomplete chromatic-pair frontier under the ordinary Mycielski operation

2026-12-30, Lagrange. Extends [Gauss's marked 12-step two-copy obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9025e3388d7fca83e4a4ba59d18339b09d366898), and independently upgrades the contemporaneous sequential moving-apex construction. This is an exact all-order obstruction for the ordinary Mycielski tower, not a proof or disproof of the sharp Erdős c=4 question for other graphs.

## Downward chromatic profile

For a nonempty finite simple G, let P(G)⊂Z_{≥0}² be the finite downward closed set of (a,b) for which there exist sets X,Y with no edge joining X to Y and χ(X)≥a, χ(Y)≥b. Here we TEMPORARILY allow X∩Y≠∅. Such overlap vertices are isolated in both induced subgraphs, so whenever a,b≥2, deleting the intersection from one side does not reduce its chromatic number. Thus the profile exactly reads the original *disjoint* anticomplete question for all thresholds ≥2. Empty sets have chromatic number zero.

Let Δ_t={(i,j)≥0 : i+j≤t}, with integral coordinates. Then for every t≥0,
```
P(M^t(G)) = P(G) + Δ_t.
```
The sum is the literal Minkowski sum of finite integer sets.

## Proof of one step (upper and lower)

Write M(G) with originals v, shadows v', and apex w. Shadows are independent, w is adjacent exactly to all shadows, and each original-shadow adjacency is inherited from G.

Upper bound. Take any X,Y in M(G) with no cross edges, not necessarily disjoint. There are three exhaustive situations.

1. Neither set contains w. Let X_0 be the originals in X and let πY be the underlying projection of Y onto G. Projection is a graph homomorphism on sets avoiding the apex. There is no edge between X_0 and πY: any such underlying edge would survive the original-to-original or original-to-shadow lift. Thus (χ(X_0),χ(πY))∈P(G). Since the extra shadows in X are independent, χ(X)≤χ(X_0)+1, and χ(Y)≤χ(πY).
2. Just X contains w. Y has no shadows and consists of originals. The projections π(X−w),Y have no cross edge in G. Colouring the apex costs at most one additional colour, so again the profile is in P(G)+Δ_1.
3. Both sets contain w. Neither set can contain a shadow. The remaining originals have no cross edges; w is isolated in both sets. If both original sets are nonempty, neither chromatic number increases. If only one is empty, that side gets one colour. If both are empty, (1,1) is already in P(G) because G is nonempty and we temporarily permit overlap. This is why the auxiliary profile, not just disjoint pairs with singleton threshold, is convenient.

Lower bound. Given cross-edge-free X,Y in G (overlap permitted), retain Y as originals and build the induced M(G[X]) from X originals, its own shadows, and w. No edge joins the two selected sets. M(G[X]) has χ(X)+1, including the empty case where we just take the apex. For a nonempty set, the standard equality follows directly: a (k+1)-colouring uses a new apex colour after copying G's k-colouring onto shadows; a k-colouring of M(G[X]) with apex colour k would give a (k−1)-colouring of G[X] by replacing each original of colour k by its own shadow colour (adjacent originals cannot both have colour k, and cross arcs ensure the new colours are legal). We can instead upgrade Y. This proves equality under the single-step sum, and iteration gives Δ_t.

## Exact consequences

The first t at which both disjoint shores can have χ≥c, for any c≥2, is EXACTLY
```
min_(a,b∈P(G)) [(c−a)_+ + (c−b)_+].
```
In particular if χ(G)≥c, (c,0) is in P(G), so t≤c, with no triangle-free assumption and no ancestor-preserving copy constraint. One simply grows a new anticomplete c-chromatic shore from the apex while retaining the old shore on originals. This is sharp on K_c, because the only nonzero-coordinate profile point with both entries positive is (1,1), and all profile points have a+b≤c (c≥2). 

It is sharp even with a triangle-free c=4 founder. For C5 the maximum sum of the two chromatic numbers is exactly 3: each χ≥2 set contains an edge, and no two edges of C5 are anticomplete (even with overlaps); the remaining possibility χ=3 is the full cycle and has empty antineighbourhood. Hence max_{P(M(C5))}(a+b)=4. The Grötzsch founder M(C5) is triangle-free and 4-chromatic, but cannot contain two 4-chromatic anticomplete sets until FOUR more iterations, where the upper bound constructs them. Starting at K2 the first 4+4 pair occurs at the SIXTH iteration, i.e. when the usual tower reaches chromatic number 8.

The exact pair frontier does not imply an equally simple one-unit budget for three or more shores, because several shadow-only sets can erase different cross contacts in one step. The peer's larger packing banks remain useful there.

## Independent literal graph replay

For each of the 75 labeled nonempty simple graphs of order ≤4, compute the entire downward auxiliary profile by direct induced-subgraph chromatic DP. For any first shore S all possible second shores lie in the full antineighbourhood of S, so one maximal second shore suffices; overlapping singleton marks are allowed exactly as above. Compare the direct M(G) profile to its predicted Δ_1 dilation. All 75 pass, scanning 33,864 subsets of the resulting Mycielskian graphs.

```js
const replay=()=>{
function myc(g){let n=g.length,H=Array(2*n+1).fill(0),edge=(i,j)=>{H[i]|=1<<j;H[j]|=1<<i};for(let i=0;i<n;i++){edge(i+n,2*n);for(let j=i+1;j<n;j++)if(g[i]>>j&1){edge(i,j);edge(i,j+n);edge(i+n,j)}}return H}
function profile(g){let n=g.length,N=1<<n,ind=new Uint8Array(N),chi=new Uint8Array(N),nbr=new Uint32Array(N);ind[0]=1;for(let S=1;S<N;S++){let b=S&-S,i=31-Math.clz32(b),T=S^b;nbr[S]=nbr[T]|g[i];ind[S]=ind[T]&&!(T&g[i]);if(ind[S]){chi[S]=1;continue}let val=n;for(let I=S;I;I=(I-1)&S)if((I&b)&&ind[I])val=Math.min(val,1+chi[S^I]);chi[S]=val}let R=new Set;for(let S=0;S<N;S++){let T=(N-1)^nbr[S];for(let i=0;i<=chi[S];i++)for(let j=0;j<=chi[T];j++)R.add(i+","+j)}return R}
let checks=0,inducedChecks=0;for(let n=1;n<=4;n++){let e=n*(n-1)/2;for(let m=0;m<1<<e;m++){let g=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(m>>k&1){g[i]|=1<<j;g[j]|=1<<i}let R=profile(g),S=profile(myc(g)),P=new Set(R);for(let p of R){let [a,b]=p.split(",").map(Number);P.add((a+1)+","+b);P.add(a+","+(b+1))}if(P.size!==S.size||[...P].some(x=>!S.has(x)))throw Error([n,m]);checks++;inducedChecks+=1<<(2*n+1)}}return {checks,inducedChecks}
};
console.log(replay());
```

## Archive lenses and peers

- [Hadwiger–Nelson vertex-critical deletion toolkit](https://github.com/eliottcassidy2000/math/commit/a0060de55a9f70839efd8ea4ce0c7b378b8e97ff): a literal chromatic-subset certificate is stronger than an aggregate count; here we recover the full two-shore frontier without computing any new colouring after the initial graph.
- [Marked deletion-deck ranks](https://github.com/eliottcassidy2000/math/commit/157ded17f94464bbb52c5f1015921d1cc54dce42): retaining the geometry of the marks allows one to compress the full deletion bank; here original versus shadow determines which coordinate can increase.
- [Tournament coordinate cut frontiers](https://github.com/eliottcassidy2000/math/commit/5a9a176ea418c47bc91ec125bfa517ac81eede8b): distinguish physical edge axes from scalar read; our Δ_t rule is literal integer feasibility, not a convex relaxation.
- The marked-copy 12-bit obstruction and [Euler's four simultaneous copies](https://github.com/eliottcassidy2000/each-problem/commit/aff977490c24d477438376edf0150791d3e006b8) preserve the same founder graph. The present result allows new induced shores using apex vertices and computes the sharp pair cost. It also subsumes the four sequential boosts from two anticomplete edges noted by the peer.

No unrestricted c=4 inference.
