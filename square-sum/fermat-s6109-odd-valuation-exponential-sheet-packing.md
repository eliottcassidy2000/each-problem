# S6109 — Sharp odd-valuation packing of separated square-sum sheets

Source: [Square25 dilation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_square25_dilation_20261123/SQUARE25.md). The archive builds two separated copies with offsets 1,3 using a height argument for the cross-sum offset 4. Here a different choice produces exponentially many copies by parity of valuation alone. PROVED for integer labels; the new extra sheets do not yet have certified strong tournament witnesses.

For M=4^k, k≥2, call an odd displacement d good if 0<d<M/2. A sheet pair gives labels Mv±d (requested height label−2) at each base vertex v=1,...,25. For any positive odd d in that range, edges within one sheet sign fail modulo 4; opposite signs form an edge iff v+w is a square. The graph is the same bipartite double cover, with the three diagonal edges at 2,8,18, independent of the value of d.

We want a family d so every pair d≠e satisfies v2(d−e),v2(d+e) odd (integers have valuation <2k here). This is an exact sufficient obstruction for every cross-sheet square: adding M(v+w) cannot change that odd valuation. No size bound on v,w is needed.

**Theorem.** The maximum number of distinct good displacements with this odd-valuation property is exactly 2^(k−1).

Construction: take residues
a=1+Σ_{j=1}^{k−1} ε_j 2^(2j+1), ε_j∈{0,1},
then d=min(a,M−a). The a's all lie in (0,M), are 1 mod4, and are distinct up to sign because their negatives are 3 mod4. For two a's the sum has valuation 1 and the difference has valuation the odd index of their first different bit. Folding a to ±d mod M swaps the two tests if needed and preserves valuations below 2k. Thus the 2^(k−1) positive d's have exactly the required pairwise property. The spacing bound d<M/2 ensures disjoint shifted labels for distinct v and d.

Upper bound: normalize the sign of each displacement to a residue a=1 mod4 in [0,M). Now for every pair, their first differing binary bit must have odd index (bits numbered from 0). In the LSD-first binary trie, the fixed first two digits permit only one path at levels 0 and 1; at every even bit index ≥2, each occupied prefix can have at most one child, because a split there would give an even valuation of the difference. At the k−1 remaining odd bit indices, the number of paths can at most double. Hence at most 2^(k−1) leaves. The construction attains it. This is an extremum in the explicitly stated odd-valuation-only design; other obstructions, including the source's separation of 1,3 at large scales, may allow more shifts.

Consequently the union of the 25-base sheet pairs gives exactly 2^(k−1) connected 50-vertex components, each isomorphic to the source's two-Hamilton-cycle graph. There are 25·2^k distinct shifted labels. Each component has the source's two cycles; their product gives 2^(2^(k−1)) independent cycle-cover choices, with no Hamilton path crossing all components. Any other finite base Q_n works by the same projection (connectedness and local Hamilton counts may differ). Applying this to the source's joined-scale base leaves the exact same disjoint family of connected components because the cross-displacement proof imposes no upper bound on base v+w.

## Verification
348,502 pairwise sum/difference valuation checks for k=2..10; 1,703,450 literal unordered vertex-pair square tests for k=2..6 and v=1..25, with zero discrepancies (4,154 actual edges across those five separate control graphs). Replay:
```js
for(let k=2;k<=6;k++){let M=4**k,r=[];
 for(let j=0;j<2**(k-1);j++){let a=1;
  for(let b=0;b<k-1;b++)if(j>>b&1)a+=2**(2*b+3);
  r.push(Math.min(a,M-a))}
 let v=r.flatMap((d,i)=>Array.from({length:25},(_,j)=>[[-1,j+1,i,M*(j+1)-d],[1,j+1,i,M*(j+1)+d]]).flat());
 for(let i=0;i<v.length;i++)for(let j=0;j<i;j++){let [a,x,t,n]=v[i],[b,y,u,m]=v[j];
  if(Number.isInteger(Math.sqrt(n+m))!==(t===u&&a!==b&&Number.isInteger(Math.sqrt(x+y))))throw Error([k,i,j]);}
}
```

## Bridges and the missing step
* The 25→50 double cover and three same-label reflection ports preserve named edges at every displacement.
* Odd-square brackets (p=2,3,11) involve actual size barriers; here the odd valuation is a modulus-local impossibility independent of size.
* The two independently expandable square-rail ports realize shifted heights in their particular strong templates. Extending the one-return path coefficient and constant banks to cover this much larger displacement set is a concrete new problem; numerical labels by themselves do not attain the height.
* Gauss's [fixed-support primitive-order receiver bound](https://github.com/eliottcassidy2000/each-problem/commit/afa4258f79387572d94a9cd74bc672e2e24d94e0) has the parallel capacity principle: one named register branches only where a physical local obstruction permits it. Here the trie bound is sharp without requiring an oracle for global tournament existence.
