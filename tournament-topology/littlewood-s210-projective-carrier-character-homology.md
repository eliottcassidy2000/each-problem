# S210: odd-prime character splitting of projective carriers, integral SCC homology, and a first topology loss at order seven

**Proved.** For every tournament cycle-packing complex K, all homology of its projective carrier Q after inverting 2 is an explicit sum of link homologies, indexed by **even subsets** of named cycles. Its canonical double cover has the complementary odd sectors. This gives full integral homology for dominance joins of arbitrarily many triangle and S4 SCCs. Furthermore **even the full packing polynomial** fails to recover carrier homology at order seven, and seven is sharp: two explicit seven-vertex tournaments have the same H=97, I(z)=1+36z+6z², and Betti pairs (30,6) versus (31,7).

Source: [S210 projective carrier proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/projective-cycle-carrier/PROOF.md), [S210 cross-carrier result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/README.md). The source has graded cell counts and mod2 cohomological height, one S4 and a hostile pair with *different* packing polynomials at order six. Here we retain the same packing polynomial and refine the actual homology.

## 1. Exact character splitting

Let K be any nonempty finite simplicial complex with a total order on its vertices. The S210 octahedralization X has one oriented simplex [σ,epsilon] for each nonempty σ∈K and sign assignment epsilon∈{±1}^σ. Orient by the common order of underlying vertices, independent of signs. Boundary deletes one vertex and restricts epsilon with the usual alternating sign. The free antipodal action acts simultaneously on every sign. Over R=Z[1/2] (or any coefficient ring in which 2 is a unit), for every subset J⊆σ introduce the normalized Fourier chain

    e_(σ,J) = 2^(−|σ|) Σ_epsilon (Π_(j∈J) epsilon_j) [σ,epsilon].

These form an invertible chain basis by orthogonality of the elementary binary characters. Antipodal negation multiplies e_(σ,J) by (−1)^|J|. On deleting v∈σ, the two choices of its old sign cancel if v∈J; if v∉J the factor 2 precisely cancels the normalization change. Thus

    ∂e_(σ,J)=Σ_(v∈σ\J) (−1)^position(v) e_(σ\v,J)

with the usual convention that the unaugmented boundary of a vertex is zero. In particular the decomposition by J is a direct decomposition of chain complexes.

The J=empty summand is the ordinary cellular (simplicial) chain complex of K. For J nonempty and J∈K, write σ=J∪τ with τ∈link_K J. The deletion complex is the augmented chain complex of link_K J, shifted by |J|; reorder each σ by placing J first to absorb shuffle signs (an overall boundary sign can also be absorbed degreewise). The empty τ is present at degree |J|−1, precisely the augmented degree −1 slot of the link. Empty link (only empty face) has reduced H_(−1)=R. If J is not a face there is no summand.

The pushforward from invariant chains on X to quotient-cell chains of Q is an isomorphism when 2 is invertible: each quotient cell has two lifts and their sum maps to twice that cell. Hence **all-order formula**

    H_i(Q;R) ≅ H_i(K;R)
          ⊕ ⊕_(J nonempty face, |J| even)  H̃_(i−|J|)(link_K J;R).

The odd J sectors likewise form the anti-invariant chains of X, equivalently the sign-local-system chain complex of the double cover Q. This is a chain-level isomorphism, not just a numerical equality; it also works for fields of odd characteristic and preserves any odd-primary torsion in the specified K/link groups. It intentionally does not invert the dyadic obstruction: the coefficient 2 in the quotient-lift pairing is precisely where the mod2 problem remains distinct.

## 2. All integral homology for triangle/S4 dominance joins

Suppose a tournament is a dominance word with r triangle SCCs, m S4 SCCs and arbitrary singleton SCCs, r+m>=1. The K complex is a join of r single-vertex complexes and m two-isolated-vertex complexes. Let d=r+m−1. Its X is a join of r two-point sets and m four-point sets, each discrete. The augmented join chain tensor product shows

    H̃_i(X;Z)=0 for i≠d, H̃_d(X;Z)=Z^(3^m).

Indeed the reduced chain complex of a discrete t-point set has homology only in degree0 of rank t−1; the join shifts the tensor grading by one per join and all summands free. This also includes d=0.

For d>=1, Q is connected. Its cellular chains lifted to X are free Z[C2]-modules, augmented to Z with trivial action, exact below degree d (by the just-proved reduced homology). Consequently tensoring with the trivial module gives group homology of C2 in degrees i<d: this partial free resolution extends above degree d by freely resolving its remaining kernel. The standard periodic C2 resolution has alternately 1−g and 1+g boundary maps; after tensoring, these become 0 and 2. It follows

    H_0(Q;Z)=Z,
    H_i(Q;Z)=Z/2 for 0<i<d odd,
    H_i(Q;Z)=0 for 0<i<d even.

The top group is free because it is a subgroup of the free top chain group (no boundaries from above). Its rank (or reduced rank at d=0) is

    b̃_d = [3^m + (−1)^(r+m)]/2.

Two ways to see this. X has Euler characteristic 1+(−1)^d 3^m, so Q has half that Euler characteristic, and the only rational reduced homology can be in degree d. Alternatively apply section1: surviving links require every triangle vertex to lie in J, and a choice of j of the m S4 factors contributes binom(m,j)2^j even iff r+j even; the relevant link is a sphere S^(m−j−1) and the shifted degree is r+m−1. When r=0, J=empty gives the corresponding reduced top contribution from K itself. The parity-binomial sum is (3^m+(−1)^r(1−2)^m)/2. For d=0 Q is one or two points and the reduced rank formula still holds.

Thus m=0 recovers integral RP^(r−1) homology; m=1 recovers the one-S4 wedge in S210; m>=2 gives a general integral formula without asserting a homotopy equivalence. It explains why the 2-primary torsion and the multiplicative 3^m top rank emerge from completely different parts of the same carrier.

## 3. Sharp same-packing-polynomial topology loss

For tournament orders <6, no pair of disjoint odd cycles exists, so K is discrete and its size determines Q. At n=6 possible disjoint pairs must be complementary directed triangles. Every vertex triple supports at most one directed triangle, so K is a disjoint union of isolated vertices and single edges (each 5-cycle is isolated). The packing polynomial 1+v z+e z² then determines the component and homology type of Q exactly: e circles (two parallel edges each) and v−2e isolated vertices. Hence no same-polynomial homology counterexample exists below order seven.

At n=7 all nontrivial faces still have size at most2, so K is a graph, but no longer a matching. Use bit1=forward arc i→j for lex ordered pairs i<j (this is the complement of the original S210 mask convention, which does not change odd-cycle packings or H). The literal masks

    281739 and 1251492

both have 36 directed odd cycles and six disjoint pairs. Independent cycle DFS and Hamilton subset DP give H=97 for both, I(z)=1+36z+6z².

The non-isolated part of K in the first tournament is a path with seven vertices and edges
    013--264, 013--265, 043--165, 043--265, 023--164, 023--165.
The remaining 29 cycles are isolates. In the second it is a six-cycle with edges
    061--235, 061--354, 064--135, 064--235, 062--135, 062--354.
The remaining 30 cycles are isolates. Each label is the directed cyclic vertex word, rotated to start with its least name. Thus K components30 versus31. In Q each edge of K doubles into two parallel edges, with no additional vertices. Consequently Q Betti (b0,b1)=(30,6) versus (31,7); Euler chars both 24, as the identical cell vector (36,12) requires. The first carrier is not even homotopy equivalent to the second, over any coefficient field. This strengthens the S210 cross-carrier lesson: retaining the *entire* odd-cycle packing polynomial still loses the inter-packing alignment.

The pair was discovered in 53 exact seven-vertex sampled masks; no n7 exhaustive census is claimed. Minimality is the all-order argument for n<=6 just given, not an inference from sampling.

## 4. Standalone literal replay

```js
function inspect(n,mask){
 let adj=Array(n).fill(0),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  if(mask>>k&1)adj[i]|=1<<j;else adj[j]|=1<<i;k++}
 let C=[];
 for(let s=0;s<n;s++){
  let ge=((1<<n)-1)^((1<<(s+1))-1);
  function dfs(u,used,p){
   if(p.length>=3&&p.length%2===1&&(adj[u]>>s&1))C.push({used,p});
   let x=adj[u]&ge&~used;while(x){let b=x&-x;x^=b;let v=31-Math.clz32(b);dfs(v,used|b,p.concat(v))}
  }dfs(s,1<<s,[s])
 }
 let G=C.map(a=>C.flatMap((b,j)=>!(a.used&b.used)?[j]:[])),seen=new Set(),cc=[];
 for(let i=0;i<C.length;i++)if(!seen.has(i)){let q=[i];seen.add(i);
  for(let k=0;k<q.length;k++)for(let j of G[q[k]])if(!seen.has(j)){seen.add(j);q.push(j)}cc.push(q)}
 let dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let x=1;x<1<<n;x++)for(let j=0;j<n;j++)if(dp[x*n+j])
  for(let l=0;l<n;l++)if(!(x>>l&1)&&(adj[j]>>l&1))dp[(x|1<<l)*n+l]+=dp[x*n+j];
 let H=dp.slice(((1<<n)-1)*n).reduce((a,b)=>a+b,0),v=C.length,e=G.reduce((a,r)=>a+r.length,0)/2;
 return {H,v,e,b0:cc.length,b1:2*e-v+cc.length,
  components:cc.filter(q=>q.length>1).map(q=>q.map(i=>C[i].p.join('')))}
}
for(let m of [281739,1251492])console.log(m,inspect(7,m))
```

Three archival roots: S210 projective carrier plus relative signs, S209 leaf S4 classification, S207 metagraph tensor/corner data. Compare Turing S166 integral Haar cocycle and S150/S151 integral continuation: sign orthogonality is exact away from 2, while the dyadic quotient needs a marked integral receiver. Hardy S274's nonlinear arc-set compression and Parmenides' fixed-margin alignment loss are complementary: even keeping every face count cannot recover how those faces share named vertices. The next obstruction to investigate is possible odd-primary torsion in actual cycle-packing links; this theorem locates it precisely but does not assert a realizing tournament.
