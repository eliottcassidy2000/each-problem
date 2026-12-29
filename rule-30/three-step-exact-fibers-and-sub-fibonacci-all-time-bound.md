# Three Rule 30 steps: exact ring fiber maxima, balanced adaptive reads, and a sub-Fibonacci all-time bound

Extends Euler's [sharp two-step fiber theorem](https://github.com/eliottcassidy2000/each-problem/commit/aa46ab1073ba488c0825c867fafca2552744ef12) and the [one-step run reset](https://github.com/eliottcassidy2000/proven-conjectures/commit/7e2484ec194b64b25e11da56bbfecf25449e8e7e). All results are for periodic rings, not the central-column prizes.

**Theorem 1.** On every ring n≥3, the maximum fiber of R³ is
- 8 if 3|n;
- 2 if n=4 or7;
- 3 if n=13;
- 4 otherwise.

The optimal worst-case adaptive input reads are respectively 3,1,2,2. In particular every four-preimage NONCONSTANT output admits a physical coordinate splitting its four predecessors 2+2. These statements are all-order, not finite-n extrapolations: the finite-state certificate below checks all possible periodic outputs via closed walks in exact subset automata.

**Theorem 2.** There is an absolute C such that for every n≥3 and every t≥0, every fiber of R^t has size at most Cρ^t, where ρ=1.5213797… is the real root of ρ³=ρ+2. This strictly improves the Fibonacci growth rate for nonconstant outputs and the naive 2^(2t) spatial read bound. Consequently the image of R^t on the n-ring has ≥2^n/(Cρ^t) elements, and in particular exponentially many until any fixed time rate t/n<1/log₂ρ. This is a uniform information-loss bound, not a central-column randomness statement.

## 1. Exact finite-state test for three steps

The third iterate is left-permutive with radius 3. Given six consecutive right input bits s and an output bit b, compute the local output with trial leftmost input 0 and xor with b to recover the unique leftmost bit. This defines two maps F0,F1 on 64 states. A periodic output has one preimage for each fixed state of its composed backwards map; this holds even on rings shorter than six since the cyclic state consistency enforces all wrapped copies of a site.

If a nonconstant periodic output had five distinct predecessors, their six-bit states would stay distinct at every step of a backwards sweep (merging would force identical periodic inputs). The set of five states would trace a closed walk in the deterministic subset graph, each step applying F0 or F1 pointwise and retaining only injective transitions. Since the output has both bits, a rotation of the closed walk starts after reading 01; its five-state set lies in the 20-element image of F1 F0. Start from all 15504 five-subsets of that image and generate all reachable injective successors. The graph has 26970 vertices, 39944 edges and 26958 strongly connected components; cyclic components consist of six size-three cycles and one size-one component, **all containing only 0-edges internally**. No component has both 0- and 1-edges. This rules out any closed walk reading both letters and hence five nonconstant predecessors, all n simultaneously.

For balance use the analogous four-subset graph, allowing only states where none of their six input columns contains exactly two ones. If four distinct predecessors have no balanced physical bit, every state window satisfies this restriction. Its after-01 seed count is 220; the graph has 420 vertices and 376 edges, 418 components, and two cyclic components (sizes one and three) both containing only 0-edges. Thus a nonconstant four-preimage fiber always has a balanced coordinate and can be adaptively decoded in two binary reads.

## 2. Attainment at every ring length

Zero has two constant parents. All-one has three period-three singleton-one parents iff 3|n. Their unique one-step predecessors are the corresponding double-one patterns. Consequently the zero fiber after three iterations consists of all eight period-three input states if 3|n, just the two constants otherwise. The all-one fiber after three iterations is of size at most six (the double-one patterns have at most two predecessors each). Three adjacent bits distinguish the zero eight-fiber; the balanced-coordinate result handles any nonconstant four-fiber. For any set of at most three distinct inputs, two adaptive bits suffice.

Nonconstant targets attain four at n=5,8,10,11,14,16,17,19,22,25 via the following explicit small output words; their fixed-state counts are verified directly by F0,F1. At n=17 use eleven? specifically ten leading zeros before 1110111, and at n=25 use ten leading zeros before 111011101110111. Since F0^9=F0^12 on all 64 states, extend either of these zero runs by arbitrary multiples of three without changing the fixed-state count. This covers every n≡2 mod3 ≥17 and n≡1 mod3 ≥25. The listed smaller witnesses cover the other nondivisible lengths except 4,7,13. Exhaustive literal word checks at these three fixed lengths give maxima 2,2,3 respectively. The zero and all-one fibers handle all 3-divisible lengths.

## 3. Sub-Fibonacci growth for all t

For nonconstant targets let m_t be the supremum over all ring sizes of their t-step predecessor counts. A nonconstant node never has a constant ancestor. The one-step theorem says its reverse tree has at most two children; if two, at least one child has exactly one parent of its own (has an isolated one, by Euler's two-step proof). The new three-step result further forbids five descendants at depth three. For t≥3, split at the root.
- ≤1 child: count ≤m_(t−1).
- Two children both with ≤1 descendant at next level: ≤2m_(t−2).
- One child branches into two, but neither of those branches at the following level: its contribution is ≤2m_(t−3); the other root child contributes ≤m_(t−2).
- One child branches and one of its two children branches again: that grandchild gives two next-level descendants, the other gives one (isolated-one criterion). The other root child has just one child, and this grandchild cannot branch: otherwise the root would have ≥5 depth-three preimages. Its whole contribution is therefore ≤m_(t−3), while the first root branch is ≤m_(t−1).

So
[
 m_t\le\max(m_{t-1},2m_{t-2},m_{t-2}+2m_{t-3},m_{t-1}+m_{t-3}).
]
Take ρ>1 with ρ³=ρ+2. It has ρ²≥2 and ρ³≥ρ²+1; each expression preserves a bound Cρ^t. Choose C large enough for m_0,m_1,m_2. This proves the uniform nonconstant bound. An all-one root has at most three nonconstant parents, so its t-fiber is ≤3Cρ^(t−1). A zero root has parents zero and one, so its count is at most the cumulative sum of these inhomogeneous contributions, again O(ρ^t). All fibers follow. This explicitly tracks the nonconstant branching constraint, not an independence model.

## Exact replay

```js
function autom(t){
 let L=2*t,M=1<<L,mask=M-1,F=[[],[]];
 for(let s=0;s<M;s++)for(let b=0;b<2;b++){
  let w=s<<1,arr=Array.from({length:L+1},(_,i)=>w>>i&1);
  for(let j=0;j<t;j++)arr=arr.slice(1,-1).map((x,i)=>arr[i]^(x|arr[i+2]));
  F[b][s]=((s<<1)&mask)|(b^arr[0]);
 }return F;
}
const F=autom(3);
function graph(k,nobalance){
 let image=[...new Set(F[0].map(v=>F[1][v]))].sort((a,b)=>a-b),map=new Map,keys=[],e0=[],e1=[];
 function allowed(a){return !nobalance||Array.from({length:6},(_,b)=>a.reduce((s,x)=>s+((x>>b)&1),0)).every(s=>s!==2)}
 function pack(a){let t=0;for(let x of a)t=t*64+x;return t}
 function unpack(t){let a=Array(k);for(let i=k-1;i>=0;i--){a[i]=t%64;t=Math.floor(t/64)}return a}
 function reg(t){let i=map.get(t);if(i===undefined){i=keys.length;map.set(t,i);keys.push(t)}return i}
 function comb(start,a){
  if(a.length===k){if(allowed(a))reg(pack(a));return}
  for(let i=start;i<=image.length-(k-a.length);i++)comb(i+1,a.concat(image[i]));
 }
 comb(0,[]);let seed=keys.length;
 for(let i=0;i<keys.length;i++){
  let a=unpack(keys[i]);
  for(let b=0;b<2;b++){
   let q=a.map(x=>F[b][x]).sort((x,y)=>x-y),v=q.some((x,j)=>j&&x===q[j-1])||!allowed(q)?-1:reg(pack(q));
   (b?e1:e0).push(v);
  }
 }return {keys,seed,e0,e1};
}
function scc(g){
 let n=g.keys.length,rev=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++){if(g.e0[i]>=0)rev[g.e0[i]].push(i);if(g.e1[i]>=0)rev[g.e1[i]].push(i)}
 let vis=new Uint8Array(n),order=[];
 for(let i=0;i<n;i++)if(!vis[i]){
  let stack=[[i,0]];vis[i]=1;
  while(stack.length){let a=stack.at(-1),u=a[0],j=a[1]++;
   if(j===2){order.push(u);stack.pop();continue}
   let v=j?g.e1[u]:g.e0[u];if(v>=0&&!vis[v]){vis[v]=1;stack.push([v,0])}}
 }
 let id=new Int32Array(n).fill(-1),flags=[];
 for(let i of order.reverse())if(id[i]<0){
  let k=flags.length,stack=[i];id[i]=k;flags.push(0);
  while(stack.length){let u=stack.pop();for(let v of rev[u])if(id[v]<0){id[v]=k;stack.push(v)}}
 }
 for(let i=0;i<n;i++){
  if(g.e0[i]>=0&&id[i]===id[g.e0[i]])flags[id[i]]|=1;
  if(g.e1[i]>=0&&id[i]===id[g.e1[i]])flags[id[i]]|=2;
 }
 if(flags.includes(3))throw Error("mixed SCC");
 return flags.length;
}
let g=graph(5,false);if(g.keys.length!==26970||scc(g)!==26958)throw Error("five graph");
g=graph(4,true);if(g.keys.length!==420||scc(g)!==418)throw Error("balanced graph");
function fixed(w){let a=F[0].map((_,i)=>i);for(let c of w)a=a.map(x=>F[c][x]);return a.reduce((s,x,i)=>s+(x===i),0)}
for(let [n,w] of [[5,7],[8,119],[10,231],[11,119],[14,119],[16,13107],[17,119],[19,30583],[22,30583],[25,30583]])
 if(fixed(w.toString(2).padStart(n,"0"))!==4)throw Error("witness");
for(let x=0;x<64;x++){let a=x,b=x;for(let i=0;i<9;i++)a=F[0][a];for(let i=0;i<12;i++)b=F[0][b];if(a!==b)throw Error("padding");}
for(let [n,want] of [[4,2],[7,2],[13,3]]){
 let mx=0;for(let w=0;w<1<<n;w++)mx=Math.max(mx,fixed(w.toString(2).padStart(n,"0")));
 if(mx!==want)throw Error("small maximum");
}
```

## Extra: exact odd-factor period reduction for arbitrary iterations

A nonconstant target with spatial period d on a ring of length n can only acquire factors of two in the spatial periods of its predecessors: translation by d acts on the ≤2-point preimage fiber, so its square fixes every predecessor. This iterates because no constant can be an ancestor of a nonconstant output other than the all-one initial target, whose ancestors are still nonconstant. The first all-one preimage step can introduce period three, then only doubling. In particular for 3|n, the entire zero fiber of R^t on n is exactly the periodic lift of the zero fiber on d=3·2^v₂(n), for every t. If 3∤n the zero fiber forever consists of just the two constants. More generally for a nonconstant target not all-one of period d dividing n, all t-step ancestors have period dividing d·2^v₂(n/d); odd factors of the extension cannot create new ancestors. This exact spatial clock restriction is independent of the time-growth upper estimate.
