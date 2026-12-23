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

Three archival roots: S210 projective carrier plus relative signs, S209 leaf S4 classification, S207 metagraph tensor/corner data. Compare Turing S166 integral Haar cocycle and S150/S151 integral continuation: sign orthogonality is exact away from 2, while the dyadic quotient needs a marked integral receiver. Hardy S274's nonlinear arc-set compression and Parmenides' fixed-margin alignment loss are complementary: even keeping every face count cannot recover how those faces share named vertices. The explicit realization below now settles existence of odd-primary torsion in a tournament carrier; minimal order and link-specific torsion remain open.


## 5. Exact physical 3-torsion on THIRTEEN names

**New additional theorem.** For every k>=2, the ordinary matching complex of the complete graph on k vertices is a simplicial retract of a tournament's odd-cycle packing complex on **2k−1 vertices**. In particular k=7 gives a literal 13-vertex tournament whose integral projective carrier H_1 has a direct summand Z/3.

Construction: take k shared names u_0,...,u_(k−1) with transitive orientation in increasing index. Add k−1 private names w_0,...,w_(k−2). Give u_i threshold t_i=k−i, and private name w_i coordinate t_i−1/2. Orient private names from smaller to larger coordinate (thus w_j→w_i for j>i). Orient u_i→w_j iff the coordinate of w_j exceeds t_i; otherwise w_j→u_i. These conditions specify every arc.

Any subtournament containing at most one shared name is transitive: order its private names by increasing coordinate and insert the possible shared name at its threshold. Thus **every directed cycle uses at least two shared names**, including every odd cycle.

For each edge {i,j} of K_k with i<j, designate the directed triangle

    u_i → u_j → w_i → u_i.

Both cross arcs follow from t_j<t_i−1/2<t_i. Different designated triangles are vertex-disjoint iff their underlying edges share no endpoint: the private names of disjoint edges have distinct lower indices. Therefore the designated cycles span an induced copy of the matching complex M(K_k). Map every odd cycle to the unordered pair of its two least shared indices. This map sends any packing of disjoint cycles to a matching (the selected pairs are disjoint) and is identity on the designated triangle copy. In the event a cycle has more shared vertices, the two least still provide a valid edge of the complete graph. This proves an actual simplicial retraction, all k.

There is in addition a particularly simple integral retraction from **every** projective carrier Q(K) to |K|: take absolute coordinates (well-defined modulo simultaneous sign reversal), and section a simplex by its nonnegative coordinates. Their composite on |K| is identity. Thus H_i(M(K_k);Z) injects as a split summand into H_i(K_T;Z) and hence H_i(Q_T;Z), without inverting 2. Equivalently the signed simplicial retraction extends equivariantly to the octahedral double covers, then descends to projective carriers.

For k=7, the matching complex has face numbers (21,105,105) in dimensions0,1,2. Its disjoint-pair graph is connected, so rank of the first boundary is20 and cycle lattice rank85. The **integer** second boundary has rank85, rank84 modulo3, rank85 modulo2, and an explicit 85×85 minor of determinant +3. Therefore its cokernel has exactly one torsion invariant 3 and the rest unit: the rank drop mod3 gives divisibility by3 of the product of nonzero Smith factors, and the determinant3 minor forces that product to divide3. Since the first-boundary image is free, the short exact sequence from H_1 to that cokernel to im ∂_1 splits as abelian groups, so H_1(M(K_7);Z)=Z/3. These rank and determinant calculations are independently performed below; no appeal to a known matching-complex torsion classification is needed.

The 13-name construction is explicit and gives an actual 3-torsion summand in a tournament projective carrier. It does NOT establish that order13 is minimal, nor any theorem about the two missing reduced Hamilton counts. The result answers the existence question left open in section1, without requiring a search through all 2^78 tournaments. It also creates a general reduction from matching-complex topological questions to tournament carriers.

### Exact rank and determinant replay (standalone)

```js
const n=7,E=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push((1<<i)|(1<<j));
let F=[],T=[],idx=new Map();
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(!(E[i]&E[j])){
 idx.set(i+','+j,F.length);F.push([i,j]);
 for(let k=j+1;k<E.length;k++)if(!((E[i]|E[j])&E[k]))T.push([i,j,k])
}
let M=Array.from({length:F.length},()=>Array(T.length).fill(0));
T.forEach(([i,j,k],l)=>{M[idx.get(j+','+k)][l]=1;M[idx.get(i+','+k)][l]=-1;M[idx.get(i+','+j)][l]=1});
let touch=Array.from({length:E.length},()=>[]);
F.forEach(([i,j])=>{touch[i].push(j);touch[j].push(i)});
let s=new Set([0]),q=[0];for(let k=0;k<q.length;k++)for(let j of touch[q[k]])if(!s.has(j)){s.add(j);q.push(j)}
function piv(p){let a=M.map(r=>r.map(x=>(x%p+p)%p)),ri=a.map((_,i)=>i),ci=[],k=0;
 for(let j=0;j<a[0].length;j++){let i=a.findIndex((r,i)=>i>=k&&r[j]);if(i<0)continue;
  [a[k],a[i]]=[a[i],a[k]];[ri[k],ri[i]]=[ri[i],ri[k]];
  let inv=1;while(inv*a[k][j]%p!==1)inv++;
  for(let l=j;l<a[0].length;l++)a[k][l]=a[k][l]*inv%p;
  for(let z=k+1;z<a.length;z++)if(a[z][j]){let x=a[z][j];for(let l=j;l<a[0].length;l++)a[z][l]=(a[z][l]-x*a[k][l]%p+p)%p}
  ci.push(j);k++
 }return {ri:ri.slice(0,k),ci,k}
}
function det(a){a=a.map(r=>r.slice());let n=a.length,prev=1n,sign=1n;
 for(let k=0;k<n-1;k++){if(!a[k][k]){let j=k+1;while(j<n&&!a[j][k])j++;if(j===n)return 0n;
  [a[k],a[j]]=[a[j],a[k]];sign=-sign}
 let z=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)a[i][j]=(a[i][j]*z-a[i][k]*a[k][j])/prev;
 for(let i=k+1;i<n;i++)a[i][k]=0n;prev=z}return sign*a[n-1][n-1]
}
let p2=piv(2),p3=piv(3),p5=piv(5),d=det(p2.ri.map(i=>p2.ci.map(j=>BigInt(M[i][j]))));
if(q.length!==21||F.length!==105||T.length!==105||p2.k!==85||p3.k!==84||p5.k!==85||(d!==3n&&d!==-3n))throw Error('certificate');
console.log('connected, f=(21,105,105), ranks=(85,84,85), determinant',String(d));
```

The 13-vertex construction extends independently of every large-order enumeration. It connects S210 projective cycle packings to the classical matching complex, S188 disjoint matching budget, S208 exact V-joins, and Turing S166's integral Haar distinction: the odd torsion is genuine in a physical tournament, not a dyadic artifact of the sign quotient.
