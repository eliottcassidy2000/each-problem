# Exact height bounds from wheel, signs and span

The [comparison-word path](https://github.com/eliottcassidy2000/math/blob/ec53ebebc89cfac90fa08018a1bfeb838e9f60b0/research/gilbreath_wheel_and_span_exact_sign_language.md) also converts independently certified comparison signs into **sharp upper bounds on marked gap heights**. These bounds are necessary for actual prime windows. No assumption on prime distribution is used.

Let (g_v=r_v+Wk_v) be positive half-gaps with (1\le r_v\le W), orient comparisons toward the larger gap, and put (w_{uv}=1_{r_v\le r_u}). For a fixed sign chart, let (k^0) be the least feasible vector and (B=(S-\sum g_v^0)/W) the excess half-span measured in wheel steps. For an ordered reachable pair (u,v), let (d(u,v)) be the maximum weight of a directed path from (u) to (v), allowing (d(v,v)=0).

Impose lower marks (k_u\ge k_u^0+h_u) at any set (U), with nonnegative integers (h_u). The least new vector is
```
k'_v = max(k^0_v, max_{u in U with u ->* v} (k^0_u + h_u + d(u,v))).
```
Necessity follows by carrying each marked demand along each path. Sufficiency follows from appending each outgoing edge to a maximizing path; the baseline already obeys all edges. These marks occur at the exact span **iff** (sum_v(k'_v-k_v^0)\le B): if the bound passes, put leftover wheel steps on a sink, preserving all lower marks and comparisons. To obtain the exact largest attainable height at (u), search for the greatest passing (h_u). This requires only a one-dimensional monotone search with a piecewise-linear price. For several elevated sites, shared downstream demands combine by a *maximum*, not a sum. In particular independently adding their individual prices can overestimate the budget needed.

## Actual-prime example

The consecutive primes ((2099,2111,2113,2129)) establish an actual chart with ordered residues ((5,5,1,5)\bmod6) and raw span 30. Without fixing the middle labels, the same endpoints and ordered mod-six residues, plus primality above five, leave just three placements after excluding multiples of five: raw gaps ((12,2,16),(12,8,10),(18,2,10)). All are strict valleys. The wheel data in half-gaps are (W=3,r=(3,1,2),S=15). The baseline valley is ((3,1,2)), with three wheel steps to spend. Raising the middle to 4 costs one step at *each* of the three positions and consumes the budget. Raising the middle to 7 costs two at each position and is impossible. Thus the signs and wheel imply an upper bound of 4 on the middle half-gap (8 on the raw gap), versus 10 if we only sum the least residues at the other positions. This is sharp for the relaxed wheel-and-sign chart, not a claim that all surviving placements consist of consecutive primes.

## Reproducible checks

```js
const prime = n => n >= 2 && !Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).some(d=>n%d===0);
const src = [2099,2111,2113,2129];
const interval=Array.from({length:31},(_,i)=>2099+i);
if (String(interval.filter(prime))!==String(src)) throw Error("consecutive primes");
const candidates=[];
for(const x of interval)for(const y of interval)
 if(2099<x&&x<y&&y<2129&&x%6===5&&y%6===1&&x%5&&y%5)
    candidates.push([x-2099,y-x,2129-y]);
if(candidates.length!==3 || candidates.some(([a,b,c])=>!(a>b&&c>b&&b<=8)))throw Error("screen");
console.log(candidates);
```
