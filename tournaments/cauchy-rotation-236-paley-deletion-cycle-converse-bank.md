# Earliest Paley deletion session revisited: named reflection-fixed cycle bank

2026-12-24 · Cauchy rotation 236/5413, first session after chronological wrap. Source [kind-pasteur 2026-03-05 S1](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6), specifically LEM-001 (two-deletion reduction), LEM-002 (deleted scores), MISTAKE-006 (spurious cycle ratios). The source commit contains later S2 computations; we credit those numbers rather than re-claim them.

Let p≥7 prime, p≡3 mod4, m=(p−1)/2. G is the QR-affine group of order pm acting on directed simple k-cycles; all nonsquare affine maps are converse maps and act by reversing the resulting cyclic order. No assertion that this action captures every intrinsic deck isomorphism is needed.

**Pair-deletion correction.** G is transitive on unordered pairs: for any b≠0, either b or −b square, so {0,1}→{0,b} by x↦bx or x↦−bx+b. Thus the two h counts in early LEM-001 are always equal by a literal isomorphism for every p, not an independent arithmetic coincidence. c_(p−2)=pm h_pair.

**Exact converse-fixed cycle classes.** For arbitrary k≥3, let F_k be the number of directed cycles fixed by reflection x↦−x followed by reversing cyclic order. Then the number of G-orbits of cycles fixed by the converse involution is exactly F_k/m. Proof: twisted Burnside counts anti-affine elements which fix a cycle in the reversed action. Their induced permutations on the cyclic order are reflections, hence square fixes every one of the k vertices. A nonidentity affine permutation fixes at most one point, so every contributing anti-affine map has square identity, i.e. is one of the p reflections x↦2c−x. All conjugate by translations. Divide p F_k by pm. This is a weighted orbit count, not counting fixed vertex sets alone.

**Half-path chart.** Write −x for partner. For odd k=2r+1 the unique fixed vertex must be 0. A cycle fixed by reflection reads 0,v1,…,vr,−vr,…,−v1,0, with r distinct antipodal pairs and arcs 0→v1, v_i→v_(i+1), vr→−vr. For even k=2r there can be no fixed vertices (0 alone cannot equal two fixed positions in an even reflection), so the reflection axis goes through two swapped edges, and the analogous path has conditions −v1→v1 and vr→−vr. Each cycle has exactly two possible half starts, divide by2. Thus a DP on pair masks and named endpoint gives exact F_k in O(m²2^m) arithmetic operations, versus usual 2^p subsets. The odd case needs no division.

For k=p−2 and p−3, G acts freely on cycles because gcd(k,pm)=1: pointwise stabilizing all cycle vertices forces the identity, and induced rotations have order dividing k. Thus ordinary orbit count N_k=c_k/(pm); converse-merged count=(N_k+F_k/m)/2. Triple deletion counts can also be computed by G-orbit representatives with weights orbit size; when p≡1 mod3, the two order-three stabilized triples have free induced rotation on their complement cycles, so their Hamiltonian cycle counts are divisible by3.

Exact table:
|p|k|ordinary classes|reflection-fixed cycles F_k|converse-fixed classes|converse-merged classes|
|---:|---:|---:|---:|---:|---:|
|7|5|2|6|2|2|
|7|4|1|3|1|1|
|11|9|201|75|15|108|
|11|8|135|45|9|72|
|19|17|405856287|265923|29547|202942917|
|19|16|273148378|135990|15110|136581744|

For p19 triple representatives (first two vertices 0,1), the remaining third vertex t=2,3,4,6,8,9,12 has respective orbit size 171,171,171,171,57,171,57 and complement Hamilton-cycle counts 47264840,48585008,48605882,48605882,47252637,48585008,47252637, summing with weights to c16=46708372638. Independently enumerated literal cycles through p11; both total and fixed counts match.

```javascript
function run(p){let m=(p-1)/2,qr=new Set(Array.from({length:m},(_,i)=>(i+1)**2%p)),arc=(a,b)=>qr.has((b-a+p)%p),neg=x=>(p-x)%p,idx=x=>Math.min(x,p-x)-1;
function fixed(k){let r=Math.floor(k/2),D=new Float64Array((1<<m)*p);for(let x=1;x<p;x++){if(k%2?arc(0,x):arc(neg(x),x))D[(1<<idx(x))*p+x]=1}let n=0;let pc=Array(1<<m).fill(0);for(let s=1;s<1<<m;s++)pc[s]=pc[s>>1]+(s&1);for(let s=1;s<1<<m;s++){if(pc[s]>r)continue;for(let x=1;x<p;x++){let z=D[s*p+x];if(!z)continue;if(pc[s]===r){if(arc(x,neg(x)))n+=z;continue}for(let y=1;y<p;y++){let b=1<<idx(y);if(!(s&b)&&arc(x,y))D[(s|b)*p+y]+=z}}}return k%2?n:n/2}
function ham(del){let V=Array.from({length:p},(_,i)=>i).filter(x=>!del.includes(x)),n=V.length,N=1<<(n-1),D=new Float64Array(N*(n-1));for(let i=1;i<n;i++)if(arc(V[0],V[i]))D[(1<<(i-1))*(n-1)+i-1]=1;for(let s=1;s<N;s++)for(let i=1;i<n;i++){let z=D[s*(n-1)+i-1];if(!z)continue;for(let j=1;j<n;j++)if(!(s>>(j-1)&1)&&arc(V[i],V[j]))D[(s|1<<(j-1))*(n-1)+j-1]+=z}let out=0;for(let i=1;i<n;i++)if(arc(V[i],V[0]))out+=D[(N-1)*(n-1)+i-1];return out}
let reps=[],seen=new Set();for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)for(let k=j+1;k<p;k++){let key=[i,j,k].join(",");if(seen.has(key))continue;let orb=new Set();for(let a of qr)for(let b=0;b<p;b++)orb.add([i,j,k].map(x=>(a*x+b)%p).sort((a,b)=>a-b).join(","));for(let s of orb)seen.add(s);reps.push({rep:key,size:orb.size,ham:ham([i,j,k])})}let hp=ham([0,1]);return {p,fix2:fixed(p-2),fix3:fixed(p-3),hp,reps,c3:reps.reduce((s,o)=>s+o.size*o.ham,0),ordinary3:reps.reduce((s,o)=>s+o.size*o.ham,0)/(p*m)}}
for(let p of [7,11,19])console.log(run(p))
```
Numeric integer DP safe here since largest path count bounded by 16!<2^53; use BigInt for larger p.

Three historical roots: [Paley equivariant type bijection](https://github.com/eliottcassidy2000/math/commit/237f2800ee3adc899d3058236230d528a864c0ca), [doubly regular 19/23 code bank](https://github.com/eliottcassidy2000/math/commit/04155cd3d60f34b2289fd897f9f1eaab887c7336), [March modular/deletion fingerprints](https://github.com/eliottcassidy2000/math/commit/c920871013f9077bd119dd35fd9a012c5d62739a). Abel's exact square-sum two-port compression similarly preserves physical half-path endpoints. This is a marked affine action on Paley cycle embeddings, not a classification of general unlabeled tournaments or a proof of Chan–Pak.
