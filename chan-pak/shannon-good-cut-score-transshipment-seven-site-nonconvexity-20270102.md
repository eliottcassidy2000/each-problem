# Score-budget good-cut repair: transshipment and a seven-site nonconvex frontier

2027-01-02. Extends the actual [GoodCuts definitions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/GoodCuts.lean) and [S13 Morse coordinate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-782-from-opus-2026-05-29-opus-2026-05-29-s13-formalize.md). Nemenyi's block-partition DP and Ramanujan's per-block min-cost flow (Slack 1798910186.166819 and 1798910246.871639) use the named descending spine. Here a simpler full-score transshipment avoids any block enumeration for a supplied deviation; the total score-change budget has a genuine nonconvex Pareto frontier.

## Exact global deviation compiler

Keep the descending spine i+1 -> i fixed for i=0,...,n-2. The original named outdegrees are d_i; let c_k be the number of upward arcs crossing prefix [0,k), for 1<=k<n. Then
    c_k = sum_(i<k) d_i - binom(k,2).
The spine provides every downward path, so cut k separates SCCs iff c_k=0. Thus g=#{k:c_k>0} follows from the full score vector alone.

A flip of original arc u->v transfers one outdegree unit from u to v. Build a directed network on the n original vertices, with every editable original arc as a capacitated edge of capacity 1 and cost 1. Delete protected arcs from this network. For any prescribed integral score change delta with sum delta=0, choose a flow with inflow-minus-outflow delta. Integral min-cost transshipment gives exactly the cheapest literal flip bank or infeasibility. The proof is bijective: the selected unit-flow arcs are the edges to reverse; all other edges stay. No cutoff or independent SCC choice is needed.

Before running the flow, compute c'_k=c_k+sum_(i<k)delta_i. Reject negative values or the wrong target number of strictly positive entries, and any protected-cut restrictions. Every feasible transshipment has precisely that cut mask. This gives a direct solver for any named score target; a full unchanged score vector cannot move between good-cut buckets.

For total L1 budget B, let q=floor(B/2). Enumerate all positive and negative integer vectors each with total <=q and disjoint support (zero vector included); subtract them. There are at most sum_(j<=q) binom(n+j-1,j)^2 vectors. Test the resulting cut mask and run the n-vertex flow. This is an exact XP algorithm O_B(n^B poly(n)), not a claimed FPT algorithm. It avoids enumerating score vectors separately in O(n^2) candidate blocks. For any fixed delta with positive mass j, an optimum contains no directed cycle, since removing its positive-cost cycle preserves delta. Decomposition into j simple directed paths then gives the universal (n-1)j edit bound whenever a score target is feasible.

## Budget two: all buckets in cubic time

With B=2, nonzero delta is -e_u+e_v for distinct u,v. A feasible optimum is exactly a shortest directed path from u to v in the editable original-arc graph. If u<v, the prefix shift is -1 on u<k<=v, so the new g is
    g' = g - #{k in (u,v]: c_k=1},
provided no c_k=0 in the interval (otherwise no directed path can exist). If v<u, the shift is +1 on v<k<=u and
    g' = g + #{k in (v,u]: c_k=0}.
All other cuts stay unchanged. Two prefix counters allow O(1) bucket lookup per ordered pair, and all-pairs shortest path takes O(n^3), yielding exact minimum edit costs for every bucket at once, including protected arcs. The unchanged delta supplies g at zero cost. This is a genuinely simultaneous marked-score repair algorithm, not a scalar bound on edit distance.

## Scalar L1 penalties do not solve the hard budget

Take n=7, descending spine and precisely these additional upward arcs:
    (0,4), (0,5), (1,4), (2,5), (2,6), (3,6), (4,6).
Original d=(2,2,4,4,3,3,3), g=6. Require g'=3. The exact Pareto frontier in (# flips, L1 score change) has three points
    (5,10), (7,8), (8,6).
The middle point is a genuine budget optimum (at B=8) but lies strictly above the line segment joining the two outer points. Indeed 7+8 lambda beats 5+10 lambda only if lambda>=1, and beats 8+6 lambda only if lambda<=1/2. Hence NO nonnegative lambda in flip cost + lambda*L1 can recover this middle point, even allowing ties. Block convex penalty flow plus scalar multiplier search is not enough.

This certificate is small without a brute-force assumption. Since g'=3, exactly one SCC has size 4 and every other vertex is singleton (size-two SCC impossible). There are four consecutive placements and five possible strong relative 4-vertex spines: the upward outer arc alone, it together with either other arc, the two shorter arcs together, or all three. Every cross arc is forced downward. The following is the complete 20-target bank, in zero-based labels (a is start of the four-site SCC):
```
{"a":0,"y":2,"f":8,"b":12,"up":[[0,3]]}
{"a":0,"y":3,"f":9,"b":12,"up":[[0,2],[0,3]]}
{"a":0,"y":33,"f":9,"b":12,"up":[[0,2],[1,3]]}
{"a":0,"y":34,"f":9,"b":12,"up":[[0,3],[1,3]]}
{"a":0,"y":35,"f":10,"b":12,"up":[[0,2],[0,3],[1,3]]}
{"a":1,"y":64,"f":6,"b":10,"up":[[1,4]]}
{"a":1,"y":96,"f":7,"b":12,"up":[[1,3],[1,4]]}
{"a":1,"y":544,"f":9,"b":10,"up":[[1,3],[2,4]]}
{"a":1,"y":576,"f":7,"b":10,"up":[[1,4],[2,4]]}
{"a":1,"y":608,"f":8,"b":12,"up":[[1,3],[1,4],[2,4]]}
{"a":2,"y":1024,"f":6,"b":10,"up":[[2,5]]}
{"a":2,"y":1536,"f":7,"b":8,"up":[[2,4],[2,5]]}
{"a":2,"y":4608,"f":9,"b":8,"up":[[2,4],[3,5]]}
{"a":2,"y":5120,"f":7,"b":8,"up":[[2,5],[3,5]]}
{"a":2,"y":5632,"f":8,"b":6,"up":[[2,4],[2,5],[3,5]]}
{"a":3,"y":8192,"f":6,"b":10,"up":[[3,6]]}
{"a":3,"y":12288,"f":7,"b":10,"up":[[3,5],[3,6]]}
{"a":3,"y":20480,"f":7,"b":10,"up":[[3,5],[4,6]]}
{"a":3,"y":24576,"f":5,"b":10,"up":[[3,6],[4,6]]}
{"a":3,"y":28672,"f":6,"b":10,"up":[[3,5],[3,6],[4,6]]}
```
The same table was independently extracted by checking all 32,768 seven-site spine boards. The original mask in lexicographic list of nonspine pairs is 27724; the three Pareto target masks are 24576,1536,5632. All pairs (1,048,576 at n=6, 4096 at n=5,64 at n=4,4 at n=3) were checked: no unsupported Pareto point occurs at any smaller order. A sample of 398 original n=7 boards against all 32768 targets located the example. The all-height/classification claim is just existence at n=7 and exclusion for n<=6, not a full n=7 histogram.

Replay for the witness:
```js
const n=7,x=27724,E=[];
for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)E.push([i,j]);
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function read(y){let d=Array.from({length:n},(_,i)=>i),u=0;for(let i=0;i<E.length;i++)if(y>>i&1){let [a,b]=E[i];d[a]++;d[b]--;for(let k=a+1;k<=b;k++)u|=1<<(k-1)}return{d,u,g:pop(u)}}
const old=read(x), rows=[];
for(let y=0;y<32768;y++){let z=read(y);if(z.g!==3)continue;let f=pop(x^y),b=z.d.reduce((a,v,i)=>a+Math.abs(v-old.d[i]),0);rows.push({y,f,b})}
console.log(rows);
```

## Archive lenses

- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): the transshipment uses the two literal endpoints of a flip.
- [Adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51): the cumulative score change exposes exactly the cut coverage register.
- [Structural gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): the unsupported frontier point is a concrete discrete gap invisible to scalar weighting.

The results keep the spine and labels fixed, and do not solve arbitrary relabeling, Hamilton extremality, or Chan–Pak realization.
