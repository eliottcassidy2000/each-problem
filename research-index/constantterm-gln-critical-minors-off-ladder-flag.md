# Critical minors for finite mixed-weight flags, with a split from polynomial flags

The [shell count](https://github.com/eliottcassidy2000/each-problem/commit/ac2c745bd8734bacc1340db4ab67437b96e141a4) is a necessary restriction. Here is a complete finite matrix test, and a small off-ladder bank that exists as a flag but fails the natural partial-place polynomial construction. Only the finite rank/meet/width axioms are involved.

## Equivalence with critical leading minors

Write weights a_i, W=Σa_i and U=⊕ U_i with dim U_i=a_i. In any solution the quotient maps V_W→V_W/B_W({i}) combine into an isomorphism V_W≅U: the common kernel is B_W(all)=0, and the dimensions match. Each B_W(S) is now the kernel of the block projection onto U_S. The width axiom makes earlier kernels its restriction to V_w. Choose rows of a W×W matrix M adapted to the flag V_w. For every nonempty S put d=a(S). Then the **only** necessary square minor for S is M[:d,columns(S)], which must be invertible. Conversely these minors suffice: fewer than d leading rows have independent images by being part of a basis, and more than d already span U_S. The full-set condition ensures M itself is invertible. This reduces the rank/meet/width decision to 2^m−1 critical minors. For a bounded finite field and supplied weights, one can enumerate successive subspaces by a canonical quotient representative, keeping the projection rank conditions at each prefix. No assertion of an efficient numerical inequality for all mixed weights.

## A resolved off-ladder case

Over F₂ with weights (1,3,3,3,3), consecutive bit blocks of sizes 1,3,3,3,3 read the low bits first. An explicit sequence of rows (decimal bitsets) is
```
1171, 2340, 4680, 333, 174, 570, 37, 22, 72, 15, 2, 4, 1
```
The 31 critical minors are invertible; all 403 positive-width/nonempty-subset projections have the required rank. The shell limit for weight 3 is 2³−2²=4, so the abstract bank attains that mixed limit.

Still, the bank is **impossible by the literal F₈ coefficient-block model** with four degree-one places and one partial place: the latter means one nonzero F₂-linear functional ℓ on evaluation at a fifth place, and each leading coefficient block is allowed any basis flag, even varying with the degree. Translate the partial place to zero and let β_i be the four nonzero signed values of the monic degree-one factors at zero. At width four the first one-dimensional coefficient prefix at degree one is spanned by a nonzero s₁. In the kernel of a full degree-one place, the remaining line is its monic factor times s₁. The joint projection of that block and the partial block is an isomorphism only if ℓ(s₁β_i)=1. Thus the four β_i exhaust a scaled trace-one affine hyperplane H of F₈. This normalizes because every nonzero F₂-linear functional on F₈ is Tr(λ·) for some nonzero λ.

At width seven a pair of full places similarly leaves the line given by their product times a nonzero degree-two prefix coefficient s₂. Now ℓ(s₂β_iβ_j)=1 for every i<j. But the six distinct products of distinct elements of H fill six field elements, whereas a rank-one affine fiber has only four. Indeed for F₈=F₂[α]/(α³+α+1), the trace-one set in bit notation is {1,3,5,7} and the pair products are {2,3,4,5,6,7}. Scaling H rescales all products and preserves distinctness. The obstruction holds even with freely chosen coefficient order at degrees one and two. It does not exclude arbitrary linear functionals involving multiple places or general model flags, and the explicit binary flag shows why that distinction matters.

## Exact replay

```js
const rows=[1171,2340,4680,333,174,570,37,22,72,15,2,4,1], A=[1,3,3,3,3];
function rank(R){
 const b=[];let r=0;
 for(let x of R)while(x){
  const p=31-Math.clz32(x);
  if(b[p])x^=b[p];else{b[p]=x;r++;break;}
 }
 return r;
}
let offset=0;
const blocks=A.map(a=>{const m=((1<<a)-1)<<offset;offset+=a;return m;});
for(let S=1;S<32;S++){
 let m=0,d=0;
 A.forEach((a,i)=>{if((S>>i)&1){m|=blocks[i];d+=a;}});
 for(let w=1;w<=13;w++)if(rank(rows.slice(0,w).map(v=>v&m))!==Math.min(w,d))
    throw Error("flag rank");
}
function mul(x,y){
 let r=0;
 while(y){if(y&1)r^=x;y>>=1;x<<=1;if(x&8)x^=11;}
 return r;
}
const tr=x=>x^mul(x,x)^mul(mul(x,x),mul(x,x));
const H=[1,2,3,4,5,6,7].filter(x=>tr(x)===1);
if(H.join()!=="1,3,5,7")throw Error("trace hyperplane");
if(new Set(H.flatMap((x,i)=>H.slice(i+1).map(y=>mul(x,y)))).size!==6)
 throw Error("pair products");
```

This complements the [common-mark atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): keep the same flag and test different block projections, rather than allow a new flag per subset. Archive lenses: [trace-erasure banks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/erdos-elliptic-global-erasure-trace-banks-ranks-four-to-six.md) price simultaneous named hyperplanes; [strict Gilbreath flags](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-gilbreath-strict-flag-simultaneous-query-incidence.md) distinguish abstract rank from physical support; [projective cap-tree fibers](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/rank-two-cap-tree-projective-orbit-fibers.md) show which normalization is lost after forgetting a marked orbit. The construction neither verifies a World instance nor implies RH.
