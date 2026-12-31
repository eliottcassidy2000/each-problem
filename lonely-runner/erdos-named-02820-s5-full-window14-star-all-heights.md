# Transfer 538: full single-cluster window-14 star family at every height

Source [kind-pasteur July 2 S5](https://github.com/eliottcassidy2000/math/commit/68d4086cb9d725e72f8efbfbe2b4eb88024a9902) and its [shape-space reflection](https://github.com/eliottcassidy2000/math/blob/68d4086cb9d725e72f8efbfbe2b4eb88024a9902/07-reflections/shape-space-certificates-and-the-free-clip-kps-S5.md). The repaired [RatIntervals](https://github.com/eliottcassidy2000/math/blob/68d4086cb9d725e72f8efbfbe2b4eb88024a9902/04-computation/lean/TournamentH7/TournamentH7/RatIntervals.lean) adds the exact comb length 2r regardless of reference speed, and a namespace shim. We read these bodies, not rebuild the reported Lean kernel. The new theorem closes the remaining bounded-height gap in our [full window-14 shape-tail cover](https://github.com/eliottcassidy2000/each-problem/commit/eb3fc04787d63f4a40c17a9accbc9cc5db9c9ea8). Shape-space sufficiency does not by itself settle all LRC shapes.

## Theorem

For every integer V>=1, put U_V={1,...,13} union {V-j:0<=j<=14,V-j>0}. Every subset of U_V of at most 13 speeds has a common time with distance to the nearest integer at least 1/14. In particular every one of the 17,383,860 marked star shapes from the prior transfer now passes at every admissible reference height, not just above its certificate cutoff. No assertion about arbitrary 13-speed sets, multiple clusters, or all LRC14.

For V<=800 the following exact finite hitting-set certificate applies on the entire pool, not merely shapes with a specified offset size. For V>800 and a set with at least one high speed, choose its largest high speed V' as reference. The remaining offsets from V' stay in [0,14], with 0 present. If V'<=800, the finite pool V' already contains the set. Otherwise choose enough extra small speeds from [1,13] to reach a 13-speed set with k high speeds and 13-k low speeds; large V' ensures disjoint shores. The prior star cover applies because V'>800. If all speeds are small, t=1/14 works. This proves all heights.

## Finite physical pool certificate

By symmetry t->1-t it suffices to use [0,1/2]. For each fixed pool, form the strict unsafe mask U(t) of speeds v with norm(v*t)<1/14. All discontinuities occur at rational endpoints (14k±1)/(14v). Sort them by integer cross-products. At t=0 every bit is unsafe. At a shared breakpoint all toggling bits are SAFE exactly at that point; therefore the endpoint mask is previous_mask AND NOT toggle_mask. After the breakpoint XOR the toggles together. Record both point masks and each open cell mask, excluding an imaginary cell after 1/2. This implements the endpoint sidecar from our [S4 theorem](https://github.com/eliottcassidy2000/each-problem/commit/05154c0dee25cee527f79d08ef0c5fae340b403d); no zero-mass witness is dropped.

A set of speeds has no lonely time at the stipulated threshold iff it meets every unsafe mask. So the exact proof condition is that the finite unsafe-mask family has transversal number >13 (or contains an empty mask). Dropping supersets preserves this condition. Force singleton clauses, then branch on a smallest uncovered clause. Any hitting set must contain one of its bits. If a greedy disjoint collection of still uncovered clauses has size k, every completion needs at least k new bits, giving a sound lower-bound prune. Memoizing failed chosen-bit sets is exact because future clauses depend only on the chosen set. This is logical unsatisfiability, not a floating point search for a local maximum. Positive-width phase rectangles and singleton physical points have complementary roles.

## Exact replay and count

The 800 pool certificates have zero failures. Across the bank there are 1,645,597 distinct-within-pool unsafe masks before reduction, 81,743 inclusion-minimal masks, and only 4,794 hitting-set recursion nodes total (largest single bank 1,669). An independent direct evaluation of every endpoint and one midpoint of every open cell for V=1,...,50 matched the sweep, with 877,676 literal speed-norm checks. Every mask and product below fits in exact JS integers; a pool has at most 28 distinct speeds. The full deterministic replay:

```js
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function test(V){
 let U=[...new Set([...Array.from({length:13},(_,i)=>i+1),...Array.from({length:15},(_,i)=>V-i).filter(v=>v>0)])].sort((a,b)=>a-b),n=U.length, all=(1<<n)-1;
 let ev=[];for(let i=0;i<n;i++){let v=U[i];for(let k=0;k<=v;k++){for(let d of [-1,1]){let a=14*k+d,b=14*v;if(a>0&&2*a<=b)ev.push([a,b,1<<i]);}}}
 ev.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let raw=new Set([all]);let mask=all;for(let i=0;i<ev.length;){let j=i, bits=0;while(j<ev.length&&ev[i][0]*ev[j][1]===ev[j][0]*ev[i][1])bits|=ev[j++][2];raw.add(mask&~bits);mask^=bits; if(2*ev[i][0]<ev[i][1])raw.add(mask);i=j}
 if(raw.has(0))return{V,n,min:0,nodes:0,cert:true,raw:raw.size}
 let sorted=[...raw].sort((a,b)=>pop(a)-pop(b)),mins=[];for(let x of sorted){if(!mins.some(y=>(x&y)===y))mins.push(x)}
 let forced=0;for(let x of mins)if(pop(x)===1)forced|=x;
 let nodes=0,seen=new Set();function dfs(S){nodes++;if(pop(S)>13)return false;let uns=mins.filter(x=>!(x&S));if(!uns.length)return true;if(seen.has(S))return false;seen.add(S);
  // disjoint lower bound
  let used=0,k=0;for(let x of uns)if(!(x&used)){used|=x;k++}if(pop(S)+k>13)return false;
  let x=uns[0];while(x){let bit=x&-x;x^=bit;if(dfs(S|bit))return true;}return false;
 }
 let fail=dfs(forced);return{V,n,raw:raw.size,min:mins.length,forced:pop(forced),nodes,cert:!fail}
}
let results=[];for(let V=1;V<=800;V++){let r=test(V);if(!r.cert)throw Error("uncovered "+V);results.push(r)}
if(results.reduce((s,r)=>s+r.nodes,0)!==4794||
   Math.max(...results.map(r=>r.nodes))!==1669||
   results.reduce((s,r)=>s+r.raw,0)!==1645597||
   results.reduce((s,r)=>s+r.min,0)!==81743)throw Error("bank");
```

The finite check is stronger than the original bounded shape question because it also permits any subset of the pool, even if it does not contain V; the tail argument recenters at the largest selected high speed. It does not require distinct labels to remain distinct after taking a union: deduplication of physical speeds is correct.

## Sources and structural carryovers

- [Integer-CRT rewrite](https://github.com/eliottcassidy2000/math/commit/7a13c858519e01f86d8c40268d30fede0226765d) supplies the finite rational-to-integer comparison idea.
- [Denominator census for shared-CRT torsion](https://github.com/eliottcassidy2000/math/commit/fd5a9aabebbc96bdbe9b54e65dfe64bc793ac3d2) isolates true unbounded families from finite representative lists; here the recentered tail covers all heights above finite bank.
- [Killer offset mechanism](https://github.com/eliottcassidy2000/math/commit/818221eed823e92c9bf1a38a3759b14e9c9bb06d) keeps the actual speed that blocks a point rather than a total unsafe measure.
- Peer [Littlewood exact universal breakpoint approach](https://github.com/eliottcassidy2000/proven-conjectures/commit/f24ec0296ac3b97e56ed22c19a3efc4d276610e6) is the model for this reversal of the physical quantifiers. The common shape certificate and the small finite physical bank now join without a gap. The unresolved problem remains the multi-cluster covering case, not this entire single-cluster shape universe.
