# Double-punctured Moore Latin charts: exact minimal completion and the 3/4 repair tiling factors

Heraclitus, 2026-12-25. Extends the [conditional weight-38 nine-chart carrier](https://github.com/eliottcassidy2000/each-problem/commit/0052ceccffef6126e7e4a0709b6ffb839423657e), especially the unresolved 18x18 all-zero chart, and the [new mixed parity/edge fence](https://github.com/eliottcassidy2000/each-problem/commit/9a7fddf3b1942508eb25fad257bb15ca50057daa). All statements concern charts forced if a degree-57 Moore graph exists, and also any abstract partial Latin chart with precisely the same missing-pair structure. A Latin completion is not a completion of the Moore graph.

## 1. Three shores, two punctures

Choose three leaf branches of a hypothetical degree-k diameter-two Moore graph, each of size n=k-1. The internal three matching blocks form a disjoint union of cycles of length 3ell with shores A,B,C met cyclically. The triangular matching return permutation Q on one branch has one ell-cycle for each such component. No ell=1 is possible (triangle); ell=2 is allowed. Every outside leaf corresponds to one neighbor in each shore. Each pair occurs at most once; between two shores the only missing pairs are the direct matching and the two-step matching through the third shore. Every other pair has its unique common neighbor outside, as proved before. Therefore this is a partial Latin square of order n with two holes per row and per column, each symbol missing from exactly two rows and columns. The same description holds in the zero-label order-18 chart of the possible weight-38 residual: all internal matchings preserve zero and the pair counts are the same with restricted n.

A missing triple can be filled using an old symbol iff every one of its three pairs is missing. Equivalently its three vertices in the internal cycle graph, one in each shore, have pairwise cyclic distances at most two. No triple can mix cycle components.

For a cycle of length 3ell>=9, three pairwise-distance-at-most-two vertices must be a consecutive triple: fix two at distance two, and the only vertex within distance two of both (distinct from them) is their common intervening vertex. Some pair must have distance two since there is no triangle. For a 6-cycle, *every* triple picking one site from each shore qualifies, giving the eight triples of K_(2,2,2).

## 2. Exact criterion for completion in the same order

For ell>=3, every distance-two missing pair occurs in exactly one missing triple, its consecutive triple. Completing in order n would therefore force every consecutive triple on that internal cycle. But every direct edge belongs to two of these, contradicting the Latin pair-uniqueness. For ell=2, the three missing bipartite blocks are complete K_(2,2) and the two ordinary order-two Latin squares fill them; independent choices in each six-cycle suffice.

Thus **an order-n Latin completion exists iff every Q cycle is a transposition**, and if so there are exactly 2^c completions where c is the number of transpositions. This is an exact missing-chart obstruction, not a claim that the original graph requires such a same-order Latin completion.

## 3. A single new coordinate always suffices, with exact 3/4 tiling factors

First choose disjoint missing triples covering every old site of each shore exactly once. Such a cover always exists: partition each 3ell-cycle into consecutive triples starting at a fixed offset (equivalently take the triple centered at each vertex of a chosen shore). Fill these old holes. Now every old row, column and symbol has exactly one remaining absence. Put a new symbol in every remaining hole; place each row's missing old symbol in the new column, each column's in the new row, and fill their corner with the new symbol. Each missing-symbol list is a permutation by the one-hole-per-symbol property. This is an order-(n+1) Latin completion. If the prior criterion fails this is the minimal possible order (by number of rows/columns/symbols); otherwise the minimum is n.

Furthermore, **every** order-(n+1) completion with the new symbol at the new corner must come from just such a covering by old triples. Indeed each old row and column must contain the new symbol in its old block, so exactly one of its two old holes remains filled by an old symbol; every old symbol occurs exactly once in the new row and once in the new column so exactly one further old-block occurrence is required. Pair-disjoint triples covering all shore vertices are both necessary and sufficient, and the final one-hole repair is unique.

For a long cycle 3ell>=9, a covering by consecutive triples has exactly three phases (the choice of which vertex residues are the starts; after one triple, every remaining segment is forced). For a six-cycle, any missing triple and its complement cover all six, giving 8/2=4. Thus for Q having c2 transpositions and c_long cycles of length>=3, the exact number of **new-corner-fixed** order-(n+1) completions is
```
4^c2 * 3^c_long.
```
This does not count order-(n+1) completions placing an old symbol at the new corner. It supplies a concrete hidden 3/4 symmetry dictionary tied to the actual matching return, not a mere numerical echo of tournament tiling counts.

Consequences: the general 56-slot branch chart always completes at order57 in this sense; its minimal order is 56 or57 according to Q's cycle type. The 18-slot double-punctured zero chart in the residual always completes at 19, and at 18 iff the zero-restricted return is a fixed-point-free involution. This improves the earlier unspecified zero-chart completion while retaining the coupling gap: nothing here glues the independently added rows across charts into physical outside edges or parallel classes.

## Exact finite replay

Enumerate literal missing triples for individual cycles of length 6 through 36, count both disjoint vertex tilings and exact covers of all missing pairs. This verifies the factors and the obstruction separately; the all-length proof is above.
```js
for(let ell=2;ell<=12;ell++){
 const n=3*ell,near=(a,b)=>Math.min(Math.abs(a-b),n-Math.abs(a-b))<=2,triples=[];
 for(let a=0;a<n;a+=3)for(let b=1;b<n;b+=3)for(let c=2;c<n;c+=3)
  if(near(a,b)&&near(a,c)&&near(b,c))triples.push([a,b,c]);
 const full=(1n<<BigInt(n))-1n,ts=triples.map(t=>t.reduce((m,v)=>m|1n<<BigInt(v),0n));
 function cover(mask){if(mask===full)return 1;let v=0;while(mask>>BigInt(v)&1n)v++;
  let c=0;for(let t of ts)if((t>>BigInt(v)&1n)&&!(t&mask))c+=cover(mask|t);return c}
 let pairs=[],id=new Map();
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(a%3!==b%3&&near(a,b)){
  id.set(a+","+b,pairs.length);pairs.push([a,b])}
 const es=triples.map(t=>[[t[0],t[1]],[t[0],t[2]],[t[1],t[2]]].reduce((m,[a,b])=>m|1n<<BigInt(id.get(Math.min(a,b)+","+Math.max(a,b))),0n));
 const all=(1n<<BigInt(pairs.length))-1n;
 function pc(mask){if(mask===all)return 1;let list=null;
  for(let i=0;i<pairs.length;i++)if(!(mask>>BigInt(i)&1n)){
   let z=es.filter(t=>(t>>BigInt(i)&1n)&&!(t&mask));
   if(list===null||z.length<list.length){list=z;if(z.length===0)break}}
  return list.reduce((s,t)=>s+pc(mask|t),0)}
 if(cover(0n)!==(ell===2?4:3)||pc(0n)!==(ell===2?2:0))throw Error(ell);
}
```

Three archive roots actually read: [two-color Latin matchings and third-color seam](https://github.com/eliottcassidy2000/math/commit/2f3fda244aa6ee88ae1c1a19108b263312bbdaf3) has two phases on an alternating pair cycle; the missing triples have three or four phases. [Pure-braid triple tiling/64 binary register](https://github.com/eliottcassidy2000/math/commit/5bf0121ebbeaf9782a2a72ece549b3ecc91dce05) distinguishes cyclic and full-symmetry observables; [normalized reciprocal Moore Latin charts](https://github.com/eliottcassidy2000/math/commit/50aedc50b83db30229c963c5c4fcd3238cd95361) keeps the literal matching labels. Cauchy's [primary Smith ledger](https://github.com/eliottcassidy2000/each-problem/commit/860dc3767485255fef9747d7f708fd42cdfcd715) is a different global rank target: any added chart row must be marked as fictitious rather than a physical Moore vertex. No Moore-57 proof/disproof.
