# Transfer 5383–5385: When a three-choice seam really is one determinant

Archive entries [5383–5385](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5385-L5387):
- [S320's labelled second wedge jet](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/F1_WEDGE_JET.md) detects whether two edges form a physical path, which a first moment cannot see.
- [S321's square-sum ear swap](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/SQUARE_OVERLAP_PORTS.md) distinguishes connecting both pairs from accidentally closing one.
- [S322's prime 4+6 boundary](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session322_target_inverse_prime_channels_20261113/PRIME_SELECTION_4_PLUS_6.md) distinguishes connected optional selections from spanning paths, with three forced leaves giving the obstruction.

These are three examples of the [atlas's local-geometry/global-compatibility distinction](https://github.com/eliottcassidy2000/abstract-structures#readme). The present calculation extends [Weil's interlacement response](https://github.com/eliottcassidy2000/each-problem/commit/0e721b059f0e2b001c26d7e80321eb33f168d009) and the subsequent [weighted degree-two kernel](https://github.com/eliottcassidy2000/each-problem/commit/824061d65c981c45afdfa970da05ae82cdcb06f2), not arbitrary three-contact square-sum legality.

## Literal split and projection

Fix a directed cyclic seam anchor on named path arcs. At a marked block of size three, call the anchor's transition sites a,b,c. Allow the anchor bijection or a swap of the successors at a,b or at a,c; do not allow both. Split site a into consecutive binary sites a_u,a_v, with a dummy arc between them. The binary option u swaps successors at a_u,b, and v at a_v,c. Contracting the dummy arc returns the three stipulated bijections, since the inactive half of the split just passes the traversal through. Any other blocks of size two supply their ordinary binary swaps. Repeat for disjoint marked blocks. With at most one selection per pair there is no dummy-only directed cycle: each dummy leaves for an original arc whether its second site is active or not. Thus contraction preserves the number of cycles. Selecting both is a genuine *fourth* local permutation after contraction, not the same physical problem; one can check this by following the three exits.

Let J be the directed skew interlacement matrix after all splits, W the diagonal of individual weights, and F=det(I+WJ). By the [orientable bouquet determinant](https://arxiv.org/html/2607.19713v2), every coefficient is exactly zero or one for the corresponding literal one-cycle state, so there is no cancellation among illegal states. Delete the terms containing both sibling variables u,v for any marked pair to obtain the legal partition function. Equivalently substitute the two weighted alternatives as w_u z_i,w_v z_i, take the determinant over Z[w,z]/(z_i^2) with one z_i per three-choice block, and finally sum the surviving z-coefficients. This last sum is not ring evaluation at z_i=1 before forming the determinant.

An ordinary alternative for g three-choice blocks and nonnegative weights uses the existing inclusion kernel K=I−(I+WJ)^(-1). If P_i={u_i,v_i}, the legal partition function is

    F · sum_(I⊆[g]) (−1)^|I| det K[union_(i∈I) P_i].

Indeed inclusion–exclusion deletes all states with an illegal sibling pair; the named kernel computes every intersection. This takes at most 2^g small principal minors after one inversion. Neither expression is a polynomial-time claim when g grows without bound.

## Sharp no-projection test

One ordinary determinant F counts legal closures for all weights if and only if **at each sibling pair u,v, the two chords do not cross and the two signed rows on all outside chords have rank at most one**.

Necessity: crossing makes the two-switch principal determinant J[{u,v}] equal 1. For a noncrossing pair, if an outside pair x,y witnesses row rank two, then the four-switch Pfaffian, up to sign, is J_ux J_vy−J_uy J_vx. The term using uv is zero; the square of the displayed minor is nonzero and hence 1. In either case a forbidden one-cycle monomial survives unprojected, even at any strictly positive weights. Sufficiency: when uv is zero and the two outside rows have rank at most one, those rows are dependent in every principal submatrix containing u,v (their internal two entries are both zero). Every forbidden coefficient vanishes. The same argument works with many sibling pairs, because proving a coefficient zero only needs one of its forbidden pairs.

If a particular split order crosses the sibling pair, exchanging its two adjacent half-sites toggles uv and leaves the outside rows, up to orientation gauges, unchanged. Thus rank two off the pair obstructs *both* split orders, whereas rank at most one admits a noncrossing order. This is a sharp test for the split construction, not a necessary condition for every conceivable determinant formula.

Concrete smallest noncrossing obstruction: double word 01202313, pairing 1 and 2 as alternatives for one original size-three block. Their first occurrences are adjacent and they do not cross. No two-switch state using both is legal even in the unconstrained chart, yet the all-four state closes. There are five unconstrained and four legal one-cycle closures at equal weights. Four chords are necessary to witness failure when siblings do not cross, since all odd skew principal determinants vanish. The comparison is at fixed port budgets and fixed named cover, not a Chan–Pak solution.

## Literal contraction replay

```js
console.log((function(max) {
let charts=0,states=0,safe=0,firstBad=null;
function one(p){let z=p[0],l=1;while(z){z=p[z];l++}return l===p.length}
for(let n=2;n<=max;n++){
 function walk(W,left,next){
 if(W.length<2*n){for(let i=0;i<=next&&i<n;i++)if(left[i]){left[i]--;W.push(i);walk(W,left,Math.max(next,i+1));W.pop();left[i]++}return}
 const F=left.map((_,i)=>W.indexOf(i)),L=left.map((_,i)=>W.lastIndexOf(i));
 const J=F.map((a,i)=>F.map((b,j)=>a<b&&b<L[i]&&L[i]<L[j]?1:b<a&&a<L[j]&&L[j]<L[i]?-1:0));
 for(let p=0;p+1<W.length;p++){
  let u=W[p],v=W[p+1];if(u===v||F[u]!==p||F[v]!==p+1)continue;charts++;
  let dummy=p, i=L[u],j=L[v],isSafe=J[u][v]===0;
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==u&&a!==v&&b!==u&&b!==v&&J[u][a]*J[v][b]!==J[u][b]*J[v][a])isSafe=false;
  let bad=false,raw=0,legal=0;
  for(let m=0;m<2**n;m++){
   states++;let s=W.map((_,k)=>(k+1)%W.length);
   const prev=k=>(k+W.length-1)%W.length;
   function sw(a,b){[s[a],s[b]]=[s[b],s[a]]}
   for(let a=0;a<n;a++)if(m>>a&1)sw(prev(F[a]),prev(L[a]));
   const ok=one(s);raw+=Number(ok);
   if((m>>u&1)&&(m>>v&1)){bad ||= ok;continue;}
   legal+=Number(ok);
   let t=W.map((_,k)=>(k+1)%W.length);
   function skip(k){return k===dummy?t[dummy]:k}
   const tails=W.map((_,k)=>k).filter(k=>k!==dummy);
   t[prev(p)]=p+1;
   function swap(a,b){[t[a],t[b]]=[t[b],t[a]]}
   if(m>>u&1)swap(prev(p),prev(i));
   if(m>>v&1)swap(prev(p),prev(j));
   for(let a=0;a<n;a++)if(a!==u&&a!==v&&(m>>a&1))swap(prev(F[a]),prev(L[a]));
   for(const a of tails)if((s[a]===dummy?s[dummy]:s[a])!==t[a])throw Error("contracted transition");
   if(ok!==one(tails.map(a=>tails.indexOf(t[a]))))throw Error("cycle");
  }
  if(isSafe===bad)throw Error("rank criterion");
  safe+=Number(isSafe);
  if(!firstBad && bad && !J[u][v])firstBad={word:W.join(""),u,v,raw,legal};
 }
 }
 walk([],Array(n).fill(2),0);
}
return {charts,states,safe,firstBad};
})(5));
```

The replay finds 2,752 adjacent-first-split charts through five chords, checks 84,168 binary switch states, and finds 1,014 safe charts. Eligible states are checked against actual contracted successor permutations, and all charts against the signed outside-row test.
