# Codex S568 transfer — exact primal/dual open-arc certificate with strict endpoint handling

Read the [actual archived safe-box clock triage](https://github.com/eliottcassidy2000/math/commit/60366681dc79b2490ad0bfa3745f524eabc36bee). The speculative "protected endpoint core" can be replaced by a fully explicit physical-arc minimization theorem. This does not assert that such a complete open cover cannot occur.

## Minimum open-arc cover of a circle
Let a finite collection of proper nonempty OPEN arcs on a circle of circumference 1 be given. For unweighted cardinality, its minimum covering subcollection, or failure to cover, is computed as follows:

1. Choose each arc I that contains the marked point 0 strictly in its interior, one at a time. Lift it to (l,r) with l<0<r. Lift every other arc uniquely so that its left endpoint is in [l,l+1).
2. Start with right reach R=r. Among the unused lifted arcs with left endpoint STRICTLY below R and right endpoint above R, select one extending farthest to the right. Update R. Repeat until R>l+1 (success) or no extension exists (failure for this anchor). Return the least number of selected arcs among successful anchors.

The strict inequalities are essential: two OPEN arcs touching at their endpoints leave a missing site. Reaching exactly l+1 does not suffice, because it is the excluded endpoint of the anchor.

**Proof.** A successful chain overlaps strictly and its union covers (l,l+1] as well as a neighborhood of l+1, so its projection covers the circle. Conversely suppose a minimum cover exists, choose an anchor in that cover containing 0, and lift its remaining arcs as described. No covering arc can be contained in another selected arc (otherwise discard it), so the circular ordering by left endpoint also orders the right endpoints strictly (including across copies of the periodic sequence). Every successive pair overlaps strictly, since otherwise the gap/touch point cannot be covered by any earlier or later interval in that ordering. The chosen cover therefore provides a feasible increasing-reach chain terminating beyond l+1. The standard farthest-reach exchange/induction now proves greedy uses at most as many arcs: after each successive chosen arc its right reach is at least that attained at the same step of any comparison chain; if that step has already been reached or passed, no extension is needed. Every anchor is a distinct physical arc; no arc is repeated in its single-period list. Taking the best anchor proves exact minimum.

For nonnegative weights per physical arc, replace greedy by a shortest path in the finite DAG of lifted arcs, with edge I->J iff J's right endpoint exceeds I's, J's left endpoint is strictly below I's right endpoint, and J's left endpoint is >=l. Vertex weights charge actual selected arcs. Add a sink at right reach >l+1. A minimum weighted feasible chain after deleting redundant arcs gives exactly the same minimum-cover argument. This does not minimize distinct OWNER speeds: charging an owner only once despite using several disconnected arcs is a different optimization problem.

## Application to physical LRC
At floor h∈(0,1/2), each danger set D_v is the union of v named open arcs centered at j/v with radius h/v. Hence a full open cover certifies M<h, not merely p_0=0. Exactly one arc per speed contains 0 strictly, so the greedy needs at most m anchors, with O(sum v) physical intervals and rational endpoint comparisons. For an unsuccessful cover, a rational endpoint/midpoint sweep returns an actual uncovered time. This addresses the source's proposed primal-dual fork exactly, with a pseudo-polynomial physical certificate, not a polynomial-bit bound. The [fixed-mover ILP/compiler](https://github.com/eliottcassidy2000/each-problem/commit/754d2cb3246c2c947e7b4f0d12945b4ed2473a30) is the separate polynomial-bit per-input method.

A positive maximum of the lower envelope of distance tents cannot require the source's same-slope pair tie as its only certificate: if every active branch has the same slope sign, a small movement in that direction increases the minimum; at an actual maximum either a tent peak or an opposite-slope active tie occurs. Thus self-pair peaks and sums v_i+v_j suffice. This is separate from the unproved bounded-height denominator classification.

## Exact small open-arc replay

The following generic rational circle banks (not only LRC) compare greedy with complete enumeration of arc subsets. On a denominator-D endpoint grid, testing all integral and half-integral points is exact for open coverage, including boundary ties.

```js
function cover(A,D,mask){
 for(let x=0;x<2*D;x++){
  let yes=false;for(let i=0;i<A.length;i++)if(mask>>i&1){
   let [s,len]=A[i],r=(x-2*s+2*D)%(2*D);if(r>0&&r<2*len){yes=true;break}
  }if(!yes)return false
 }return true
}
function greedy(A,D){
 let best=Infinity;
 for(let i=0;i<A.length;i++){
  let [l,w]=A[i];if(!(l+w>D))continue;
  let B=A.map(([s,len],j)=>({j,s:s<l?s+D:s,r:(s<l?s+D:s)+len})).filter(a=>a.j!==i).sort((a,b)=>a.s-b.s);
  let R=l+w,k=0,p=0;
  while(R<=l+D){
   let far=R;
   while(p<B.length&&B[p].s<R){far=Math.max(far,B[p].r);p++}
   if(far===R){k=Infinity;break}R=far;k++;
  }best=Math.min(best,k+1)
 }return best
}
let count=0,full=0,seed=461;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let t=0;t<2000;t++){
 let D=12+rnd(6),m=2+rnd(7),A=Array.from({length:m},()=>[rnd(D),1+rnd(D-1)]);let b=Infinity;
 for(let M=1;M<1<<m;M++){let k=0;for(let z=M;z;z&=z-1)k++;if(k<b&&cover(A,D,M))b=k}
 let g=greedy(A,D);if(g!==b)throw Error("cover");full+=b<Infinity;count++;
}
console.log({count,full})
```
2000 banks, 1122 complete covers; all exact outcomes agree. Compare [the compactness-versus-construction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md). No global LRC proof is claimed.
