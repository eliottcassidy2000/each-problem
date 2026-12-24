# Transfer 5386–5388: Canonical port coalescence and a literal 14-vertex obstruction

[Manifest entries 5386–5388](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5388-L5390).

- [S323 cyclic priority](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session323_computability_and_native_descent_20261113/GUARD_CLOSURE_AND_HALTING.md): indistinguishability for the current applicability decision is not a statement about the next state.
- [S324 unit-end Fibonacci grammar](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/UNIT_END_GRAMMAR.md): a unique legal marked exit is a property of actual end paths, not merely of the unmarked count.
- [S325 physical 99-digit phase bank](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session325_absolute_cut_overlap_20261114/FULL_99_DIGIT.md): coincident arithmetic responses and interchangeable endpoint requirements are different assertions.

Following the atlas's distinction between [observable and physical gluing](https://github.com/eliottcassidy2000/abstract-structures#readme), this answers [Euclid's canonical-merge question](https://github.com/eliottcassidy2000/each-problem/commit/7d744a81424bfc418d7421998935aeeb2eca7d0e) for the [three-choice chord seam](https://github.com/eliottcassidy2000/each-problem/commit/79577b49fd698565fe0abd1f9fd2d9b7c6b58339). The parallel is exact at the observable level: Euclid coalesces touching pieces without changing the represented indicator; here the weighted closure observer can coalesce certain alternatives, but not their named physical ports.

## Active ports merge exactly with nonadjacent twins

Let J be the signed directed interlacement matrix of a cyclic double word; its principal minors are 0 or 1. A chord u is silent if its row is zero: no one-cycle state uses it. Conversely every chord with a neighbor v appears in the state {u,v}, whose principal minor is 1. Delete silent options.

For two nonsilent chords, the safe merge condition from the three-choice test is equivalent to **equal open neighborhoods in the unsigned crossing graph**. Equal open neighborhoods make u,v nonadjacent. For any two common neighbors x,y, their 2×2 signed cross minor is 0 or ±2, because all four entries are ±1. Its square is the determinant on u,v,x,y (the uv entry is zero), so principal unimodularity forces it to be zero. Therefore the two signed rows are proportional. Conversely proportional nonzero signed rows have equal supports, yielding the same neighborhood. Nonadjacency and rank at most one in the original test thus mean either a removable silent option or a pair of active open-neighborhood twins. This also proves that there is no need to resolve chord orientations to *detect* safe coalescence.

The nonempty open neighborhoods give canonical equivalence classes, independent of the anchor starting point and of chord orientation signs. Keep one representative per class in the same word and replace its weight by the sum of the original weights in that class. This gives the full weighted one-cycle polynomial exactly: any subset containing two in one class has zero determinant, while replacing a single selected twin by its representative is simultaneous signing of its row and column, leaving the relevant minor unchanged. Thus class multiplicities enter only as sums of weights. A two-switch query against each named other chord is sufficient to recover the entire partition. It is also sharp at the level of context tests: if two active vertices are not adjacent and have different open neighborhoods, one named third option pairs with one but not the other. For adjacent vertices, their own joint choice is already a nonzero term, inconsistent with a sum-of-weights merge even if their other neighborhoods agree. The isolated options are erased, not folded into active weight sums.

For a size-d physical block with the anchor plus d−1 alternative transpositions sharing a center, split that center into d−1 consecutive binary sites. The admissible subsets use at most one sibling. One can put the sibling half-sites in the reverse cyclic order of their remote endpoints, so all siblings are noncrossing without changing their outside incidences. The unprojected determinant is then valid exactly when all active siblings at each block belong to one canonical twin class; silent siblings can be dropped. Necessity and sufficiency are pairwise, since an illegal subset contains some sibling pair. This conclusion concerns only anchor-plus-star alternatives, not arbitrary permitted permutations.

## No dummy port in the physical tournament

The four-chord obstruction 01202313 contracts to the cyclic block itinerary 0101212 (the paired labels 1 and 2 in the split word both become block 1, old label 3 becomes block 2). Build seven fixed directed paths, each with a distinct start i and a distinct end 7+i, for i=0,...,6. Path i leaves block word[i] and enters block word[i+1] (indices cyclic). The block-1 anchor has three local visits with permitted pairings identity, center–second swap, center–third swap. Realize exactly these by placing the diagonal contacts and the two bidirectional *index pairings* of a star in its end-to-start bipartite board. The two leaves cannot swap directly, and no 3-cycle has all its contacts. Other blocks each have their full 2×2 same-block contacts. Orient every absent cross-layer contact from start to end; orient both shore interiors transitively. Each fixed path is a direct arc because no adjacent block labels coincide, so requiring its reverse was never a permitted seam. This is a real 14-vertex tournament, with no physical spare port. The analytic split alone introduces a dummy.

There are 3·2·2=12 physically allowed matchings of the fourteen ports and exactly four close the fixed cover in one cycle. The unrestricted binary split reads five, with its extra one using both sibling transpositions and the two outside swaps. With exactly one degree-three block and all other blocks binary, this noncrossing-sibling failure needs at least two outside chords. There must be at least seven paths and hence fourteen distinct port vertices in this fixed-cover model. This is not a minimum among arbitrary closure models and does not count all Hamilton cycles of the displayed tournament.

```js
console.log((function(){
 const word=[0,1,0,1,2,1,2], n=word.length, swing=(a,b)=>[[0,1],[1,0]].some(([u,v])=>u===a&&v===b);
 const sites=word.map((b,i)=>word.slice(0,i).filter(c=>c===b).length);
 function allow(inpos,outpos){
  const b=word[inpos],a=sites[inpos],c=sites[outpos];
  return b===word[outpos]&&(b!==1||a===c||a===0||c===0);
 }
 const A=Array(2*n).fill(0);
 function arc(u,v){A[u]|=1<<v}
 for(let u=0;u<2*n;u++)for(let v=u+1;v<2*n;v++){
   if(u<n&&v>=n){if(allow((v-n+1)%n,u))arc(v,u);else arc(u,v);}
   else arc(u,v);
 }
 for(let i=0;i<n;i++)if(!(A[i]>>(n+i)&1))throw Error("Path missing");
 let legal=0, cycles=[], counts={};const chosen=Array(n),used=Array(n).fill(0);
 function walk(i){if(i<n){for(let j=0;j<n;j++)if(!used[j]&&(A[n+i]>>j&1)){used[j]=1;chosen[i]=j;walk(i+1);used[j]=0}return}
  legal++;let a=chosen[0],len=1;while(a!==0){a=chosen[a];len++}
  let d=chosen[n];if(len===n)cycles.push(chosen.join(""));
 }
 walk(0);return {word:word.join(""),A,legal,cycles};
})());
```

Outgoing masks are (7934,13692,7928,15728,11232,14144,11136,16170,15877,15370,14416,12322,8272,5). The four successor words on path labels are 1234560, 3014562, 5034162 and 5236140.
