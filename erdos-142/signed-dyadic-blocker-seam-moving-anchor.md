# Erdős #142: a moving anchor for signed dyadic blocker seams

The [one-sided phase cleanup](https://github.com/eliottcassidy2000/each-problem/commit/423fb1fb5188d244e0a3df65f0f34aa1f150accb) uses the leftmost exterior site as its anchor. The minimum old-site cleanup is still an exact bipartite matching for **every** real anchor w in the exterior span, including when edges can move across the cut in both directions. The exact averaged endpoint charge then uses both observed extrema of the active labels at a site.

Let A⊂[1,N], B⊂[u,u+W] be AP-free with u−W>N. Write w=u+M, P=W−M, 0≤M≤W, m=w−max A>W+M. For a blocker a<b in A, z=2b−a∈B, put t=w−b, s=w−a=2t+δ with δ=z−w∈[−M,P]. Let the cuts be q=2^(j+φ) and color old distances by shell parity. Outside finitely many phases all comparisons to cuts can be strict. Since 1<s/t<3, an edge violates that parity exactly when:
- δ>0 and t<q<s/2 for a cut q (two cuts crossed);
- δ<0 and s/2<q<t for a cut q (no cut crossed).
No δ=0 edge ever violates it. There is at most one such q per edge.

**A cut side is well-defined for every vertex that participates in a bad edge.** The upper owner t is at cut q, with band [q−P/2,q+M/2]. The lower owner s is at cut 2q and has band [2q−M,2q+P]. In a bad edge they lie on opposite sides of their respective cuts. For uniqueness compare two possible cuts h<h′ with h′≥2h. If the earlier cut h is assigned in the lower role, then h>2m−M: in the positive case the upper distance is below h/2 and at least m; in the negative case the lower distance is above 2m−M and below h. This gives h>2W, while the two relevant widths sum to at most 2W. Otherwise h is assigned in the upper role, hence h>m−M/2>W+M/2, its above-cut band has width at most M/2, and the later cut's below-band width is at most max(P/2,M). Their sum is at most max(W/2,3M/2)≤W+M/2. No overlap is possible. Thus coloring by **side** of the assigned cut bipartitions the bad graph, even though its edges no longer all jump two shells. Isolated sites need no assigned cut. König yields the exact old-site cleanup cost at that phase, the bad graph's matching number.

## Endpoint charge optimized over anchors

For a fixed upper owner b let L_b,U_b be the smallest and largest exterior labels of its incident blockers in that role. Unused owners cost zero. All bad-phase arcs for it are nested on each side of log₂ t, so the probability that it participates in any upper-role bad edge is exactly

    log₂[(2(w−b)+(U_b−w)_+) / (2(w−b)−(w−L_b)_+)].

This follows by measuring the logarithmic interval between min(t,(w+L_b−2b)/2) and max(t,(w+U_b−2b)/2), then projecting modulo 1; the length is <1. The analogous lower-owner charge, at distance s=w−a, is log₂[(s+(w−L_a)_+) / (s−(U_a−w)_+)], with extrema taken in the lower role. Either all active upper owners or all active lower owners cover the bad graph, so the floor of the smaller integrated total bounds some phase's matching cost; one may minimize further over w. For a one-label family take w equal to that label and the tariff is exactly zero. In particular, at the right anchor w=u+W the worst-case upper charge is log₂(1+W/(2(u−b)+W)), strictly smaller than the left-anchor worst-case log₂(1+W/(2(u−b))) if W>0. This improves the uniform old-deletion bound; with actual extrema either anchor can be cheaper. For fixed w, sweeping the phases at physical endpoint boundaries and recomputing a bipartite matching is exact.

After cleanup the surviving blocker hypergraph is tripartite by the *original shell parity* and the exterior labels (do not confuse the two colorings). The [one-sided Aharoni argument](https://github.com/eliottcassidy2000/each-problem/commit/9b9dad6c0efecf570652a2795b1ca06f2c1b0876) gives a disjoint literal blocker packing of size at least ceil((|B|−Δ−J)_+/2), for Δ=r₃(u+W)−|A| and the optimized upper bound J on cleanup. This does not show the optimized charge is small relative to the extension reserve on short plateaux, or prove a signed mean or the fixed-length asymptotic.

## Replay and archive comparisons

The replay checks 49,006 bad incidences at exact dyadic rational cuts and three anchors. It does not need its sampled old or exterior sets to be AP-free for the signed-band assertion.

```js
function replay(){
let checks=0,seed=7089;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let j=0;j<220;j++){
 const N=35+j%20,W=1+j%15,u=N+W+1+(j%5);
 const A=Array.from({length:N},(_,i)=>i+1).filter(()=>random()%7<4);
 const B=[u,...Array.from({length:W-1},(_,i)=>u+i+1).filter(()=>random()%5<3),u+W];
 const bset=new Set(B);
 for(const twice of [2*u,2*u+W,2*u+2*W]){
  const t=A.map(a=>(twice-2*a)*64);
  for(let seed=64;seed<128;seed+=3){
   const cut=[];for(let q=seed;q<=t[0]*2;q*=2)cut.push(q);
   const index=t.map(x=>cut.findLastIndex(q=>q<=x));
   const colors=new Map();
   for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
    const z=2*A[j]-A[i];if(!bset.has(z)||(index[i]-index[j])%2)continue;
    const s=t[i],small=t[j], q=(index[i]===index[j]?cut[index[j]]:cut[index[j]+1]); 
    const d=2*z-twice;
    if(d===0)throw Error("zero never bad");
    const plus=d>0;
    if(plus?!(small<q&&s>=2*q):!(small>=q&&s<2*q))throw Error("seam");
    for(const [v,key] of [[i,[2*q,plus]],[j,[q,!plus]]]){
      const k=key.join();if(colors.has(v)&&colors.get(v)!==k)throw Error("overlapping signed band");
      colors.set(v,k);
    }checks++;
   }
  }
 }
}
return checks;
}
if(replay()!==49006)throw Error("bad incidence count");
```

- [Collatz's two-sided affine staircase](https://github.com/eliottcassidy2000/math/commit/a2829ada5abe3dd683560962a89002e18cb68c8f) keeps the sign of a moving boundary before projecting to the clock.
- [Radial tree phase surcharge](https://github.com/eliottcassidy2000/math/commit/7e2c8a36f567eb7c93514f3982e2a17c5c227ff9) keeps a named boundary correction instead of absorbing it into an unshifted scale.
- [Two-erasure tetrahedral matching layers](https://github.com/eliottcassidy2000/math/commit/c58ec4d99c7968904399470d355db54490842c25) keep roles in the layer map after deletion; here the shell parity and the cut-side parity must likewise remain distinct.
