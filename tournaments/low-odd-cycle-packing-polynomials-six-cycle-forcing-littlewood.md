# All tournament odd-cycle packing profiles with at most six odd cycles

Source [S616, HYP-2187](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68998-L69003). The old last H=21 case asked whether six directed odd cycles can have exactly two disjoint pairs; finite n≤8 data suggested no. Here is an all-order forcing theorem and the entire low-cycle polynomial classification.

Let C(T) be the polynomial Σ_k α_k z^k where α_k is the number of unordered collections of k vertex-disjoint nontrivial directed odd simple cycles. Distinct cyclic orders on one support are distinct cycles. If α_1≤6, the possible C(T) are **exactly** the products of the six factors
[
1+z,\quad1+2z,\quad1+4z,\quad1+5z,\quad1+6z,\quad1+6z+z^2
]
with the sum of their linear coefficients at most6, including the empty product. The factors correspond to strong components of orders 3,4,5,5,5,6 respectively. Singleton padding never changes C. In particular when α_1=6 the possible α_2 values are exactly
[
\{0,1,5,8,9,12,13,14,15\}.
]
So α_2=2 is globally impossible, not just for n≤8. The factor list also classifies every higher packing coefficient in this domain.

## Reduction to order six (elementary, independent of Hamilton lower bounds)

Every strong tournament on n≥3 has a strongly connected induced subtournament of each order3..n. To see the deletion step, take a maximum proper strong subtournament S (a directed triangle exists: a shortest directed cycle in a tournament is a triangle). If |S|≤n−2, any outside vertex with mixed incidences extends S strongly, a contradiction. Thus each outside vertex is either dominated by all S (type D) or dominates all S (type U). Both types occur and some edge D→U exists by strong connectivity. Adding its two endpoints gives a strongly connected enlargement. By maximality there are exactly two outside vertices, and removing any one vertex of S leaves a strong tournament of size n−1: each remaining core site lies in the triangle U→site→D→U. Induction gives every lower order.

A strong tournament on n≥3 has at least n−2 directed triangles: induct using a strong n−1 subtournament, whose omitted vertex has mixed incidences since the whole is strong. There is a directed arc from an outneighbor of the omitted vertex to an inneighbor inside the strong core (otherwise the former set has no path to the latter). This gives at least one new triangle. Also every strong tournament has a spanning directed cycle: take a longest cycle; a mixed outside vertex inserts between two consecutive cycle vertices, or if all outside vertices are uniform then a D→U edge inserts two. Both contradict maximality. Consequently strong order n≥7 has at least n−2 directed triangles, one directed 5-cycle in a strong 5-subtournament and one directed 7-cycle. That is at least n≥7 odd cycles. Therefore all nontrivial strong SCCs with at most six odd cycles have order≤6.

Every directed cycle is contained in one SCC, so C multiplies across ordered strong components. Conversely every ordered join of these strong representatives realizes its product. It now suffices to enumerate strong labeled tournaments on orders3..6, a finite exact proof with no large-order sample assumption.

## Exact finite bank

Among strong boards with α1≤6, the number of labeled representatives by (α1,α2) is:
* order3: (1,0):2;
* order4: (2,0):24;
* order5: (4,0):240, (5,0):120, (6,0):120;
* order6: (6,1):720.

Higher coefficients vanish in all these components (at most two odd cycles can be disjoint in order6). Enumerate the 8+64+1024+32768 labeled tournaments. A cycle is counted once by starting at its smallest vertex and listing its other vertices in cyclic order. Reproducible minimal code:

```js
for(let n=3;n<=6;n++){
 const edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 let count=new Map;
 for(let mask=0;mask<1<<edges.length;mask++){
  let a=new Int32Array(n);
  edges.forEach(([i,j],k)=>{if(mask>>k&1)a[i]|=1<<j;else a[j]|=1<<i});
  let full=(1<<n)-1,r=1,old=0;
  while(r!==old){old=r;for(let i=0;i<n;i++)if(r>>i&1)r|=a[i]}
  if(r!==full)continue;
  r=1;old=0;while(r!==old){old=r;for(let i=0;i<n;i++)if(a[i]&r)r|=1<<i}
  if(r!==full)continue;
  let cycles=[];
  for(let root=0;root<n;root++){
   function visit(v,used,l){
    if(l>=3&&l%2&&(a[v]>>root&1))cycles.push(used);
    if(l<5)for(let k=root+1;k<n;k++)if((a[v]>>k&1)&&!(used>>k&1))visit(k,used|1<<k,l+1);
   }
   visit(root,1<<root,1);
  }
  if(cycles.length>6)continue;
  let pairs=0;
  for(let i=0;i<cycles.length;i++)for(let j=i+1;j<cycles.length;j++)if(!(cycles[i]&cycles[j]))pairs++;
  let key=cycles.length+','+pairs;count.set(key,(count.get(key)||0)+1);
 }
 text({n,entries:[...count.entries()].sort()});
}
```

For α1=6, the product factorizations by linear coefficient partition are [6] (two factors; pair0 or1), [5,1] (5), [4,2] (8), [4,1,1] (9), [2,2,2] (12), [2,2,1,1] (13), [2,1,1,1,1] (14), [1^6] (15). This proves exactly the claimed set, including attainability.

## Relation to H=21 and scope

The established odd-cycle packing identity H(T)=C_T(2), e.g. consequence of [Grinberg–Stanley, The Redei--Berge symmetric function of a directed graph](https://arxiv.org/abs/2307.05569), turns the archive's last profile (6,2,0) into the impossible H21 case. Independent of the archive's previous reductions, the classical [Busch strong-tournament lower bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) and exact small HP DP already exclude 7 and21 globally: n≥7 implies H≥25, and strong n≤6 have H sets {3}, {5}, {9,11,13,15}, {15,17,19,23,25,27,29,31,33,37,41,43,45}; neither7 nor21. Multiplication over SCCs then rules out 7 (prime) and21 (its only nontrivial factorization3·7). We do not claim first priority for these known arithmetic exclusions. The new theorem is the *whole low odd-cycle packing polynomial*, proving the archive's stronger forcing question directly without a Hamilton lower-bound theorem.

Connects [strong one-apex Ferrers extremizers](https://github.com/eliottcassidy2000/proven-conjectures/commit/71cd536aec5882c20a6a6989a97b26973f80ef61), exact SCC monoid and named disjointness, and the partition function bridge. Does not establish the absence of other forbidden Hamilton counts or unrestricted Chan–Pak.