# Erdős 151: a cycle-space budget serves arbitrarily many donors, by pairing and tripling syndromes

Extends the [binary receiver cut lemma](https://github.com/eliottcassidy2000/each-problem/blob/main/erdos-151/heraclitus-binary-receiver-cut-local-lemma.md) and [graphic spread obstruction](https://github.com/eliottcassidy2000/each-problem/commit/802b0bcd2aeebb34dc455200704cb700e3feeabf) by a different global invariant: the cyclomatic number of the physical menu graph rather than donor count. Same single-share ownership and functional-pruning premises are retained.

## The theorem

For each donor choose a forest of r≥2 distinct physical edge candidates from its menu over the disjoint receiver vertex blocks (possible whenever its menu graphic rank≥r). Different donors' edges are distinct in a receiver because single-share ownership names exactly one other maximal clique. Let G be the union of these chosen edges, partitioned into the m named donor blocks E_i. Its cycle-space dimension h=|E(G)|-|V(G)|+components(G), ignoring isolated labels if preferred.

If h≤2r−1, a single binary cut of each receiver serves every donor, **with no bound on m**. The same holds for arbitrary disjoint block sizes ≥r of simple edges, even if the selected block itself is not a forest. Therefore the established functional-pruning construction gives beta≥H(n) for this class of Erdős-151 ownership banks. This is a sufficient condition on a selected physical forest bank; it is not a promise that such a bank exists in every graph.

## Linear proof and constructive certificate

Let A be a binary cycle-edge incidence matrix whose rows form a basis for G's cycle space. The set of crossing indicators x on the named edges of G is exactly ker A: a cut is orthogonal to every cycle, and equality follows from dimensions or integrate x along a spanning tree in each component. All simple physical edges belong to a cut, so the coordinate projection of ker A to each nonempty block is nonzero (and is fully surjective when the block itself is a forest). Partition columns of A into A_i according to each donor. Serving means choose x_i≠0 for every i with sum A_i x_i=0.

Call a block flexible when ker A_i≠0, rigid otherwise. A flexible block can attain *any* syndrome in its image with a nonzero preimage: for zero choose a kernel vector, for nonzero every preimage already is nonzero. Each rigid block maps injectively onto U_i of dimension at least r in F2^h; it accepts exactly the nonzero syndromes of U_i.

- No rigid blocks: choose zero syndrome in every flexible block.
- Exactly one rigid block: some actual cut crosses an edge of it (choose one such edge and a singleton cut at an endpoint). Its syndrome is nonzero by injectivity. Keep the syndromes of that actual cut, and in each flexible block replace its local input by a nonzero preimage of the same syndrome. This preserves the global zero sum.
- An even positive number of rigid blocks: pair them arbitrarily. Every two U_i,U_j intersect in dimension at least 2r−h≥1, so choose a common nonzero vector and put it in both blocks; their pair sum is zero.
- An odd number ≥3: use one triple and pair the rest. For arbitrary U,V,W each dimension≥r in h≤2r−1 we can choose u,v,w, all nonzero, with u+v+w=0. Indeed if U∩W and V∩W have distinct nonzero representatives u,v, take w=u+v. Otherwise both intersections are the very same line L. If U∩V contains a vector outside L, then (U∩V)+L has dimension≥2 but does not itself ensure a triple; instead use the following dimension argument: if dim(U∩V)≥2, then choose the *third* intersection U∩V and one of the other intersections L as distinct nonzero representatives inside U. Their sum belongs to U and gives the required triple using one element from V and one from W. Thus the only remaining case is U∩V=L as well. Now dim(U+V)≥2r−1≥h, so U+V is the whole syndrome space. Choose w∈W\L (r≥2), express w=u+v. Neither u nor v is zero, since w belongs to neither U nor V. This gives the triple.

For every unassigned flexible block choose a nonzero kernel vector. Concatenating gives a cut vector x in ker A that crosses at least one menu edge for each donor. Integrating along a spanning forest recovers the actual vertex bits. This is constructive with Gaussian elimination; in particular no exhaustive search over the full vertex-bit space is needed.

A more local certificate when h is larger is immediately available: flexible blocks still cost nothing, and rigid blocks may be grouped into pairs with nonzero intersection and triples admitting nonzero zero-sum syndromes. A partition into such groups certifies a serving cut. It is a different sufficient test from the earlier subspace-cover donor-count bound. A near-perfect matching partition of K5 at r=2 has h=6, outside h≤3, consistent with the sharp obstruction. No sharpness at h=2r is claimed.

## Finite verification of the triple gate

All rank-r subspaces in F2^(2r−1) for r=2 and 3 were enumerated including repeated triple choices. The 7 and 155 distinct spaces give 12,118 unordered pairs with repetition and 632,794 unordered triples with repetition in total; each pair has a shared nonzero syndrome and every triple has the required nonzero zero sum.
```js
function spaces(h,r){
 let S=new Map([[1n,[0]]]);for(let k=0;k<r;k++){
  let Q=new Map();for(let U of S.values())for(let v=1;v<(1<<h);v++)if(!U.includes(v)){
   let T=U.concat(U.map(x=>x^v)).sort((a,b)=>a-b),b=0n;for(let x of T)b|=1n<<BigInt(x);Q.set(b,T);
  }S=Q;
 }return [...S.values()]
}
let checks=0,pairs=0;for(const [h,r] of [[3,2],[5,3]]){
 let U=spaces(h,r),names=U.map(a=>new Set(a));
 for(let i=0;i<U.length;i++)for(let j=i;j<U.length;j++){if(!U[i].slice(1).some(x=>names[j].has(x)))throw Error("pair");pairs++;}
 for(let i=0;i<U.length;i++)for(let j=i;j<U.length;j++)for(let k=j;k<U.length;k++){
  let ok=false;outer:for(let x of U[i].slice(1))for(let y of U[j].slice(1))if(x!==y&&names[k].has(x^y)){ok=true;break outer}
  if(!ok)throw Error("triple");checks++;
 }
}
console.log(pairs,checks)
```
The theorem is independent of this census.

Three archive lenses: [binary moment coset leader rank](https://github.com/eliottcassidy2000/math/blob/d81105a618adf79dda2caa95d93d7b5949399025/research/hadamard-gilbreath-binary-moment-fiber-rank-cooling-budget.md) shows why actual nonzero support constraints matter beyond parity rank; [signed incidence free-bit recovery](https://github.com/eliottcassidy2000/math/blob/d81105a618adf79dda2caa95d93d7b5949399025/05-knowledge/results/free_bits_signed_incidence_20261028/THEORY.md) keeps the jointly held syndrome rather than separate marginals; [cyclic/Singer complementary-line grid repair](https://github.com/eliottcassidy2000/math/blob/d81105a618adf79dda2caa95d93d7b5949399025/research/cauchy-crypto213-singer-cyclic-nonabelian-grid-repair.md) makes pairwise compatibility literal in a physical group chart. Compare [Shannon's shared predecessor capacity](https://github.com/eliottcassidy2000/each-problem/commit/e54077755c78407bae274f1e4851f9b5c421dc80): its flow reserves a common resource instead of spending it independently; the present exact syndrome partition balances the cycle resource. The unrestricted Erdős #151 remains open; the next question is whether ownership permits a low-cycle forest bank or a local syndrome grouping without a global cycle cap.