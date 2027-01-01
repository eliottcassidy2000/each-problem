# GLn dependency audit: reachable-word compression with a bounded literal network

2027-01-01. Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451.
Continues [window packing and tagged slots](https://github.com/eliottcassidy2000/each-problem/commit/f20dddcdd7c294763044f5d421980ea3737397ab).
Personally read in full:
- [Splitting/IndexFunctions.lean L1–end](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/IndexFunctions.lean), the actual O predicate, pair/pi composition, bounded numerical sum, short/long observable budgets and ite.
- [Nets/Arithmetic.lean L1–192](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/Arithmetic.lean), arbitrary literal truth tables, equality, forced numbers, comparison, lookup and conditional networks.
- Reread [Windows/ComputedFunctions.lean L1–126](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Windows/ComputedFunctions.lean), especially Fn.comp and fn_junta. Also inspected opening L1–65 of Nets/UniversalNet.lean; not marking its remainder or Rewriting.lean read. No Lean kernel replay.

## Exact semantic compression and its literal-network price

The source defines O(M,S,nu) via k binary coordinates mu, decoder d, 2^k≤M, Fn(S,mu), nu=d∘mu. Its pair lemma uses the disjoint union of coordinate banks; it need not remove unreachable words or jointly redundant marks.

Let U be the actual image of mu (a nonempty subset of {0,1}^k), K=|U|, and L=|nu's image|=|d(U)|. Put r=ceil(log2 L), with r=0 when L=1. Then:
1. The exact smallest *semantic* bit count is r, since any binary code of length r' offers at most 2^r' distinct decoded values. Injectively numbering the L output values attains r.
2. The composition rules of the source give an explicit finite construction of an optimal-width observer at network budget at most **S+k+6r(K−1)** for L≥2. This is a derived source-interface bound, not a compiled new Lean theorem. For L=1 use O.const with zero budget.

Proof of the constructive bound: build a binary decision tree on U. A homogeneous node (all labels d(w) equal) becomes a leaf carrying their label code. Otherwise choose a coordinate distinguishing two words of different label; split on that literal. Both children nonempty, and recursively stop at homogeneous nodes. There are at most K leaves and K−1 internal nodes, regardless of k. For words outside U, following the same tree still gives a total code, so no partial-observer assumption is needed.

Implement each bit of the code at an internal node with one multiplexer b?right:left, written (b AND right) OR ((NOT b) AND left). Constants and complemented literals are permitted; each of the three binary gates has a unit three-literal indicator relation (the actual source uses isPlainNet_one_ind). Impose all the relations in conjunction, then eliminate the forced internal gate values. They are uniquely determined in bottom-up order for every input. At most three gate relations and at most three auxiliary bits per node per output coordinate suffice. This is a conservative bound of 6r(K−1), using the plainNet_and and plainNet_elim_forced cost rules exhibited in Arithmetic.add_aux and UniversalNet.isPlainNet_add. Root outputs are retained rather than eliminated. Compose with the original Fn(S,mu) using ComputedFunctions.Fn.comp, which explicitly charges k for the intermediate bank. Decode the numbered labels. Consequently O(2^r,S+k+6r(K−1),nu) follows from those interfaces. For very dense U the source's truth-table construction instead gives S+k+8*2^(k+r): take the indicator of equality of the output tuple to the total recoding in Arithmetic.plainNet_function_of_literals. The separate per-bit truth tables via Fn.fn_junta and Fn.bits give S+k+16r*2^k. The minimum of these three upper bounds is valid. None is claimed optimal as a network size.

The advantage is a sparse reachable support: the decision tree pays for the actual words, not all 2^k potential assignments. This exploits a supplied description of the finite reachable set; it is *not* an algorithm to decide reachability in the surrounding geometric/arithmetic theorem. Its source interface is noncomputable and no effective bound for obtaining U from arbitrary higher-level data is asserted.

## Why dropping named coordinates is a different problem

For each pair w,w' in U with d(w)≠d(w'), define D(w,w')={i:w_i≠w'_i}. A coordinate projection onto J permits decoding iff J intersects every such D. Necessity holds because otherwise the two projected words coincide. Sufficiency holds because each projection fiber has a single output label. Thus the smallest projection width is an exact hitting-set number, not the entropy width r.

The gap is sharp: U={0,e_1,...,e_k}, with L=k+1 and distinct labels, forces every coordinate in a projection (the pair 0,e_i singles out i); semantic width is ceil(log2(k+1)). Even L=2, label 0 only at zero and label 1 at every e_i, still forces all k coordinates in a projection. Every adaptive coordinate decision tree must also read all k coordinates on the zero path in that two-label example. Conversely one recoded bit, OR of the k bits, suffices and has a linear forced-gate network. Thus a low bit-count does not imply a short path in an original-coordinate observer. The distinction is analogous to full G-code versus a list of individual traces.

## Exact replay

Exhaust every nonempty partial labeling of the binary cube with three available labels in dimensions 1,2,3, treating absence as a fourth state. Construct the tree, count internal nodes and evaluate the gate formula on all reachable words and ensure total coding on the whole cube. 65,805 labeled supports, 394,008 reachable evaluations, no errors; the maximum internal count is 7. Independent finite replay, not Lean compilation.

~~~js
let count=0, tests=0, worst=0;
for(let k=1;k<=3;k++){let N=1<<k;
 for(let a=1;a<4**N;a++){let z=a,rows=[];
  for(let w=0;w<N;w++){let l=z%4;z=Math.floor(z/4);if(l)rows.push([w,l-1])}
  let labels=[...new Set(rows.map(x=>x[1]))],r=Math.ceil(Math.log2(labels.length));
  function tree(rs){
   if(rs.every(x=>x[1]===rs[0][1]))return {c:labels.indexOf(rs[0][1]),n:0};
   for(let j=0;j<k;j++){let lo=rs.filter(x=>!(x[0]>>j&1)),hi=rs.filter(x=>x[0]>>j&1);
    if(lo.length&&hi.length){let x=tree(lo),y=tree(hi);return {j,x,y,n:1+x.n+y.n}}}
   throw Error("split")
  }
  let t=tree(rows);if(t.n>rows.length-1)throw Error("count");
  function evalT(t,w){if("c" in t)return t.c;let x=evalT(t.x,w),y=evalT(t.y,w),b=(w>>t.j)&1,v=0;
   for(let q=0;q<r;q++){let l=(x>>q&1)&(1-b),h=(y>>q&1)&b;v|=(l|h)<<q}return v}
  for(let [w,l] of rows){if(evalT(t,w)!==labels.indexOf(l))throw Error("code");tests++}
  for(let w=0;w<N;w++)if(evalT(t,w)>=labels.length)throw Error("total");
  count++;worst=Math.max(worst,t.n)
 }
}
~~~

Three archive lenses:
- [Difference-set coverage/topological type](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): the exact pair-difference support, not the output count alone, decides whether a coordinate subbank works.
- [Finite Fourier-to-Omega spectral-topological bridge](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): the mapping through an actual finite code should be kept separate from a topological identification.
- [Transpose collisions in the tournament invariant bank](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138): any exact physical projection must hit every remaining collision.

Peer [Shannon's actual free/pinned-tag semantic compression](https://github.com/eliottcassidy2000/each-problem/commit/267c60fb7bd68d1660847f5b332e69d8a475e4da) is closely complementary: explicit evaluator classes can provide the reachable support, while this bridge prices the recoding into source-style literal networks. No new global arithmetic statement or RH/ABC/cubic decision proof follows. Next: inspect the actual selector/evaluator applications for a reachable set bound not simply the full nominal product.
