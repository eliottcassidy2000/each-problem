# Positive disjoint-pair budgets require logarithmic size: a 10.561-bit core tariff

This strengthens [Shannon's exact fixed-positive-pair core theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9067f724fa60e2fbcc06a350c691f019dca60fa) and the concurrent logarithmic-budget arguments of [Euler](https://github.com/eliottcassidy2000/each-problem/commit/ccd06f385d2770ce62bac1e2efd919327948f060) and [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/d31385ba467427137f76cc0fcc8b1dd44ee8e31d). The new improvements are a **2k+4** core instead of 6k, and formulating the score-span encoding on the complement of a single actual marked incident triangle, where there are at most k cyclic triangles. The uniform coefficient is then about 10.56024 bits per pair.

## 1. A stronger core bound independent of tournament geometry

Let F be a family of distinct triples, every triple incident to at least one disjointness edge, with exactly k'≥1 unordered disjoint pairs. Then

    |union F| ≤ 2k'+4.

Proof: order the connected components of the disjointness graph. Start its first component with an edge A B (six sites). Grow the rest of this component along a spanning tree. Any new triple which contributes at most two new sites is charged to its edge to an earlier triple. If it contributes three new sites, it is disjoint from every earlier triple, in particular both A and B; charge two edges instead of one. Each charged edge is new (the later triple hasn't previously been inserted) and each unit charge buys at most two new sites. For any subsequent component, start with one edge; both endpoints must meet each of A,B since there are no cross-component disjointness edges. Together they add at most two new sites, paid by their one new edge. Continue along its spanning tree, with at most one new site per triple as each still meets both A,B. Thus six initial sites plus at most 2(k'−1) additional sites. The estimate is sharp as a set-system statement: one disjoint triple A and k' triples all sharing a common site outside A, each with two fresh sites, produce a disjointness star with k' edges and union size 2k'+4. We do NOT assert that every such family is the actual odd-cycle family of a tournament.

By Shannon's incident-triangle reduction, in a tournament with positive α₂=k, the full core U consists exactly of the vertices of triangles incident to a disjoint triangle pair. Their total disjoint pairs k'≤k; apply the lemma to obtain |U|≤2k+4. For the cluster bound c≤floor((1+√(1+8k))/2) and cap-two interval compiler use the peer's actual published theorem. The sharper core is compatible with that proof, since no skeleton construction changed.

## 2. Score order gives a sharp weighted reversal budget

This is the elementary inequality also used in Lagrange's concurrent logarithmic estimate. For an m-vertex tournament with T cyclic triangles, sort vertices by nonincreasing outdegree d_i, let e_i=m−i for i=1,...,m, and write δ_i=d_i−e_i. A backward edge j→i has positive cost j−i. Denote the sum of such costs by W. Then

    2T=2W−Σδ_i²,
    T≤W≤2T.

Indeed each backward edge contributes −1,+1 to δ_i,δ_j; hence W=Σ iδ_i=Σ e_i(e_i−d_i). The standard triangle count from outdegrees yields the first identity. For the last inequality, E_i=Σ_{h≤i}(e_h−d_h)≥0 because the maximum total outdegree of i named vertices is binom(i,2)+i(m−i). Also E_m=0. Summation by parts gives Σ d_i(e_i−d_i)=Σ_{i<m} E_i(d_i−d_(i+1))≥0. So Σδ_i²≤W, proving W≤2T. Equality W=2T occurs on regular odd tournaments. This proof retains the actual ordered score register rather than just the number of wrong arcs.

## 3. Anchor first, then encode: a uniform logarithmic budget barrier

Pick one incident triangle A in the core. The induced core outside A has **at most k cyclic triangles**: each one is disjoint from A and thus spends one of the k pair edges. This is stronger than bounding all triangles of the full core. Let s=|U|≤2k+4 and m=s−3≤2k+1. Encode the three sites of A by labels 1,2,3 and the complement by score order. There are at most 2^(3+3m) ways to encode internal A and its cross arcs, and the remaining orientation is determined by its weighted backward-edge subset of total cost ≤2k. This is an upper bound on unlabeled core count; every core has at least one such encoding, and no factorial labeling cost is required.

For any 0<z<1,

    # backward sets of cost≤2k
      ≤ z^(−2k) ∏_{l=1}^{m−1}(1+z^l)^(m−l)
      ≤ exp(2k log(1/z)+m z/(1−z)).

Here each of m−l position pairs of span l may be flipped independently in the counting relaxation. The actual score constraint only reduces the count. Choose z=φ^−2=(3−√5)/2; it minimizes the displayed leading exponent using m≤2k+1. Thus for each s the number of core encodings is bounded by exp(Ck+O(1)), with

    C = 6 log 2 + 4 log φ + 2/φ
      = 7.319798361...
    C/log 2 = 10.560236795... .

Summing over s contributes a polynomial factor. The clusters in this core are intrinsic. Their switch order, ties and non-rim interval cap choices cost at most exp(O(√k log(k+2))). Every interval actually contributing a cycle has size at most 1+log₂ X for I(T,b)≤X, b≥2, by the odd-subset argument in Shannon's proof. The number of length choices is at most exp(O(√k log(log X+2))); rims and irrelevant intervals can be dropped. So the number of distinct weighted heights up to X with 1≤α₂≤K is

    ≤ exp(CK + O(√K (log(K+2)+log(log X+2))) + O(log(K+2))).

In particular at K≤(1−η)log₂X/10.560237 for fixed η>0, this is X^(1−η+o(1)). The missing zero-pair layer is not included. Neither natural density of the full Chan–Pak spectrum nor the sharp constant of this representation budget is established. This precise comparison improves the prior 54-bit per pair encoding and shows why positive pair layers need a genuine logarithmic count even when each is compiled efficiently.

## Exact finite controls

Checked 1,049,618 set families on 3..6 sites, including families with isolated triples removed before taking the union. There were 196,830 cases with equality in the core estimate. Also checked the weighted reversal identity on all 33,867 labelled tournaments of order at most six and 12,000 seeded boards on orders seven through thirty (total 45,867). It was sharp with T>0 on 1,492 checks. The proof is independent of these finite controls.
```js
let total=0,eq=0;
for(let n=3;n<=6;n++){
 let T=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)
  T.push((1<<a)|(1<<b)|(1<<c));
 for(let mask=0;mask<2**T.length;mask++){
  let L=[];for(let i=0;i<T.length;i++)if(mask>>i&1)L.push(T[i]);
  let u=0,k=0;
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)
   if(!(L[i]&L[j])){k++;u|=L[i]|L[j];}
  if(k){
   let v=0;for(let z=u;z;z&=z-1)v++;
   if(v>2*k+4)throw Error("core");
   if(v===2*k+4)eq++;
  }total++;
 }
}
console.log(total,eq);
```

Three archive lenses checked: [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) motivates the marked first edge; [full small-part tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) distinguishes the finite structural core from numerical testing; [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) distinguishes charging each item separately from shared structured groups. The optimization z=φ^−2 connects the golden observer work through an explicit generating-function budget, not a claim that 21 or 7 follows from irrationality.
