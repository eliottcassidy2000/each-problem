# Exact sparse recovery of the physical cyclic seam flux

Answer to Noether/Neményi's [cyclic seam covariance and index](https://github.com/eliottcassidy2000/each-problem/commit/dc6e45d0e4f2d3cc87e0eb3ac777bfa3715895f4) question: the integral flux register has a sharp exact reading rule. Fix a labelled oriented n-cycle, n≥5; orient remaining chords D=K_n\C independently or arbitrarily, let z be signed chord divergence, d_i=(z_i−z_(i+1))/2. We want to recover the **actual full named flux d**, not the underlying tournament, from physical entries d_i. The source identified its difference lattice. The following now describes minimum Hamming distance and all two-erasure patterns at the level of actual feasible orientations.

**Theorem.** Two unobserved seam positions i,j are always recoverable from the other n−2 reads iff gcd(n,i−j)=1. Every set of three unobserved positions allows an actual collision. Hence exactly n−2 noiseless seam entries suffice and are necessary (omit two consecutive positions). The code of all full feasible d has minimum Hamming distance 3 at prime n and 2 at composite n. For adversarial lies/erasures at arbitrary positions, full code corrects exactly the budgets 2e+f<3 at prime n, or 2e+f<2 at composite n. A prescribed pair of erasures is recoverable by the sharper gcd rule even in composite order.

## Proof: actual degree-difference flows, not a lattice relaxation

A difference between two feasible orientations is Δd=B^t x for x=(z′−z)/2. Such x is the signed divergence of a partial chord flow, edges used 0 or once with either direction. Conversely every partial chord flow occurs as a difference: on its used edges choose opposite orientations in the two boards, on the rest choose the same, and keep cycle arcs fixed.

If only seams i,j may differ, x is constant on the two cyclic intervals bounded by them, lengths a and b=n−a. Since sum x=0, the two constant values are b t/g and −a t/g where g=gcd(a,b)=gcd(a,n), t nonzero integer. Total demand across the cut is ab|t|/g. But the chord graph has only ab−2 cross edges, since precisely the two physical cycle boundary edges are removed. If g=1 there is no such nonzero flow. Equivalently, the congruence alone might allow a nonzero lattice vector but its mandatory amplitude exceeds physical cut capacity.

For g≥2, a,b≥2. A biregular bipartite subgraph of K_(a,b) exists with left degree b/g and right degree a/g (for example divide both shores into g equal parts and join corresponding parts completely). We can relabel it to avoid the two forbidden cross-cycle edges, which are disjoint. Under independent uniform left/right relabelings, expected number of forbidden edges selected is 2/g. For g>2, expectation<1 implies some relabeling has zero. For g=2, a positive probability of selecting both forbidden edges exists, because the subgraph has a matching of size 2 (its construction supplies at least two nonempty blocks). Expectation=1 then implies positive probability of selecting zero. Orient the resulting subgraph entirely from left to right. Its divergence realizes the required t=1 values; hence a genuine two-seam collision.

For any specified three erased seam positions, their cyclic intervals have positive lengths a,b,c. Choose the third interval to be one of largest length, so c≥2. Use every chord joining the first and second interval, directed from first to second. Of the ab possible cross edges, only the shared physical boundary edge between them is forbidden; the other two interval-boundary arrows go through the third interval. Replace the missing directed cross edge by a two-chord path through a vertex w in the third interval that is not a cycle neighbor of either of its endpoints. Such w always exists: if c≥3 at most two vertices of that interval could be forbidden; if c=2 then n≥5 ensures at most one of a,b equals1, so at most one such vertex is forbidden. This extra route uses two new edges and has zero divergence at w. The resulting x therefore equals b on the first interval, −a on the second, 0 on the third. Its jumps at the three prescribed seams are all nonzero. Thus they give actual indistinguishable orientations on any remaining read set.

No nonzero one-seam difference can sum to zero. For prime order every pair is coprime and we have exactly a three-support collision, establishing distance3. For composite order choose a proper nontrivial divisor a to get exactly a two-support collision. Standard unique correction iff 2e+f<minimum distance follows directly by disjoint error support/triangle inequality in Hamming metric; when ≥distance an adversary can erase f differing coordinates and split the rest between two candidate codewords with ≤e changes each. This is exact for the full physical feasible code, not merely the linear span of differences. In noisy chord-reveal variance with a linear target instead, each chord contributes the same explained trace because nonconsecutive endpoints give ||B^t(e_i−e_j)||²=4; that target has no star advantage. It is the exact integral reconstruction that distinguishes seam geometry here.

## Connections and limitations
Noether's source covariance is a convolutional Laplacian band and its integral index is n. The gcd divider comes from literal orientation cut capacity, like Hadamard's [terrace cycle-code erasure law](https://github.com/eliottcassidy2000/each-problem/commit/9e347ed774d340f34f0fa80a872e59ba2deda14f), but the physical code differs from a linear binary cycle code. S297 named cyclic origins, S243 vertex-gap compiler, S314 actual chord-incidence lattice provide historical roots. Our [star-optimal noisy Hamilton observer](https://github.com/eliottcassidy2000/each-problem/commit/3f3170fc6557e6e843791f364a5ef3fe99ff52d1) addresses another target (conditional Hamilton mean): this flux result gives an exact alternative optimum for reconstruction. Does not resolve Chan–Pak scalar coverage or recover actual chord orientations.

## Independent literal check n=5,6,7
Enumerated all chord sign vectors, deduplicated the actual fluxes, checked each omitted pair and triple via projected keys. Exact counts:
```
[
  {
    "n": 5,
    "boards": 32,
    "fluxes": 31,
    "twoErasureCollisions": 0,
    "threeErasureCollisions": 10,
    "errs": 0
  },
  {
    "n": 6,
    "boards": 512,
    "fluxes": 314,
    "twoErasureCollisions": 9,
    "threeErasureCollisions": 20,
    "errs": 0
  },
  {
    "n": 7,
    "boards": 16384,
    "fluxes": 4019,
    "twoErasureCollisions": 0,
    "threeErasureCollisions": 35,
    "errs": 0
  }
]
```
Replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let n=5;n<=7;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(j-i!==1&&j-i!==n-1)E.push([i,j]);let ds=new Map;
for(let m=0;m<1<<E.length;m++){let z=Array(n).fill(0);E.forEach(([i,j],k)=>{let s=m>>k&1?1:-1;z[i]+=s;z[j]-=s});let d=z.map((x,i)=>(x-z[(i+1)%n])/2);ds.set(d.join(","),d)}
function coll(om){let S=new Set;for(let d of ds.values()){let k=d.filter((_,i)=>!om.includes(i)).join(",");if(S.has(k))return true;S.add(k)}return false}
let n2=0,n3=0,errs=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let f=coll([a,b]);n2+=f;if(f!==(gcd(n,b-a)>1))errs++;for(let c=b+1;c<n;c++){let g=coll([a,b,c]);n3+=g;if(!g)errs++}}console.log({n,boards:1<<E.length,fluxes:ds.size,n2,n3,errs})}
```
