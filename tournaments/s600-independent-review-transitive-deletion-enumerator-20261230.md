# Independent S600 review and full transitive-deletion score enumerator

This reviews [strong circular dichotomy, fragile classes and deletion depth](https://github.com/eliottcassidy2000/each-problem/commit/5617d5927a856d1edc8ebe78382f14bca1a35630) and strengthens the maximum-score deletion theorem to an enumerator of all transitive induced subsets.

## 1. Independent structural and probability review

All stated S600 claims pass.

* A nontransitive tournament contains a directed triangle. If a locally transitive tournament were nonstrong, a vertex in a different SCC would dominate or be dominated by that triangle, contradicting the relevant transitive neighborhood. Thus the strong/transitive dichotomy is exact. For distinct nonantipodal circular sites, the source of a transitive tournament places every site in one open forward semicircle; the converse is immediate.
* If deletion of v from a strong local tournament is transitive, its deletion has a unique linear order. Mark O where v beats a site, I where the site beats v. A directed triangle containing v requires O then I. An I O I subword has an earlier I dominating the triangle determined by its last two sites and v. An O I O subword has a later O dominated by the triangle determined by its first two sites and v. Both violate locality. Hence the mixed word with O-before-I must be exactly O^a I^b with both nonempty. The resulting C3 substitution has precisely the triangles consisting of its marked root, one site from A and one from B. The critical sites are the root and any sole vertex of A or B. This yields the stated unique two-critical class and n−4 one-critical classes; the root is intrinsic when unique, so the ordered (a,b) parameters identify the isomorphism class, and converse swaps them.
* The equidistribution of labelled local tournaments under iid circular points can be verified directly in the named root chart: fix one root angle, shift every opposite-side site antipodally to one open forward semicircle, and record its original half-turn bit. The other n−1 sites have an equiprobable linear order and independent fair bits. The inverse chart is unique: flip the arcs across the cut determined by the in-neighbors of the root, so the root becomes a source and the remainder is transitive. This shows each labelled local tournament has probability 1/[(n−1)!2^(n−1)]. A root-preserving local automorphism fixes the corresponding switched transitive order. An automorphism preserving at most two critical sites fixes them individually, since tournament automorphism groups have odd order (an involution would reverse the arc on a swapped pair; Cauchy's theorem excludes even order). Every listed fragile class therefore has trivial automorphism, as does the transitive class, and each has physical probability n/2^(n−1).
* In the named cyclic gap chart the gaps are Dirichlet(1,...,1). Transitivity corresponds to one gap>1/2, and on the strong event deletion-criticality corresponds to the adjacent pair sum>1/2. The Beta(2,n−2) tail is n/2^(n−1), less the two individual tails for the strong restriction. Two nonadjacent critical sites would demand total gap mass>1. For adjacent critical sites sharing gap b, subtract 1/2−b from each outer gap; the remaining n−1 coordinates have total b, hence all original gaps are <1/2 automatically. The volume integral (n−1)∫_0^(1/2)b^(n−2)db is exactly 2^(1−n), proving the published four-way probabilities. The geometric and chart ledgers agree.

## 2. Exact deletion enumerator

**Theorem.** For any locally transitive tournament T on n vertices with outdegrees d_v, the number t_s of transitive induced vertex subsets of size s≥1 is

    t_s=Σ_v binom(d_v,s−1).

Equivalently, the ordinary transitive-subset generating polynomial is

    1+X Σ_v (1+X)^(d_v).

Each nonempty transitive induced tournament has a unique source v, and its other vertices are a subset of N⁺(v). Conversely every subset of N⁺(v) is transitive by locality and v beats them all. These possibilities are disjoint between different sources, so the formula counts each subset exactly once.

In particular maximum transitive size is1+Δ^+(T). The **number** of smallest-cardinality deletion sets that leave a transitive tournament is exactly the multiplicity of the maximum outdegree: each maximum transitive subset consists of its source and that source's ENTIRE out-neighborhood, and one takes its complement. Thus score maximum determines deletion depth and score-maximizer multiplicity determines the number of minimum repairs.

For iid uniform circular points, d_v is Bin(n−1,1/2) marginally. Hence

    E[t_s]=n binom(n−1,s−1) 2^(−s+1)
          =s binom(n,s) 2^(−s+1).

This expectation uses no independence of different score vertices; their correlations are not being removed. For k deletions, t_(n−k) counts every actual successful k-deletion card, not just source-wise possibilities. Markov therefore supplies a direct upper bound min(1,(n−k)binom(n,k)2^(−n+k+1)) on probability of a transitive card after k deletions. It is not asserted that this general bound gives the exact deletion-depth distribution.

## 3. Independent labeled replay

Enumerate all labeled tournament masks for n=3,...,6. Test locality directly by forbidding a vertex dominating or dominated by a directed triangle. Enumerate every induced subset for the transitive count and check its degree-polynomial formula. For strong local boards count critical vertices by intersection of all directed triangles. This does not use the complemented-word enumeration from S600.

```js
function choose(n,k){if(k>n)return 0;let c=1;for(let j=1;j<=k;j++)c=c*(n-j+1)/j;return c}
function pop(x){let t=0;for(;x;x&=x-1)t++;return t}
function fact(n){let p=1;for(let i=2;i<=n;i++)p*=i;return p}
for(let n=3;n<=6;n++){
 let P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);
 let H=[0,0,0,0,0];
 for(let mask=0;mask<1<<P.length;mask++){
  let a=Array(n).fill(0);
  for(let q=0;q<P.length;q++){let [i,j]=P[q];if(mask>>q&1)a[i]|=1<<j;else a[j]|=1<<i}
  let tri=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
   if((a[i]>>j&1)+(a[i]>>k&1)===1&&(a[j]>>i&1)+(a[j]>>k&1)===1)
    tri.push((1<<i)|(1<<j)|(1<<k));
  }
  let local=true;
  for(let t of tri)for(let v=0;v<n;v++)if(!(t>>v&1)&&((a[v]&t)===t||(a[v]&t)===0))local=false;
  if(!local)continue;
  let s=a.map(pop),hist=Array(n+1).fill(0);
  for(let b=0;b<1<<n;b++)if(tri.every(t=>(b&t)!==t))hist[pop(b)]++;
  for(let k=1;k<=n;k++)if(hist[k]!==s.reduce((z,v)=>z+choose(v,k-1),0))throw Error("enumerator");
  if(tri.length===0)H[0]++;
  else{let crit=Array.from({length:n},(_,v)=>v).filter(v=>tri.every(t=>t>>v&1));H[crit.length+1]++}
 }
 if(n>=4){
  let F=fact(n-1),ex=[n*F,(2**(n-1)-n*(n-2))*F,n*(n-4)*F,n*F,0];
  if(H.some((x,i)=>x!==ex[i]))throw Error("critical");
 }
 console.log({n,H});
}
```

The direct labeled ledgers are n=3 [6,0,0,0,2], n=4 [24,0,0,24,0], n=5 [120,24,120,120,0], n=6 [720,960,1440,720,0]. All weighted score/deletion identities agree. The formula describes transitive-card geometry for locally transitive boards, not a general Lonely Runner or Hamilton count.
