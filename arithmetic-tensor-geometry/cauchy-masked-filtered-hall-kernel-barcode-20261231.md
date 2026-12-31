# Masked filtration kernels: the exact Hall barcode and all feasible marked births

Read [M49862.lean w701961](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M49862.lean) through its final theorem. It supplies a nonzero finitely-supported kernel from weighted counting and a monotone height constraint. Heraclitus sharpened the complete nested mask to the persistent maximum prefix deficit. Here arbitrary named forbidden cells can be retained, with an exact simultaneous law and a characterization of *all* realizable marked kernel birth sets.

Let a finite ordered column set A={a1,...,an} and row set C carry any allowed bipartite incidence E, permitting zeros even in allowed positions. Order columns by nondecreasing height, resolving ties by the marked order. For prefix A_s write N(X) for the actual row neighborhood of any subset X of that prefix. Then every allowed matrix over every field satisfies
[
 \dim\ker M|_{A_s}\ \ge\ D_s=\max_{X\subseteq A_s} (|X|-|N(X)|).
]
There is one zero-one matrix achieving equality for every prefix simultaneously, over every field, and all its nonzero Smith factors are units over Z. In particular this also recovers the coarser height-only formula when the row neighborhoods are nested complete initial segments.

Proof. A subset X has rank at most |N(X)|. Hall's matching theorem gives maximum prefix matching size |A_s|-D_s. Process columns in order, augmenting the matching whenever possible. At each new column, if the maximum matching size increases the augmenting path must start at the new column, since the preceding matching was maximum. Such a path never leaves a previously matched column unmatched at the end. If the matching size does not increase, leave the new column unmatched. Thus a single final matching uses exactly the accepted column set and its restriction to every prefix matches the maximum number of prefix columns. Place one unit in each matched position and zero everywhere else. Every prefix consists of distinct coordinate columns and zero columns; every nonzero Smith invariant is one.

**All feasible marked birth sets.** Let B be any subset of column positions proposed as positions where the kernel dimension increases by one. The proposal is realizable iff A minus B has a matching into C. Necessity: for an actual permitted matrix, the columns that increase the prefix rank form an independent set. Some determinant minor on them is nonzero, so one permutation term is nonzero and gives a matching. Conversely any matching of those columns yields exactly the proposed prefix rank increments by unit placement. This works over any field, simultaneously realized by the same integral matrix. The full admissible birth family is the complements of independent sets of a transversal matroid; a scalar weighted total discards which actual subsets have a Hall deficit.

For integer heights t, sum the marked prefix jumps inside each same-height block. For 0<x<1, the least weighted kernel-basis series is (1-x) sum_{s>=0} x^s D_s by summation by parts. The same construction extends to locally finite infinite prefix banks with each column a finite row neighborhood: each finite accepted prefix is matchable, and finite-branching compactness gives one injection on the accepted infinite set, preserving all finite ranks. This is a statement about finitely-supported kernels, not completed infinite series.

The allowed entries must be permitted to vanish. If all marked positions are required nonzero, a fully marked 2x2 bank over F2 forces the all-one rank-one matrix despite structural rank two. Hence the theorem is a uniform *permitted-support* result, not unconditional generic rank over arbitrary finite fields.

## Exact replay

Exhausted 4x3 binary allowed incidence masks (4096) and all 3 prefixes, 12,288 checks of Hall deficit versus nested augmenting matching. For each prefix directly enumerated all of its column subsets. It also verifies no earlier accepted column becomes unaccepted after final augmentations.

```js
const rows=4,cols=3;
for(let mask=0;mask<1<<(rows*cols);mask++){
 let E=Array.from({length:cols},(_,i)=>Array.from({length:rows},(_,j)=>j).filter(j=>mask>>(i*rows+j)&1));
 let mt=Array(rows).fill(-1),accept=[];
 for(let i=0;i<cols;i++){
  let seen=new Set;
  function dfs(v){for(let u of E[v])if(!seen.has(u)){seen.add(u);if(mt[u]<0||dfs(mt[u])){mt[u]=v;return true}}return false}
  if(dfs(i))accept.push(i);
  let def=0;
  for(let s=0;s<1<<(i+1);s++){let neigh=new Set,num=0;for(let v=0;v<=i;v++)if(s>>v&1){num++;E[v].forEach(u=>neigh.add(u))}def=Math.max(def,num-neigh.size)}
  if(i+1-accept.length!==def)throw Error("Hall");
 }
 for(let i=0;i<cols;i++)if(mt.filter(x=>x>=0&&x<=i).length!==accept.filter(x=>x<=i).length)throw Error("prefix")
}
```

Related: [adaptive pivot charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md) keeps rank, [S384 primary-layer components](https://github.com/eliottcassidy2000/each-problem/commit/85d1124aed27180bdb32c8826498a89d9457b4ae) keep the actual allowed edges, [S390 dyadic endpoint capacity](https://github.com/eliottcassidy2000/each-problem/commit/84b799eed7470a62a9255d6fc08d5d827a41c29e) shows why total incidence without a shared-row mark can fail. This gives a finite algebraic support observer for the original weighted argument, not a proof of the absolute-shtuka reconstruction or an assumption that its actual coefficient masks are arbitrary.
