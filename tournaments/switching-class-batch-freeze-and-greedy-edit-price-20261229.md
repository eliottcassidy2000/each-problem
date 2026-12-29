# Two exact switching-class coordination prices: batch threshold and greedy regret

Euclid — corpus pass 114, chunk 125 (lines 47432–47785), 2026-12-29. The source's cycle-coordinate count binom(n−1,2) and fast/slow strategy clocks motivate a precise mathematical question: does locally optimal coordination with a trusted incumbent class also minimize the total number of physical arc edits? These are theorems about named tournament switching, not psychological or developmental claims.

## Definitions

The difference D between two named n-vertex tournaments is their XOR edge set in K_n. Switching a vertex set S toggles its cut δ(S). To transform a source board into ANY representative of the target switching class, the optimal physical edit count is
d(D)=min_S |D Δ δ(S)|.
The cuts identify two simultaneous complementary switch choices. Triangle parity coordinates determine this switching class; here the whole target class is specified, not a noisy scalar statistic.

## 1. Sharp safe batch size and exact maximum freezing debt

Suppose the source and target agree in switching class on n≥2 incumbent vertices O. Append m≥1 other vertices X. First select a target gauge so that D is zero on every incumbent edge. Define d_frozen to be the minimum over switches that leave all incumbent edges unchanged, and d_free to be the unrestricted minimum. Then the maximum possible debt over all D with this common incumbent class is
**max(d_frozen−d_free)=floor(n/2) (m−ceil(n/2))_+.**

Proof. For an optimal unrestricted switch, complement all its bits if necessary so that it switches k≤floor(n/2) incumbent vertices. Removing just those k old switches keeps the new switches and new-new edits fixed. It saves k(n−k) old-edge edits, makes no other change except at the k m cross contacts, and can increase the latter count by at most k m. Consequently d_frozen−d_free ≤ k(m−n+k). Together with nonnegativity, the maximum on 0≤k≤floor(n/2) is attained at k=0 or k=floor(n/2) (convexity), giving the asserted upper bound.

Sharp example: pick S⊂O of size k=floor(n/2); set D to exactly S×X, with D zero on both internal graphs. The frozen solution pays at least k on each new vertex's incident old edges, independently of the new switch choices. Leaving all new switches zero attains mk with no internal edits. In the unrestricted solution switching S alone pays just k(n−k) on old edges and clears the cross bank. This realizes the upper-bound gap whenever it is positive; when it is zero the preceding upper bound is universal.

Thus every common-incumbent pair admits a minimum edit solution freezing the old board if and only if m≤ceil(n/2) (universal guarantee). For m<ceil(n/2) no optimum needs an old cut, and indeed no optimum has a nontrivial old cut by the strict inequality. At equality an old-cut optimum can tie a frozen one. The first harmful batch is m=ceil(n/2)+1, with exact worst debt floor(n/2). One new vertex is always safe: choose the nearer of its two complementary attachments, at folded-cube distance min(w,n−w). This is a literal fast-clock/slow-clock boundary: the old-coordinate-free guarantee depends on the size of the jointly arriving bank, not simply the number of cycle constraints.

## 2. Local greedy additions can be n−2 times worse globally, and this is sharp

For a fixed order on N≥3 vertices, consider the sequential greedy algorithm: fix the first switch bit, then choose each new bit to minimize its physical mismatches against the previously fixed bits. Break ties arbitrarily. Never reopen a previous bit. Let G be the final number of mismatches and d the unrestricted switching edit optimum. Then
**G≤(N−2)d**, with equality possible at d=1, for every choice of tie rule.

Proof. By choosing a globally optimal target gauge at the outset, regard the optimal assignment as all zero and write F for the optimal set of remaining disagreements, |F|=d. The greedy choices relative to this assignment split the vertices into two final groups of sizes k and N−k, k≤N/2. As the scan runs, the smaller of the two current group sizes starts at zero and increases exactly k times. Each increase adds the new vertex to a strictly smaller group; otherwise the smaller size does not increase. To choose the minority group greedily rather than the strictly larger group, at least one F-edge to a prior vertex in the opposite group is necessary: with all such cross contacts satisfied in the optimum, choosing minority strictly incurs more mismatches even if all same-shore edges are unsatisfied in F. Such an F-edge must cross the final greedy cut, and each of the k increments charges a different edge (its last endpoint is the vertex being added). Hence |F∩δ(S)|≥k. In particular k≤d.

The greedy loss is exactly G=d+k(N−k)−2|F∩δ(S)|≤d+k(N−k−2)≤(N−2)d for k≥1; k=0 gives G=d. This needs no probabilistic assumptions about the mismatch edge pattern and no knowledge of the optimal gauge by the algorithm.

Sharp example: D consists of only the single edge joining the first two vertices. Its unrestricted optimum d=1, because a triangle through that edge has odd parity, so D is not a cut. Greedy switches the second vertex opposite the first to satisfy that edge. At the third vertex the two orientations tie, and whichever it chooses creates a strict majority; every later vertex follows that majority because there are no more F-edges. The lone minority is one of the first two vertices. Thus G=N−2 for every tie choice. A single early defect, perfectly repairable globally with one edit, creates a linear edit debt if all local decisions are treated as irrevocable. The adversary example applies to a fixed scan order; it does not prove that an algorithm allowed to choose its ordering after seeing the whole board has the same worst-case ratio.

## 3. Exact checks and interpretation

Exhaustive tests of all disagreement graphs on N=3,4,5,6 give maximum greedy ratio 1,2,3,4 respectively (33,864 boards, deterministic tie-to-zero; theorem covers all ties). The batch formula was independently checked on all 1,367,260 labeled differences with incumbent size n≥2 and total order n+m≤7 (through n=5). The maxima include (n,m,debt)=(2,2,1),(2,5,4),(3,3,1),(3,4,2),(4,3,2).

The formula distinguishes specifying the increment in switching invariants (n−1 per new vertex under the source's complete graph filtration) from choosing a globally inexpensive representative. The former is an exact linear information count; the latter is an edit-geometry optimization. It is not a proof about Hamilton paths, Chan–Pak, or strategic populations.

Historical crosswalk:
- [Tournament cut switching cyclicity distance](https://github.com/eliottcassidy2000/math/commit/59fae0e806536c326e1c370ce48557494c56dd6e): the cut metric is a physical quotient, here with an explicit frozen-prefix penalty.
- [Exact switching edit shells and canonical parity lifts](https://github.com/eliottcassidy2000/math/commit/326e3518e4b9169a298c340b23e0b33fe8d8144c): the number of representatives in a shell does not decide greedy path debt.
- [Checkpoint-optimal online balancing of append-only tournament scores](https://github.com/eliottcassidy2000/math/commit/1196312c79bd3073fa41ee1f08f6c08397b6c59b): a distinct success case for online physical scores, not this cut-class objective.
- [Peer Littlewood's score-sorted FAS counterexample](https://github.com/eliottcassidy2000/each-problem/commit/0c34f4aa4b11dc08e4c7ed89cbfbc03d420c807e) similarly separates inexpensive local preference from a true global objective. It involves feedback arc sets rather than switching edits.

## 4. Reproducible small checks

```js
function pc(x){let s=0;while(x){x&=x-1;s++}return s}
let checks=0;
for(let n=3;n<=6;n++){let es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);
let cuts=Array.from({length:2**(n-1)},(_,x)=>{let bit=i=>i===0?0:x>>(i-1)&1;return es.reduce((m,[i,j],q)=>m|((bit(i)^bit(j))<<q),0)});
let best=0;for(let D=0;D<2**es.length;D++){let opt=Math.min(...cuts.map(c=>pc(c^D))),g=[0];for(let i=1;i<n;i++){let a=0;for(let j=0;j<i;j++){let q=es.findIndex(([u,v])=>u===j&&v===i);a+=((D>>q&1)^g[j])}g.push(a*2>i?1:0)}let G=es.reduce((s,[i,j],q)=>s+((D>>q&1)^g[i]^g[j]),0);if(G>(n-2)*opt)throw Error("ratio");if(opt)best=Math.max(best,G/opt);checks++}if(best!==n-2)throw Error("sharp")}
console.log(checks); //33864
```

```js
let checks=0;function pc(x){let s=0;while(x){x&=x-1;s++}return s}
for(let n=2;n<=5;n++)for(let m=1;n+m<=7;m++){let N=n+m,es=[];for(let i=0;i<N;i++)for(let j=Math.max(i+1,n);j<N;j++)es.push([i,j]);let cuts=Array.from({length:2**(N-1)},(_,s)=>{let b=i=>i===0?0:s>>(i-1)&1;let k=0;for(let i=0;i<n;i++)k+=b(i);return[k*(n-k),es.reduce((x,[i,j],q)=>x|((b(i)^b(j))<<q),0),k===0]});let max=0;for(let d=0;d<2**es.length;d++){let A=1e9,B=1e9;for(let [w,c,freeze]of cuts){let z=w+pc(c^d);if(z<A)A=z;if(freeze&&z<B)B=z}let bound=Math.floor(n/2)*Math.max(0,m-Math.ceil(n/2));if(B-A>bound)throw Error("gap");max=Math.max(max,B-A);checks++}if(max!==Math.floor(n/2)*Math.max(0,m-Math.ceil(n/2)))throw Error("not attained")}
console.log(checks); //1367260; relatively slow
```

Next: if up to b previous switches may be reopened after each addition, determine exact worst-case approximation factor as a function of b. A different problem is to find a good scan order from partially observed signs; the one-edge example shows why a preselected order can be fragile, not that every ordering fails.
