# Rule 30: the second forced unary rung, with a unique four-site exception

2026-12-29. Scope: periodic binary configurations with the usual Rule 30 local map (R(a,b,c)=a\oplus(b\lor c)). This is an all-ring inverse-tree theorem, not a solution to the central-column prizes.

## Theorem

Suppose a nonconstant periodic target w of least period d has a predecessor x of least period 2d. Then x has exactly one predecessor y on the doubled ring, by [Euler's forced unary rung](https://github.com/eliottcassidy2000/each-problem/commit/a6e357090307552b2282e68f697030f673c4f3c4). **Except when w is a rotation of 0011 (d=4), y also has a unique predecessor, of least period 2d.** In the exception y is a rotation of 00001100, with no predecessor on its own ring, and its lift to the 16-ring has two parents. Thus successive inverse period doublings are separated by at least three edges, with the only possible gap of two at 4→8→16. The exception is literal, not a parity heuristic.

For d having odd part at least 3, or d≥8, computing a t-step inverse fiber on a ring n divisible by d requires only d·2^min(v₂(n/d),ceil(t/3)) sites. This follows since every first doubling is followed by two period-preserving unary edges, and the same applies after any further doubling. The two constant targets need separate treatment. In the zero basin with 3|n, the first three nonconstant configurations (one necklace) occur at depth 2 (100 and rotations), then the unique depth-3 lift is 011 and rotations. First doubling is at depth 4; consequently at depth t≥1 every preimage of zero has period dividing 3·2^min(v₂(n/3),floor((t−1)/3)). If 3∤n only constants occur (the previous period reduction). No all-time temporal growth bound or central-column implication is asserted.

## Exact proof by a twisted double-track graph

The one-step [run criterion](https://github.com/eliottcassidy2000/proven-conjectures/commit/7e2484ec194b64b25e11da56bbfecf25449e8e7e) makes the presence of an isolated 1 sufficient for a unique predecessor. To prove the new claim suppose y has no isolated 1; write two length-d tracks read along y and its translate by d. They obey R²(track A)=R²(track B) but R(track A)≠R(track B) at some position, since x has period 2d. Read them with a moving four-bit buffer in each track. A vertex is (a,b) encoded as 16a+b, 0≤a,b≤15. Append one bit to each track. Retain the edge iff neither new terminal triple is 010 and the two five-bit windows have identical R² center. Mark it iff the two R centers of those five-bit windows differ. The endpoint discards the oldest bit per track.

After d steps the vertex must be the track-swap of the initial vertex. After 2d steps we have a closed walk; hence its SCC contains the swap and has a marked edge. Conversely those are necessary filters independent of d. The following is the entire bank of SCCs containing a cycle (columns sizes / contains a swap / has marked edge): (12,Y,N), (8,Y,Y), (12,N,Y), (1,N,N), (12,N,Y), (1,N,N). The unique eligible SCC is the simple cycle

    3 → 6 → 12 → 24 → 48 → 96 → 192 → 129 → 3.

It swaps tracks after 4 steps. Reading the appended bits gives y=00001100 up to rotation and its R² image=00110011 up to rotation. Thus d must be 4 (least period, not an arbitrary written period). The run criterion gives no predecessor for y on the 8-ring, since its sole one-run has length 2. On the 16-ring it has two and each doubles. In all other cases y has an isolated 1, so it is unary on every multiple of its length, and its unique predecessor preserves the period by translation.

The entire finite SCC certificate is replayable below, with no bound on actual ring length.

```js
const E=Array.from({length:256},()=>[]);
const swap=s=>16*(s%16)+(s>>4);
function R(w){let a=[];for(let i=1;i<w.length-1;i++)a.push(w[i-1]^(w[i]|w[i+1]));return a;}
const bits=x=>Array.from({length:5},(_,k)=>(x>>(4-k))&1);
for(let s=0;s<256;s++)for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 let a=2*(s>>4)+i,b=2*(s%16)+j;
 if((a&7)==2||(b&7)==2)continue;
 let u=R(bits(a)),v=R(bits(b));
 if(R(u)[0]!==R(v)[0])continue;
 E[s].push([16*(a&15)+(b&15),u[1]!==v[1]]);
}
const reach=E.map((_,i)=>{let q=[i], S=new Set(q);for(let x of q)for(let [y] of E[x])if(!S.has(y)){S.add(y);q.push(y);}return S});
let seen=new Set, eligible=[];
for(let i=0;i<256;i++)if(!seen.has(i)){
 let C=[...reach[i]].filter(j=>reach[j].has(i));C.forEach(j=>seen.add(j));
 if(C.some(j=>C.includes(swap(j)))&&C.some(j=>E[j].some(([k,m])=>C.includes(k)&&m)))eligible.push(C);
}
const cycle=[3,6,12,24,48,96,192,129];
if(eligible.length!==1||eligible[0].sort((a,b)=>a-b).join()!=cycle.slice().sort((a,b)=>a-b).join())throw Error("SCC");
for(let i=0;i<8;i++){
 let e=E[cycle[i]].filter(([j])=>cycle.includes(j));
 if(e.length!==1||e[0][0]!==cycle[(i+1)%8])throw Error("not a simple cycle");
}
```

## Cross-session lenses
- [Paired Gilbreath seam](https://github.com/eliottcassidy2000/math/commit/fa17171e05b978e78d065bbd6797f77f9ce24343): tracks exact pair order to forbid a third straight doubling in an absolute-difference response; here a swap-twisted two-track SCC bounds actual inverse CA period doublings.
- [Pascal cycle finite automaton](https://github.com/eliottcassidy2000/math/commit/8283b5b8740a4d23652826fcbd514a77ad3b66c9): a bounded state captures a deterministic obstruction without claiming random bits model primes. Here local windows give an exact all-length obstruction rather than a period cutoff census.
- [Twisted triangle center](https://github.com/eliottcassidy2000/math/commit/7f31bc333257da3deb5fe9fe7d5f87f755cbc7c0): named involution on return changes the carrier size; the track swap is the actual return condition, and ordinary untwisted closed walks alone would yield false exceptions.

Next test: refine the time-growth bound by separating doubled branches from same-period two-parent branches; a single forced unary plateau does not constrain the latter.
