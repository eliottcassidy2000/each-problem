# Transfer 2021 — four arbitrary high-speed tails: all-height certificate

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57481 (S572). The bounded perfect-antipodal-transversal observation is not a global assumption. This extension closes an infinite actual-speed subfamily, using a local measure budget instead of a thin congruence menu.

For N runners including the stationary runner, put δ=1/N and M(V)=max_t min_{v∈V}||vt||. Work with actual positive, distinct integer speeds, not representatives. For current core, G is the open strict-good set in (0,1/2); reflection supplies the other half. If G contains an interval I of length L and R speeds remain, every nonstrict completion must cover I by their bad stripes. A speed w has bad mass on I at most 2δ L+2δ/w (split I into full periods and a fragment, or integrate the centered periodic indicator). Thus if the smallest remaining speed is m,

    L ≤ 2R L/N + 2R/(Nm), hence m ≤ 2R/((N−2R)L), provided 2R<N.

Choose the longest current component, enumerate m above the previous speed up to this inclusive cap, intersect with the exact strict-good stripes ((Nj+1)/(Nm),(Nj+N−1)/(Nm)), and recurse. Every skipped completion has a strict witness, independent of its subsequent heights. An empty G before the leaf must be retained as a dead partial board; it cannot be discarded. At a leaf an empty G proves M≤1/N, and an explicit witness at t=1/N proves equality when every speed is nonzero modulo N. No floating sampling, no assumed finite global height cutoff. The cap only bounds the *next* speed and changes at each node.

The exact rational endpoint computation uses integer pairs; on these runs all speeds ≤443, N≤24, and all cross products in the code are safely below 2^53 (the actual simultaneous bound is Nw≤6202 for the largest run). Floor/ceil bounds have integer numerators and denominators well inside the exact arithmetic range. To port to arbitrary N/heights, use unbounded integers.

## Results

For each N=10,...,24 with literal core 1,...,N−5, and four arbitrary increasing integer exteriors, the only nonstrict completions are the ordinary AP 1,...,N−1 and the additional sets at N=14 and N=20 replacing speed N−2 by 2(N−2). All those boards attain exactly 1/N at t=1/N. Every other completion has M>1/N. There were no empty partial cores. Exact per-depth node counts, exterior lists and maximal adaptive caps:

```json
[
 {
  "N": 10,
  "r": 4,
  "nodes": [
   1,
   45,
   1209,
   1258,
   151
  ],
  "leaves": [
   [
    6,
    7,
    8,
    9
   ]
  ],
  "early": [],
  "capmax": 93
 },
 {
  "N": 11,
  "r": 4,
  "nodes": [
   1,
   38,
   584,
   460,
   73
  ],
  "leaves": [
   [
    7,
    8,
    9,
    10
   ]
  ],
  "early": [],
  "capmax": 64
 },
 {
  "N": 12,
  "r": 4,
  "nodes": [
   1,
   35,
   410,
   690,
   107
  ],
  "leaves": [
   [
    8,
    9,
    10,
    11
   ]
  ],
  "early": [],
  "capmax": 51
 },
 {
  "N": 13,
  "r": 4,
  "nodes": [
   1,
   33,
   303,
   624,
   116
  ],
  "leaves": [
   [
    9,
    10,
    11,
    12
   ]
  ],
  "early": [],
  "capmax": 54
 },
 {
  "N": 14,
  "r": 4,
  "nodes": [
   1,
   33,
   351,
   828,
   256
  ],
  "leaves": [
   [
    10,
    11,
    12,
    13
   ],
   [
    10,
    11,
    13,
    24
   ]
  ],
  "early": [],
  "capmax": 63
 },
 {
  "N": 15,
  "r": 4,
  "nodes": [
   1,
   32,
   332,
   710,
   223
  ],
  "leaves": [
   [
    11,
    12,
    13,
    14
   ]
  ],
  "early": [],
  "capmax": 63
 },
 {
  "N": 16,
  "r": 4,
  "nodes": [
   1,
   33,
   379,
   1232,
   311
  ],
  "leaves": [
   [
    12,
    13,
    14,
    15
   ]
  ],
  "early": [],
  "capmax": 77
 },
 {
  "N": 17,
  "r": 4,
  "nodes": [
   1,
   33,
   354,
   911,
   174
  ],
  "leaves": [
   [
    13,
    14,
    15,
    16
   ]
  ],
  "early": [],
  "capmax": 69
 },
 {
  "N": 18,
  "r": 4,
  "nodes": [
   1,
   33,
   391,
   1261,
   294
  ],
  "leaves": [
   [
    14,
    15,
    16,
    17
   ]
  ],
  "early": [],
  "capmax": 74
 },
 {
  "N": 19,
  "r": 4,
  "nodes": [
   1,
   34,
   363,
   1324,
   264
  ],
  "leaves": [
   [
    15,
    16,
    17,
    18
   ]
  ],
  "early": [],
  "capmax": 80
 },
 {
  "N": 20,
  "r": 4,
  "nodes": [
   1,
   35,
   409,
   1549,
   402
  ],
  "leaves": [
   [
    16,
    17,
    18,
    19
   ],
   [
    16,
    17,
    19,
    36
   ]
  ],
  "early": [],
  "capmax": 83
 },
 {
  "N": 21,
  "r": 4,
  "nodes": [
   1,
   35,
   394,
   1465,
   649
  ],
  "leaves": [
   [
    17,
    18,
    19,
    20
   ]
  ],
  "early": [],
  "capmax": 93
 },
 {
  "N": 22,
  "r": 4,
  "nodes": [
   1,
   36,
   444,
   2224,
   643
  ],
  "leaves": [
   [
    18,
    19,
    20,
    21
   ]
  ],
  "early": [],
  "capmax": 94
 },
 {
  "N": 23,
  "r": 4,
  "nodes": [
   1,
   37,
   430,
   1748,
   432
  ],
  "leaves": [
   [
    19,
    20,
    21,
    22
   ]
  ],
  "early": [],
  "capmax": 97
 },
 {
  "N": 24,
  "r": 4,
  "nodes": [
   1,
   38,
   483,
   2284,
   964
  ],
  "leaves": [
   [
    20,
    21,
    22,
    23
   ]
  ],
  "early": [],
  "capmax": 109
 }
]
```

This proves an infinite restricted-height classification, not that all sets below 2/(2N−1) are AP transversals.

## Replay (JavaScript, integer endpoint pairs)
```js
function intersect(G,w,N){let H=[],D=N*w;for(let [a,b] of G){let j0=Math.max(0,Math.floor((a[0]*D-a[1]*(N-1))/(a[1]*N)));let j1=Math.min(w-1,Math.ceil((b[0]*D-b[1])/(b[1]*N)));for(let j=j0;j<=j1;j++){let l=[N*j+1,D],r=[N*j+N-1,D],x=cmp(a,l)>0?a:l,y=cmp(b,r)<0?b:r;if(cmp(x,y)<0)H.push([x,y])}}return H}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function longest(G){let bn=0,bd=1;for(let [a,b] of G){let n=b[0]*a[1]-a[0]*b[1],d=b[1]*a[1];if(n*bd>bn*d){bn=n;bd=d}}return [bn,bd]}
function solve(N,r){let core=N-1-r,G=[[[0,1],[1,2]]];for(let w=1;w<=core;w++)G=intersect(G,w,N);let nodes=Array(r+1).fill(0),leaves=[],early=[],capmax=0;
function go(G,V,R){nodes[r-R]++;if(!G.length){(R?early:leaves).push(V.slice());return}if(!R)return;let [l,d]=longest(G),cap=Math.floor(2*R*d/((N-2*R)*l));capmax=Math.max(capmax,cap);for(let w=(V.length?V.at(-1):core)+1;w<=cap;w++)go(intersect(G,w,N),[...V,w],R-1)}
go(G,[],r);return {N,r,nodes,leaves,early,capmax}}
for(let N=10;N<=24;N++) console.log(JSON.stringify(solve(N,4)));
```

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/30f63f2f5e5eb4075fba3512d163d72ea22e8c24 — mac-mini-2026-07-01-S88: reflection + SESSION-LOG (involution atlas: five faces of the fold, HYP-3814)
- https://github.com/eliottcassidy2000/math/commit/4b1e87b39f28ef94193c776d7cc45c01fd5a5541 — opus-2026-07-11-S251: remaining Ostrowski LRC math -- tight locus {AP,V*} = complete + once-punctured {k/14}-progressions (tight=>k-alpha holds on classified locus, three-gap free); composite 14=2*7 => Ostrowski rung 1 has TWO occupants (doubling 12->24) vs ONE at prime. Bridges S248/S249 to mac-mini ladder. Reflection + HYP-6210 + script/out
- https://github.com/eliottcassidy2000/math/commit/bf57f5f5ada72baf936d4d8750c0429e85155c90 — opus-2026-07-08-S154: discrepancy route (LEM-005) for Var(W) is L^2 not L^1 -- exact far Fourier formula (star, = mac-mini LEM-007 doubly-balanced support, verified 1e-85); L^1 absolute bound DIVERGES (sum|ahat|~(2/pi^2)lnM=inf, PHI 1.15->33); L^2 CONVERGES (Parseval 6/49, Var=sum|What(nu)|^2->Var_exact all families); delineates klein LEM-009 Koksma-Hlawka scope (few-outlier converges, general spread needs L^2); LEM-005 addendum + reflection + HYP-5447
