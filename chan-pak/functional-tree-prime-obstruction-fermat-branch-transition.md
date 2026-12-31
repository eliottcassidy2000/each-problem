# A prime-count obstruction for functional trees, and the first Fermat-prime branching transition

This note connects the Collatz reachability poset, the Chan–Pak linear-extension spectrum (including [Conjecture 5.17 of Computational complexity of counting coincidences](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf) and the logarithmic-size problem studied in [Linear extensions and continued fractions](https://arxiv.org/abs/2401.09723)), and a concrete degree-two to degree-three transition. It does not settle Collatz, the height-two spectrum conjecture, the existence of further Fermat primes, or a Moore-graph problem.

## The invariant is orientation and factorization, not tree-shaped appearance

Write e(P) for the number of linear extensions. A series-parallel poset starts from one-point posets and uses ordinal sums P⊕Q and disjoint unions P∥Q. Their exact counts are
```
e(P⊕Q)=e(P)e(Q),
e(P∥Q)=binom(|P|+|Q|,|P|)e(P)e(Q).
```
For a prime p, a series-parallel P with e(P)=p has necessarily the form
```
C_r ⊕ (C_(p−1) ∥ C_1) ⊕ C_s    (r,s≥0).
```
Indeed each genuine parallel node contributes an integer factor ≥2. Since the product is prime, exactly one parallel node occurs. Its two children and all other pieces are chains. A binomial coefficient binom(n,k) can be prime only at k=1 or n−1: its prime divisors are ≤n, whereas for 2≤k≤n−2 it is >n. Thus the parallel node has n=p and one singleton shore. All ordinal nodes above it concatenate chains before and/or after it. Conversely the displayed form has exactly p extensions.

**Consequences.** Any series-parallel realization of a prime p requires ≥p vertices and height ≥p−1. At height two, series-parallel posets realize no prime above 3. Therefore the almost-completeness of height-two linear extension counts cannot follow merely by recursively gluing rooted forests or other series-parallel pieces, and the logarithmic-size prime realization problem cannot be solved within that class. This is unconditional for every prime, including each actual Fermat prime F_j=2^(2^j)+1. If there were further Fermat primes, every series-parallel realization would require doubly exponentially many vertices in j.

For the shortcut Collatz map T(x)=x/2 if even and (3x+1)/2 if odd, stop on hitting 1. Take any finite part of the actual basin of 1, ordered by forward reachability (root may be maximal or use the dual). Each vertex has a unique forward trajectory; surviving ancestors form a chain, so the Hasse diagram of its restricted reachability order is a rooted forest. Recursively removing a root makes a parallel union of branches, with the root added in ordinal sum. The same factorization theorem applies to every finite Collatz basin poset, independently of a degree bound or geometric embedding. A Hasse diagram built from an actual stopped basin is acyclic by definition of the stopping time; that fact is no evidence that all integers lie in this basin. A disjoint infinite oriented ray satisfies all finite forest conditions yet never hits its root target.

## A literal first 3→5 transition

The four-point poset N with relations a<c, b<c, a<d and no others has e(N)=5: its two-minimum branching gives 3 extensions starting at a and 2 starting at b. It is obtained from two independent two-chains a<d and b<c (6 shuffles) by one directed guard a<c, which removes exactly one shuffle (b,c,a,d). Its underlying Hasse graph is a path of maximum degree 2. It is NOT a rooted forest order (one vertex has two immediate predecessors and another has two immediate successors). This is the minimal prime exceeding the order, and it marks a change in composition rather than simply a higher numerical count. The previous prime 3 has a series-parallel realization of size 3.

The next Fermat prime 17 has a seven-element degree-3 tree realization:
```
0<1<3<4<5,  2<3,  0<6.
```
The Hasse graph is connected with six edges, max degree 3 at vertex 3. Its minimal elements are 0,2. If 0 is first, the other six comprise a free singleton 6 and a five-element poset with 1 and 2 both below the chain 3<4<5. It has 6·2=12 extensions. If 2 is first, 0 is forced second, after which 6 interleaves with the chain 1<3<4<5 in five ways. Hence e=12+5=17.

Finite complete enumeration verifies no poset on ≤6 vertices has 17 extensions. Every poset admits a topological labeling; for n≤6 it suffices to examine every subset of edges i→j with i<j and count compatible permutations by ideal-subset dynamic programming. No transitive-reduction deduplication is required for a nonexistence check. Counts of distinct realizable numbers for n=1,...,6 are 1,2,4,9,23,62. The degree-≤2 connected tree case is an oriented path. Independently enumerate all 2^(n−1) oriented paths through n=18 using an insertion-rank recurrence: if the new last vertex's rank among k+1 vertices is j (zero-based), its compatible rank counts are the prefix sum over old ranks <j for a rising edge, suffix sum over old ranks ≥j for a falling edge. Truncation at 258 is safe when testing exact counts ≤257 since all terms nonnegative. No oriented path on ≤17 vertices has 17 extensions; four path orientations on n=18 do. Disconnected forests of paths cannot evade this lower bound below 17 vertices for a prime 17: their multinomial factor is >1 and has all prime factors ≤n. Thus, on the seven-vertex optimal-size realization of 17, an undirected tree Hasse diagram MUST have degree at least 3, and this explicit witness attains that bound. This is a certified finite degree-2 to degree-3 transition for Fermat-prime extension numbers, not a theorem about existence of Moore graphs or all higher Fermat primes.

## Reproducible exact census (JavaScript)

```js
function extensionCount(pre) {
 const n=pre.length, dp=Array(1<<n).fill(0); dp[0]=1;
 for(let S=0;S<1<<n;S++) if(dp[S])
  for(let v=0;v<n;v++) if(!(S>>v&1)&&(pre[v]&S)===pre[v])
   dp[S|1<<v]+=dp[S];
 return dp.at(-1);
}
for(let n=1;n<=6;n++){
 const values=new Set;
 for(let mask=0;mask<2**(n*(n-1)/2);mask++){
  let pre=Array(n).fill(0),k=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)
   if(mask>>k&1)pre[j]|=1<<i;
  values.add(extensionCount(pre));
 }
 if(values.has(17))throw Error("counterexample");
 console.log(n,values.size);
}
if(extensionCount([0,1,0,6,8,16,1])!==17)throw Error("witness");
function pathCount(mask,n){
 let a=[1];
 for(let k=1;k<n;k++){
  let b=Array(k+1),s=0;
  if(mask>>(k-1)&1){
   for(let j=0;j<=k;j++){b[j]=Math.min(258,s);if(j<k)s+=a[j]}
  }else{
   for(let j=k;j>=0;j--){b[j]=Math.min(258,s);if(j>0)s+=a[j-1]}
  }
  a=b;
 }
 return Math.min(258,a.reduce((s,v)=>s+v,0));
}
for(let n=2;n<=18;n++){
 let c=0;
 for(let mask=0;mask<2**(n-1);mask++)if(pathCount(mask,n)===17)c++;
 if(c!==(n===18?4:0))throw Error("path census");
}
```

## Relation to the Moore transition

The precise bridge is *local branching versus global closure*. In a rooted functional tree the forward arrow makes every ancestor chain comparable, so branch independent-shuffle factors are unavoidable. A degree-three Moore upper bound counts nonbacktracking paths as distinct until collisions; an undirected tree is the universal collision-free local model, while a Moore graph has global path identifications. The N guard realizes a different operation: directed inter-branch dependence makes extension counts no longer a product of binomial factors even though the undirected Hasse carrier is still a tree. The degree-3 realization of 17 adds a second orientation interaction. Hence ordinary tree topology alone does not control the prime factor spectrum. No assertion of equivalence between the Moore graph existence problem and the arithmetic questions follows.

Archive lenses to revisit: [localized phase placement](https://github.com/eliottcassidy2000/math/commit/eb3a22762500953e5c00e7a16ed6662f4ee3ea6f), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6). A productive next question is how many genuinely non-series-parallel directed guards are needed to realize a specified large prime with O(log p) vertices, and whether this can be expressed as a lower bound in terms of directed branch interaction rather than undirected treewidth.
