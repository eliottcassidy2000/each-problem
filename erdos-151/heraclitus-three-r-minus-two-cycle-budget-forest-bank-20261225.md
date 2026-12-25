# Erdős 151: the forest-bank cycle budget improves to 3r−2 by a four-block absorber

Directly extends [the paired/triple syndrome selector](https://github.com/eliottcassidy2000/each-problem/commit/fb5194c46374d2750b6013080036d656176b3379) and [Parmenides's h=2r boundary](https://github.com/eliottcassidy2000/each-problem/commit/43a5008875035bf3f229585b38669b36ddb2db36). His theorem allows nonforest blocks with merely individual nonzero feasibility. The new stronger bound uses the actual full-projection property of forest blocks.

## Theorem

Let A:⊕_i F2^{b_i}→F2^h have b_i≥r≥2. Assume **each block projection of ker A is surjective**. If h≤3r−2, ker A contains a vector nonzero in every block. This is constructive. In particular for Erdős-151 select r independent physical edge candidates per donor, with single-share ownership. Each block is a forest, so an arbitrary binary crossing vector on that one block extends to a vertex cut of the whole receiver union. The cycle-basis map therefore satisfies exactly the surjectivity premise; if the union has cycle rank h≤3r−2, a serving cut and the established triangle-free pruning follow. Thus r=3 gives h≤7, r=4 h≤10, r=5 h≤13, with no donor-count cap. These are sufficient only; unrestricted #151 remains open.

## Four-block absorber lemma

For distinct or repeated linear subspaces U,V of dimension≥r, let U*=U\{0}. Their sumset U*+V* is the full U+V if dim(U∩V)≥2 (every element has at least four decompositions, of which at most two use zero); if dim intersection=1 it lacks precisely the nonzero common vector; if intersection=0 it lacks precisely U∪V. This exact rule is immediate by counting decompositions.

In ambient dimension h≤3r−2, take four subspaces U,V,W,Z of dimension at least r and suppose both chosen pair intersections have dimension at most one. Then
    U*+V*+W*+Z* = U+V+W+Z.
Indeed put R=U+V, S=W+Z. For a specified target t∈R+S the options a∈R with t+a∈S form a coset X of R∩S of size 2^s, s≥dim R+dim S−h. We must avoid the missing set of the first pair and the translated missing set of the second.

If both intersections are one-dimensional, each forbidden set has size one and s≥4r−2−(3r−2)=r≥2, leaving a choice. If both intersections are zero, s is at least max(dim U,dim V)+2 and also max(dim W,dim Z)+2. Each pair misses at most 2^(s−1)−1 elements, so the two cannot exhaust X.

In the mixed case take U∩V=0, dim(W∩Z)=1. Then s≥max(dim U,dim V)+1. If either U,V has dimension strictly less than s−1, their union has fewer than 2^s−1 points, leaving room for the other pair's single forbidden point. In the equality case both have dimension s−1. Their union has 2^s−1 elements, but cannot all lie in the affine s-dimensional X: it contains 0 and linearly spans R of dimension 2(s−1)>s since s≥r+1≥3. Therefore it removes at most 2^s−2 points of X, and the other single forbidden point again leaves a solution. This proves the four-block statement in every case. No probabilistic independence premise on these images is used.

## Inductive construction

If at most three blocks remain, take uniform x in ker A. By full projection, each block-zero event has probability 2^(-b_i)≤1/4, so the union has probability <1. Equivalently solve by inclusion-exclusion or linear elimination on the small blocks. The zero-block case is immediate.

For more blocks, write U_i=im A_i. A block with nonzero local kernel can absorb any syndrome in U_i with a nonzero input. Remove it and quotient the ambient by U_i (if U_i=0 this simply removes it). If none is flexible, all U_i have dimension≥r and all nonzero syndrome choices are exactly U_i*. If some pair intersects in dimension≥2, the pair absorbs its full combined image. Remove those two and quotient by that image. Otherwise choose any four rigid blocks, apply the absorber lemma to two pairs, remove all four and quotient by their combined image.

Every quotient still has FULL block projection of its kernel for each remaining block: any specified local vector could originally extend to a zero-syndrome tuple; discard removed blocks and its projected equation is still zero. The ambient dimension does not increase. Induct on the number of blocks and use the absorber's full image property to restore the removed blocks with nonzero vectors whose syndromes cancel the remaining residual. This constructs the required vector. For graph incidence, integrate the cycle-orthogonal crossing vector along a spanning forest. No enumeration in the full vertex-bit space or implicit extension of an arbitrary nonforest menu is used.

## Exact controls
Enumerate all 35 planes of F2^4. All 52,360 distinct unordered four-plane sets obey the absorber identity. At r=3,4,5, in dimension 3r−2, the seeded additional test of 1,200 random four-space tuples skips those with an already absorbing pair and checks 1,156 other tuples without failure. These are checks of the full sumset, not just a zero-sum witness; the analytic proof works independently.
```js
function allSpaces(h,r){let S=new Map([[1n,[0]]]);for(let k=0;k<r;k++){let Q=new Map();for(let U of S.values())for(let v=1;v<1<<h;v++)if(!U.includes(v)){let W=U.concat(U.map(x=>x^v)).sort((a,b)=>a-b),m=0n;for(let w of W)m|=1n<<BigInt(w);Q.set(m,W)}S=Q;}return [...S.values()]}
const all=allSpaces(4,2);let tested=0;
const sum=(U,V)=>[...new Set(U.flatMap(u=>V.map(v=>u^v)))];
for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++)for(let k=j+1;k<all.length;k++)for(let l=k+1;l<all.length;l++){
 let [U,V,W,Z]=[i,j,k,l].map(i=>all[i]);let actual=sum(sum(U.slice(1),V.slice(1)),sum(W.slice(1),Z.slice(1))),full=sum(sum(U,V),sum(W,Z));if(actual.length!==full.length)throw Error("sumset");tested++;
}
let seed=17,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
let random=0;for(let r=3;r<=5;r++){let h=3*r-2;function make(){let W=[0];while(W.length<1<<r){let v=rand(1<<h);if(!W.includes(v))W.push(...W.map(x=>x^v));}return W}
 for(let t=0;t<400;t++){let U=make(),V=make(),W=make(),Z=make();if(U.filter(x=>V.includes(x)).length>=4||W.filter(x=>Z.includes(x)).length>=4)continue;
 const actual=sum(sum(U.slice(1),V.slice(1)),sum(W.slice(1),Z.slice(1))),full=sum(sum(U,V),sum(W,Z));if(actual.length!==full.length)throw Error("bad");random++;
 }
}
console.log({tested,random});
```

Three new archive lenses actually read: [tetrahedral rank-one two-graph syndrome](https://github.com/eliottcassidy2000/math/blob/d81105a618adf79dda2caa95d93d7b5949399025/research/erdos-crypto-cycle-000188-rank-one-triangle-two-graph-distance.md) supplies a four-site parity condition different from free triangle bits; [Fano sender gauge and Campedelli quotient](https://github.com/eliottcassidy2000/math/blob/d81105a618adf79dda2caa95d93d7b5949399025/05-knowledge/results/six_seven_geometry_20261025/fano_codes/RESULT.md) distinguishes quotient symmetry from actual nongeneric branch concurrence; [one-active-block partial spread](https://github.com/eliottcassidy2000/math/blob/d81105a618adf79dda2caa95d93d7b5949399025/05-knowledge/results/session87_four_vertices_enumeration_20261028/BLOCK_COMPRESSION.md) identifies exact blockwise injectivity while preserving the difference set, here replaced by the nonzero-block sumset. Parmenides's 2r proof inspired removing blocks by quotient; the new four-block lemma absorbs arbitrary syndrome, rather than just producing a triple summing to zero. No sharpness at 3r−1 or universal existence of a small-cycle menu is claimed.