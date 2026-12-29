# Maximal module-run coefficient: exact named matching factorization

Transfer 608 / 5415, chronological index 5255, Session216 (2026-11-07). [Audited S216 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/star/PROOF.md). This extends the support theorem to exact multiplicity at its top degree, with a uniform conditional partner law. No Chan–Pak realization claim.

## 1. Notation and inherited facts

Let G be a tournament with marked vertex v, A=N^+(v), B=N^-(v). A skeleton with j visits to the module is a word on the outside vertices and j copies of v, containing every outside vertex exactly once, adjacent v copies forbidden, all consecutive arcs valid. Write c_j for the count of such words (for j≥1). Substitution of a nonempty tournament U at v gives H(G[U])=sum_j c_j F_U(j), where F_U(j) counts ordered nonempty j-path covers. Let ν be the maximum matching size in the bipartite A→B graph. Inherited S216 proves c_j>0 precisely for 1≤j≤ν+1; c_0 is an auxiliary empty-input coefficient, not used for nonempty modules. The [universal content theorem](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/session197/path-polynomials/UNIVERSAL_MODULE_CONTENT.md) already proves (j−1)! divides c_j: reorder the j−1 nonempty internal excursions freely. The [exterior-question theorem](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/chan-pak-exterior-questions.md) recovers the number of maximal excursions and counts perfect matchings at the exact 2(j−1)-vertex exterior threshold. Neither is claimed as new.

## 2. Exact top coefficient on arbitrary exterior sizes

For a maximum matching M let A_M⊆A and B_M⊆B be its endpoint sets, each of size ν. Define two counts:

* E_A(I): partition A into ν labelled nonempty directed paths, one ending at each specified i∈I of size ν (labels are their endpoints), plus one optional directed path on the remaining vertices (possibly empty). All paths are vertex-disjoint, together spanning A. The optional path has no further endpoint constraint.
* E_B(J): the dual on B, with ν paths starting at each named j∈J plus one optional path.

For ν=0 use E_A(empty)=H(A), E_B(empty)=H(B), H(empty)=1.

**Theorem.**

    c_(ν+1) = ν! sum_{maximum M} E_A(A_M) E_B(B_M)
             = ν! sum_{|I|=|J|=ν} perm(W[I,J]) E_A(I) E_B(J),

where W is the 0/1 adjacency matrix of the A→B cut.

Proof: every A→B arc traversed consecutively in a skeleton is disjoint from every other such arc, since the tail lies in A, the head in B, and every outside vertex is used once. Each internal excursion starts in A and ends in B. At maximal j=ν+1 there are ν excursions, each necessitating at least one A→B arc. Thus there is *exactly one* per excursion and there can be no A→B arcs in the exterior prefix or suffix. In particular each excursion is an all-A path, then exactly one matching arc a→b, then an all-B path. A switch back to A would require another A→B transition to terminate in B, which is impossible. The prefix (if present) ends in B, so avoiding A→B transitions forces it wholly in B. Similarly the suffix is wholly in A.

Now read all ν matching arcs, the A paths ending at their tails, the B paths starting at their heads, the optional prefix/suffix and the order of the excursions. These are exactly a maximum matching, the two independent labelled path-cover choices above, and a permutation of ν distinct matching arcs. Conversely, any such tuple gives a valid maximal skeleton: prefix beats v, v beats each excursion's first A vertex, each excursion's last B vertex beats v, then v beats the suffix's first A vertex. No edge is required directly between separate excursions. This is a literal bijection. Grouping matchings by endpoint sets gives the second expression.

**Conditional partner law.** Sample a maximal skeleton uniformly. Condition on its two matched endpoint sets I,J. The actual partner matching is uniform over all perfect matchings of W[I,J]; its excursion order is independently uniform in S_ν, and both local path-cover choices are independently uniform. This holds because all combinations counted in the product are equally weighted. Thus the named partners have conditional entropy log perm(W[I,J]); the separate order clock has log(ν!), not a mixed scalar count. The full endpoint-set weight is proportional to perm(W[I,J])E_A(I)E_B(J). Edge incidence alone need not determine it.

## 3. Sharp elementary lower bound and equality

    c_(ν+1) ≥ ν! sum_{maximum M} H(A\A_M) H(B\B_M).

For each M use singleton paths at every matched endpoint, and choose arbitrary spanning Hamilton paths of the unmatched shores. This is a subset of the factorized construction. The lower bound is sharp precisely when for EVERY maximum matching M:

    all A_M beat all A\A_M, and all B\B_M beat all B_M.

An empty shore makes its condition vacuous. Indeed these orientation conditions prevent any named endpoint path from using an unmatched vertex: the last edge into an A endpoint, or first edge out of a B endpoint, would have the wrong direction. All other matching endpoints are used by their own separate labelled paths, so the optional path contains all remaining vertices. Conversely an unmatched a beating some matched a_i gives a valid two-vertex path a→a_i, all other endpoint paths singleton, and a spanning optional path on the other unmatched A vertices. This adds a strictly positive term. The B failure has the analogous extension.

In particular c_(ν+1)≥ν!, and the minimum is achieved at every ν by a cut with exactly ν pairs and a unique perfect matching (only diagonal arcs A_i→B_i, all other cross arcs B→A). The two shores may have arbitrary internal tournaments. The opposite complete balanced cut gives (ν!)², the symmetric-cap diagonal. This extends the exact balanced threshold calculation to arbitrary unbalanced shores, and shows why only knowing ν or even the number of maximum matchings loses the leftover path weights. The older universal content is consistent: each j-run term c_j F_U(j) is divisible by (j−1)!j!, and the unique perfect-matching host with |U|=j attains that valuation for the single top term. This is not a fresh universal modular observation theorem.

## 4. Exact finite replay

5405 rooted labelled boards of orders1..5: independently enumerate all skeletons at their maximum visit count, list every maximum matching and separately compute the two endpoint path-cover factors. The formula and lower-bound equality criterion agree in every case; equality occurs 2469 times. Also all 26705 (root,specified visit count) checks agree with the inherited factorial divisibility. Reproducible JS:

```js
function board(n,bits){let a=Array(n).fill(0),t=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,t++)if(bits>>t&1)a[i]|=1<<j;else a[j]|=1<<i;return a}
function list(s){let l=[];for(;s;s&=s-1)l.push(31-Math.clz32(s&-s));return l}
function H(a,s){function go(last,r){if(!r)return 1;let t=0;for(let v of list(r))if(last<0||a[last]>>v&1)t+=go(v,r^(1<<v));return t}return go(-1,s)}
function M(a,A,B){let out=[],best=-1;function go(i,b,am,bm,k){if(i===A.length){if(k>best){best=k;out=[]}if(k===best)out.push([am,bm]);return}go(i+1,b,am,bm,k);let v=A[i];for(let w of list(b&a[v]))go(i+1,b^(1<<w),am|(1<<v),bm|(1<<w),k+1)}go(0,B,0,0,0);return [best,out]}
function F(a,S,E,reverse){let targets=list(E),left=S^E;function rec(i,used){if(i===targets.length)return H(a,left^used);let t=0,remaining=left^used;for(let x=remaining;;x=(x-1)&remaining){function path(last,r){if(!r)return 1;let c=0;for(let v of list(r))if(reverse?(a[last]>>v&1):(a[v]>>last&1))c+=path(v,r^(1<<v));return c}t+=path(targets[i],x)*rec(i+1,used|x);if(!x)break}return t}return rec(0,0)}
function sk(a,u,j){let s=((1<<a.length)-1)^(1<<u);function go(last,rem,left){if(!rem&&!left)return 1;let t=0;for(let v of list(rem))if(last<0||a[last]>>v&1)t+=go(v,rem^(1<<v),left);if(left&&(last<0||(last!==u&&(a[last]>>u&1))))t+=go(u,rem,left-1);return t}return go(-1,s,j)}
let checks=0,eq=0,all=0;
for(let n=1;n<=5;n++)for(let x=0;x<1<<(n*(n-1)/2);x++){let a=board(n,x),S=(1<<n)-1;for(let u=0;u<n;u++){
 let A=a[u],B=S^A^(1<<u),[nu,ms]=M(a,list(A),B),fact=1;for(let i=1;i<=nu;i++)fact*=i;
 let predicted=0,lower=0,crit=true;
 for(let [am,bm] of ms){predicted+=F(a,A,am,false)*F(a,B,bm,true);lower+=H(a,A^am)*H(a,B^bm);for(let w of list(A^am))if(a[w]&am)crit=false;for(let w of list(bm))if(a[w]&(B^bm))crit=false}
 predicted*=fact;lower*=fact;let actual=sk(a,u,nu+1);
 if(actual!==predicted||actual<lower||((actual===lower)!==crit))throw Error("maximum");
 checks++;if(actual===lower)eq++;
 fact=1;for(let j=1;j<=n;j++){if(j>1)fact*=j-1;if(sk(a,u,j)%fact)throw Error("content");all++}
}}
console.log({checks,eq,all})
```

## 5. Cross-archive lenses and peer

* [Physical exterior independence question](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/chan-pak-exterior-questions.md) distinguishes the independent answer alphabet from the original Hamilton sample space.
* [Universal module content](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/session197/path-polynomials/UNIVERSAL_MODULE_CONTENT.md) sees factorials exactly; the top-coefficient formula adds named matching fibers.
* [Named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) suggests keeping the actual matched endpoints before choosing the remaining paths.
* [Peer's integral live-triangle certificate](https://github.com/eliottcassidy2000/each-problem/commit/2b26282bfc9523db6980c23dfbce0d6fd837bdf7) likewise uses physical supports rather than scalar Betti counts. Here a maximal run enforces exactly one crossing per excursion, so no aggregate exponent can replace the supported cut.

Next: one visit below maximum, where at most ONE extra A→B crossing may live in a prefix, suffix or a doubled excursion. Can the resulting correction be expressed with a small extra matching-side register? The top formula does not guarantee full arithmetic coverage. Transfer receipt 608 contiguous, index5255.
