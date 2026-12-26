# Exact labeled converse distances in a cospectral lexicographic family

There are at least 2^k distinct labeled directed-triangle-interchange distances to the converse among regular cospectral tournaments of order 9^k and vertex connectivity 4·9^(k−1). No statement about absolute Hamilton-count attainment or unlabeled distances is needed.

Use the nine-site regular founders A and B from the [cospectral blowup construction](./cospectral-blowup-converse-distance-quadratic-gap.md). Their labeled converse distances are 14 and 12. The direct verification below supplies a signed certificate and a realizing sequence for A, and a triangle partition for B. In particular the earlier packing argument's quadratic lower bound is sharpened here by a certificate for the actual reversal sequence, not only the original triangle packing.

## The signed certificate and product rule

A skew-symmetric function ω on pairs of distinct vertices is feasible if its absolute circulation about every unordered triple, taken in either cyclic order, is at most 1. For a tournament T, sum ω along its directed arcs. A triangle reversal changes the sum by at most 2. The converse negates the sum, so a nonnegative value P is a lower bound for labeled converse distance.

On A, the integers w in the verification are indexed by unordered pairs and attached with positive sign in the original direction. For each of the 168 possible cyclic directions on a triple, let r count arcs reversed relative to A. The signed sum of w in that direction is at most r. Thus ω in the original direction given by (2w+1)/3 has signed circulation at most 1, and the opposite cyclic direction gives the opposite inequality. The sum over A is 14 because the weights sum to 3. The supplied legal 14-step reversal makes the certificate tight. For B the weight 1/3 in each original direction is feasible and gives 12, realized by the displayed triangle partition.

If T and F both admit tight certificates, with |T|=n and |F|=t, their lexicographic product does too, and
`d(T[F], converse)=t² d(T,converse)+n d(F,converse)`.
For the lower bound, lift ω_T to inter-fiber arcs and use ω_F inside each fiber. On a triple with two vertices in one fiber, the two inter-fiber terms cancel. Thus feasibility holds for every triple. For the upper bound, each outer flip of three cyclically related fibers is realizable by t² directed-triangle reversals: labels a,b,a+b modulo t partition the cyclic tripartite arcs into triangles. After performing all outer flips, reverse the internal fibers using their own optimal paths.

## Same spectrum, different distances

For a word of length k with A or B at position j (outermost first), repeated application of the product rule gives
`d = binom(9^k,2)/3 + 2 sum_{j carrying A} 9^(2k−j−1)`.
The sums are distinct by base-nine expansion. Regularity is preserved. For the skew matrix S_T⊗J_t + I_n⊗S_F, the block-constant subspace has spectrum t times the outer spectrum, and the zero-sum fiber subspaces supply the remaining spectrum from the inner factors. This gives the same spectrum for every word since the two founders are cospectral. Both founders have vertex connectivity four. A smaller-than-4t deletion leaves a strongly connected quotient on nonempty fibers, and any path through that quotient lifts. Deleting all four out-neighbor fibers of a fixed outer vertex supplies the matching cut. Hence the asserted connectivity also holds.

## Base-certificate replay

```js
const A=[30,60,216,368,480,389,163,267,71], B=[30,60,232,368,420,449,147,267,71], w=[1,-1,-2,-2,1,0,1,2,-1,-2,-2,-2,0,1,2,0,0,-1,1,0,0,1,1,2,-2,0,1,2,1,0,0,1,0,0,0,0], moves=["015","026","038","047","127","135","146","568","367","345","248","235","178","157"];
const assert=(ok)=>{if(!ok)throw Error("certificate failed")};
const edges=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)edges.push([i,j]);const weight=(i,j)=>w[edges.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j))];
assert(w.reduce((s,x)=>s+x,0)===3);
let checks=0;
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)for(let k=j+1;k<9;k++){
  const initial=[A[i]>>j&1,A[j]>>k&1,A[k]>>i&1], weights=[weight(i,j),weight(j,k),weight(k,i)];
  for(let b=0;b<2;b++){let r=0,c=0;for(let t=0;t<3;t++){const s=initial[t]===b?1:-1;r+=(s<0);c+=s*weights[t]}assert(c<=r);checks++;}
}
const C=A.slice();for(const move of moves){const [i,j,k]=[...move].map(Number),b=C[i]>>j&1;assert(b===(C[j]>>k&1)&&b===(C[k]>>i&1));for(const [s,t] of [[i,j],[j,k],[k,i]]){C[s]^=1<<t;C[t]^=1<<s;}}
assert(C.every((x,i)=>x===(A[i]^511^(1<<i))));
const used=new Set(); const ts="015 258 234 357 456 678 026 038 047 127 136 148".split(" ");for(const tr of ts){const [i,j,k]=[...tr].map(Number),b=B[i]>>j&1;assert(b===(B[j]>>k&1)&&b===(B[k]>>i&1));for(const p of [[i,j],[j,k],[i,k]]){assert(!used.has(p.join()));used.add(p.join());}}assert(used.size===36);
console.log({checks,A_distance:moves.length,B_distance:ts.length});
```
