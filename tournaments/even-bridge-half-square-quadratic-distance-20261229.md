# Quadratic separation in the even-graph half-square

**Scope.** An all-order construction in the literal fixed-Hamilton-spine bridge of [boxeph S154](https://github.com/eliottcassidy2000/math/commit/1185a2e9b2e6510ea29c3ed2e0abe5efb3c12220). It strengthens the archived finite failure of map-proximity to equal flip-proximity. It is not a result about planar map graphs or a solution of Chan–Pak.

## Theorem

For every odd k>=3 there are two tournament classes on n=2k vertices adjacent in the even-graph-incidence half-square, for which the minimum number D of arc flips after any relabeling (even allowing converse) satisfies

    k(k-1)/2 <= D <= k(k-1)/2+2(k-1).

Their induced directed triangle counts are respectively 2(k-2) and k(k²-1)/3. One is not strong, the other is strong and nearly regular. In particular an HS edge can jump n²/8+O(n) arc flips. This gives the same lower bound for the archived minimum Hamming distance between fixed-spine tilings; the displayed upper bound is for arbitrary relabeling, not claimed for the fixed-spine restriction.

## Construction and proof

Use positions 1,...,2k with descending spine. Color k positions A and k positions B; reverse precisely the nonconsecutive arcs whose endpoints have the same color. The even graph of this tiling is the disjoint union of the cliques on the two color classes. Indeed, the fundamental cycles of all non-spine edges form a basis of the binary cycle space, uniquely prescribing its off-spine edges; both cliques are Eulerian because k is odd. Therefore the contiguous word A^k B^k and the alternating word (AB)^k yield exactly the same unmarked even-graph class 2K_k.

For the contiguous word, the two color blocks form the ordered join of two copies of a tournament that is ascending except for all consecutive arcs. Within each block, only consecutive triples are cyclic: a cyclic triple must have both its short consecutive-pair arcs reversed, and the third arc still ascending. Thus there are 2(k-2) cyclic triples. The scores in a block are k-i for 1<=i<=k, corrected by -1 at i=1 and +1 at i=k. All scores on the first block are <=k-2, and all scores on the second are >=k+1, since all second-block vertices dominate the first block. The sums within the low and high shores are k(k-1)/2 and k(k-1)/2+k² respectively.

In the alternating word label A_i,B_i at positions 2i-1,2i. Every within-color arc ascends and every cross-color arc descends. A_i has k-i wins on its own color and i-1 wins across, hence score k-1; B_i has score k. A mixed triple is cyclic precisely if its two same-color vertices straddle its opposite-color vertex. Summing over the separation of the equal-color pair gives the count 2 sum_{d=1}^{k-1} (k-d)d = k(k²-1)/3. The triangles A_i->A_(i+1)->B_i->A_i and B_i->B_(i+1)->A_(i+1)->B_i for 1<=i<k form an overlapping chain covering all vertices, proving strength.

For any correspondence to the alternating board, the absolute score discrepancy on the low shore alone is at least k(k-1)-k(k-1)/2=k(k-1)/2. On the high shore it is at least k²+k(k-1)/2-k²=k(k-1)/2. Each flipped arc can decrease the total absolute discrepancy by at most 2. This gives D>=k(k-1)/2. Converse preserves the nearly regular score multiset, so the same bound holds with converse allowed. The correspondence in which the i-th member of each contiguous color is sent to the i-th alternating member reverses just k(k-1)/2 cross-color arcs (A_i->B_j for j<i), together with 2(k-1) internal consecutive arcs. It gives the upper bound.

Thus the *unmarked* even landmark does not bound edit distance even at quadratic scale. A shared isomorphism class of the Eulerian graph is not a shared named collection of contacts. The lower coefficient n²/8 parallels the repository's eighth-wedge scale, but is a score-transport result, not a Collatz descent implication. The alternating member can also be recognized as the deleted-vertex cyclic interval tournament; the score proof does not need that identification.

## Strong-to-strong extension

The same quadratic scale can be made **strong at both ends** without adding vertices or a wrapper. Replace the contiguous word by A^(k-1) B^k A, still carrying the two-clique even graph. Write a_* for the final A. Every earlier A vertex a and every B vertex b belong to the triangle a -> a_* -> b -> a (the first arc is nonconsecutive and same color, the last two are descending cross-color arcs). Thus all vertices lie in the same strongly connected component.

Keep the color labels and move only the last A of the contiguous board across the entire B block. Exactly k cross-color arcs and the one internal arc from the previous A change, while all other arcs agree. The unrestricted flip metric modulo relabeling (and converse) obeys the triangle inequality. Consequently the strong split board and strong alternating board still have distance

    k(k-1)/2-(k+1) <= D <= k(k-1)/2+3k-1.

So their distance is again n²/8+O(n). This does not assert primeness or a sharp maximum over the entire fiber.

## Related archive and peer lenses

- [Folded half-tiling subcube](https://github.com/eliottcassidy2000/math/commit/3d84da02433d9f3d3a62efc0e3e4d005be5a0562) keeps a named involution when reducing the cube.
- [Parity decomposition of merged metagraph](https://github.com/eliottcassidy2000/math/commit/ad013e3d96bb62345887092632531a1f32d8b7b2) distinguishes the graph of metagraph lines from the even graph associated to a tile word; this construction uses the latter.
- [S154 contact layers](https://github.com/eliottcassidy2000/math/commit/1185a2e9b2e6510ea29c3ed2e0abe5efb3c12220) supplies the literal half-square convention.
- [Atlas common seam](https://github.com/eliottcassidy2000/abstract-structures/commit/14795b7cb0691a522adf0b9246f5ce7422a94be3) stresses joint registration.
- [Cauchy's double-coset gluing ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/ad0b21eb1a521dc7cc31ae18b29646b03a73f103) and [Lagrange's rigid-overlap quadratic ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/29a2339b61614e3b1b14172abd1744b41305e72a) are related but concern reconstruction count rather than edit distance of one even-graph fiber.

## Replay (JavaScript)

```js
let cycles=0, edges=0;
for(let k=3;k<=39;k+=2){
 let n=2*k;
 const build=inter=>{
  const c=Array.from({length:n},(_,i)=>inter?i%2:+(i>=k));
  const T=Array.from({length:n},()=>Array(n).fill(0));
  const E=Array.from({length:n},()=>Array(n).fill(0));
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let b=+(j-i>=2&&c[i]===c[j]);T[i][j]=b;T[j][i]=1-b;
   if(b){E[i][j]^=1;E[j][i]^=1;for(let l=i;l<j;l++){E[l][l+1]^=1;E[l+1][l]^=1;}}
  }
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(E[i][j]!==+(c[i]===c[j]))throw Error("E");edges++;}
  let ct=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++){
   ct+=+(T[i][j]===T[j][l]&&T[i][j]===T[l][i]);cycles++;
  }
  return {ct,sc:T.map(r=>r.reduce((a,b)=>a+b,0)).sort((a,b)=>a-b),T};
 };
 const a=build(false),b=build(true);
 if(a.ct!==2*(k-2)||b.ct!==k*(k*k-1)/3)throw Error("c3");
 if(b.sc.some((v,i)=>v!==k-1+(i>=k)))throw Error("scores");
 const d=a.sc.reduce((s,v,i)=>s+Math.abs(v-b.sc[i]),0)/2;
 const p=Array.from({length:n},(_,i)=>i<k?2*i:2*(i-k)+1);
 let dist=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)dist+=+(a.T[i][j]!==b.T[p[i]][p[j]]);
 if(d!==k*(k-1)/2||dist!==d+2*(k-1))throw Error("dist");
}
console.log({cycles,edges}); // 810160, 41838
```

Next: is the n²/8 leading scale maximal under an even landmark? Can two prime classes in the same bridge fiber attain the same scale?
