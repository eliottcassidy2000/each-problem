# Transfer 621 — kps S25 exact adverse window refutes sampled closure (logical 2903)

Read actual [S25 probe script](https://github.com/eliottcassidy2000/math/blob/58e81b684d0ee21d16f70db564363ac5986ecccf/04-computation/lrc14_regimeC_driftfloor_probe_kps_S25.py), numerical output, session log, and Mistake-072 at the same commit. The source sampled starting times and then sampled within each window; it diagnosed the singles tariff as the missing ingredient. Its boundary output reports positive best-one-pair ledger at w1=1100 consecutive, but that is not a rigorous worst-window assertion.

## Exact hostile window, and its actual overlap graph

For w=(1100,1101,...,1106), L=1/154 and τ=2141/15484, let A_i be the danger set of speed w_i restricted to [τ,τ+L]. Define a_i=|A_i|, b_ij=|A_i∩A_j|. Then exact rational arithmetic gives
 Σ a_i = 125691676903451397/19310304985680909200,
 max b_ij= b_06 = 3/212905,
 L−Σa_i+max b_ij = **−27988602749677/19310304985680909200** (<0).
 Thus even the BEST single pair fails at this specific window, contrary to the sampled implication at this height. This does NOT imply absence of a common safe time: the actual safe measure is 299022580821747/4827576246420227300>0.

More strikingly, the positive-measure pair graph is exactly the cycle 0→1→2→3→4→5→6→0 (undirected overlap edges). Its respective weights are 31/3391080, 55/5662076, 25/2431012, 185/17047968, 1/87584, 41/3421964, 3/212905. The optimum Hunter spanning tree removes the lightest edge 01, and gives positive ledger 1529343978438697/28965457478521363800. Source's sorted-path ledger removes edge 06 instead; it is not in general the strongest tree.

General lemma: if the positive-measure overlap graph is triangle-free then almost every time belongs to at most two danger sets (a positive triple would give a triangle). Inclusion-exclusion therefore terminates at pairs. For any spanning forest (extend it using zero-weight edges to a spanning tree), the exact gap of the Hunter lower bound is the total weight of positive edges omitted. For arbitrary overlap graphs Hunter's tree lower bound follows pointwise: a nonempty induced forest on the active danger labels has at most |active|−1 edges. Hence the best tree is maximum-weight, and in the cycle example its gap from truth is exactly the smallest edge. Triangles or higher intersections invalidate the simplified equality, not the Hunter inequality.

## Exact all-offset compiler

For any fixed rational L and integer speed bank, partition τ∈[0,1] by all danger walls (14j±1)/(14v_i) and the same walls shifted by −L mod1. Inside each open cell the measure of each A_i and each A_i∩A_j is affine in τ: derivatives are the corresponding indicator at τ+L minus indicator at τ. The best-one-pair ledger is max over finitely many affine functions. Its minimum on each closed cell is attained at an endpoint or at a meeting of two distinct-affine lines. This gives an exact rational all-window algorithm, including the cases where the min lies strictly inside a cell. For tree optimum one may use the same finite envelope over spanning trees, or refine by pair-weight comparison to freeze a Kruskal ordering. The present computation certifies one negative window (found by floating exploration, verified below entirely as integers); it is not a claim to have found the global minimum.

## Reproducible exact code (JS)
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
const lcm=(a,b)=>a/gcd(a,b)*b,
 W=Array.from({length:7},(_,i)=>1100+i),
 Q=W.reduce((q,v)=>lcm(q,14n*BigInt(v)),154n),
 a=2141n*(Q/15484n),b=a+Q/154n;
let events=[a,b];
for(let v of W){const z=Q/BigInt(14*v);
 for(let j=0;j<=v;j++)for(let s of [-1,1]){
   let t=BigInt(j*14+s)*z;if(t>a&&t<b)events.push(t)
 }}
events=[...new Set(events)].sort((a,b)=>a<b?-1:1);
let singles=0n,safe=0n,P=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)P.push([i,j,0n]);
for(let i=0;i<events.length-1;i++){
 let n=events[i]+events[i+1],len=events[i+1]-events[i],
 mask=W.map(v=>{let z=(BigInt(v)*n)%(2n*Q);return 14n*(z<Q?z:2n*Q-z)<2n*Q});
 singles+=BigInt(mask.filter(Boolean).length)*len;if(!mask.some(Boolean))safe+=len;
 for(let p of P)if(mask[p[0]]&&mask[p[1]])p[2]+=len;
}
P.sort((x,y)=>x[2]>y[2]?-1:x[2]<y[2]?1:0);
let max=P[0][2],d=[0,1,2,3,4,5,6],find=i=>d[i]===i?i:find(d[i]),tree=0n,edges=[];
for(const [i,j,v] of P)if(find(i)!==find(j)){d[find(i)]=find(j);tree+=v;edges.push([i,j])}
function f(n){let g=gcd(n,Q);return String(n/g)+"/"+String(Q/g)}
console.log(Q,events.length-1,f(singles),f(max),f(b-a-singles+max),f(safe),
 f(tree),f(b-a-singles+tree),edges,P.map(([i,j,v])=>[i,j,f(v)]));
```
101 exact cells. No general LRC claim, and no Lean replay.

Archive lenses: [relative complex gap](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) distinguishes deletion data from a surviving class (the old good-vertex conjecture was later refuted); [two-ended ballot checkpoints](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d) suggest tracking both interval ends; [first fractional two-sheet collision](https://github.com/eliottcassidy2000/math/commit/965d37bb734f2472487d073f35611043c7065b37) shows why signed exact rational comparisons matter at a thin gap. [Cauchy's Hamilton-weighted SCC renewal](https://github.com/eliottcassidy2000/each-problem/commit/6cf785ff5803276e2ca3754354043f3c9422f180) derives independence from a named physical path. Here sorted adjacency is not the best tree; use the actual overlap graph.
