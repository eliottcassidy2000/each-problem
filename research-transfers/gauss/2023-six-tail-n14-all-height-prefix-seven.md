# Transfer 2023 — six arbitrary exteriors over the first seven speeds at N=14

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57353 (S577). The suggested self-converse round-class funnel (64 fixed classes) is a target chart, not a proof of containment or realization independence. Avoid that assumption entirely on this physical subfamily.

For N runners including the stationary runner, put δ=1/N and M(V)=max_t min_{v∈V}||vt||. Work with actual positive, distinct integer speeds, not representatives. For current core, G is the open strict-good set in (0,1/2); reflection supplies the other half. If G contains an interval I of length L and R speeds remain, every nonstrict completion must cover I by their bad stripes. A speed w has bad mass on I at most 2δ L+2δ/w (split I into full periods and a fragment, or integrate the centered periodic indicator). Thus if the smallest remaining speed is m,

    L ≤ 2R L/N + 2R/(Nm), hence m ≤ 2R/((N−2R)L), provided 2R<N.

Choose the longest current component, enumerate m above the previous speed up to this inclusive cap, intersect with the exact strict-good stripes ((Nj+1)/(Nm),(Nj+N−1)/(Nm)), and recurse. Every skipped completion has a strict witness, independent of its subsequent heights. An empty G before the leaf must be retained as a dead partial board; it cannot be discarded. At a leaf an empty G proves M≤1/N, and an explicit witness at t=1/N proves equality when every speed is nonzero modulo N. No floating sampling, no assumed finite global height cutoff. The cap only bounds the *next* speed and changes at each node.

The exact rational endpoint computation uses integer pairs; on these runs all speeds ≤443, N≤24, and all cross products in the code are safely below 2^53 (the actual simultaneous bound is Nw≤6202 for the largest run). Floor/ceil bounds have integer numerators and denominators well inside the exact arithmetic range. To port to arbitrary N/heights, use unbounded integers.

## Exact finite proof of an infinite family

At N=14, fix actual speeds 1,...,7 and allow six arbitrary increasing integer speeds >7. The whole nonstrict family consists of AP and V*:

    {1,...,7,8,9,10,11,12,13}
    {1,...,7,8,9,10,11,13,24}.

Both attain 1/14 at t=1/14. Every other board has a strict witness. The recursion exhausts the branch without any global cap hypothesis; the largest adaptive cap happened to be 443, and no dead partial core appeared.

```json
{
 "N": 14,
 "r": 6,
 "nodes": [
  1,
  91,
  9521,
  684589,
  342146,
  25429,
  996
 ],
 "leaves": [
  [
   8,
   9,
   10,
   11,
   12,
   13
  ],
  [
   8,
   9,
   10,
   11,
   13,
   24
  ]
 ],
 "early": [],
 "capmax": 443
}
```

Replay:
```js
function intersect(G,w,N){let H=[],D=N*w;for(let [a,b] of G){let j0=Math.max(0,Math.floor((a[0]*D-a[1]*(N-1))/(a[1]*N)));let j1=Math.min(w-1,Math.ceil((b[0]*D-b[1])/(b[1]*N)));for(let j=j0;j<=j1;j++){let l=[N*j+1,D],r=[N*j+N-1,D],x=cmp(a,l)>0?a:l,y=cmp(b,r)<0?b:r;if(cmp(x,y)<0)H.push([x,y])}}return H}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function longest(G){let bn=0,bd=1;for(let [a,b] of G){let n=b[0]*a[1]-a[0]*b[1],d=b[1]*a[1];if(n*bd>bn*d){bn=n;bd=d}}return [bn,bd]}
function solve(N,r){let core=N-1-r,G=[[[0,1],[1,2]]];for(let w=1;w<=core;w++)G=intersect(G,w,N);let nodes=Array(r+1).fill(0),leaves=[],early=[],capmax=0;
function go(G,V,R){nodes[r-R]++;if(!G.length){(R?early:leaves).push(V.slice());return}if(!R)return;let [l,d]=longest(G),cap=Math.floor(2*R*d/((N-2*R)*l));capmax=Math.max(capmax,cap);for(let w=(V.length?V.at(-1):core)+1;w<=cap;w++)go(intersect(G,w,N),[...V,w],R-1)}
go(G,[],r);return {N,r,nodes,leaves,early,capmax}}
console.log(JSON.stringify(solve(14,6)));
```

This proves that any other N14 primitive tight/below-floor board must omit at least one actual speed in 1,...,7. It does not say all those omitted-speed branches are nonempty. The measure-budget proof stops directly at seven arbitrary exteriors because 2R=N, a genuine threshold; a further cut requires branch-dependent geometry or a pair-overlap saving, not merely a larger search. Parmenides' moving first-hit charges in the Collatz discussion give the useful parallel: charging a named local escape before advancing makes the infinite search finite, but the dynamical orbit proof and the runner proof are separate.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302 — kind-pasteur-2026-03-14-S107b: THE MISSING INSIGHT — E_2/Var -> 1, the spectrum PURIFIES
- https://github.com/eliottcassidy2000/math/commit/32363057cfccc59a2840f5c944061bc38b191a3c — opus-2026-03-23-S268: session close — OU process + random walk—coding duality
- https://github.com/eliottcassidy2000/math/commit/d3966cd723e5c8262c3d9fec14fa2f84ab2ebdea — kind-pasteur-2026-03-21-S18k: Three towers of prime generation — CD+Coxeter+Paley, handoff at 9=3^2
