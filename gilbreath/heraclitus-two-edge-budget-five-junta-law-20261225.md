# Simultaneous two-edge Pascal budget five: an exact four-coordinate junta law

25 Dec 2026. Independent extension of the peer's two-edge budget-three classification. This is an exact Boolean strip theorem, not a prime occurrence or Collatz convergence claim.

Let f be the 2^k binary strip indexed by subsets, with f(∅)=f([k])=1. Let Z be subset-zeta over F₂. The two boundary weights are |g|,|h|, where g=Zf and h=Zᵀg; reflection only reindexes the latter. Then g contains ∅ and its weight is odd. The upper transform h(U)=Σ_{A⊇U}g(A) also contains ∅ and has odd weight (since its total parity is g(∅)).

**Theorem.** If both boundary budgets are at most 5, f depends on at most four binary address coordinates. The exact number of possible f on k named coordinates is

    1 + 3 binom(k,2) + 41 binom(k,3) + 152 binom(k,4).

In particular k=5 (a 32-bit strip) has 1,201 words, not merely a weight bound. The count by (right weight,left weight,active coordinates) is:
|g|,|h|,r : coefficient of binom(k,r)
1,1,0 : 1
3,3,2 : 3
3,5,3 : 9
5,3,3 : 9
5,5,3 : 23
5,5,4 : 152.

## Exhaustive finite reduction independent of k

Label the m=|g|−1 nonempty distinct sets A₁,…,Aₘ; m∈{0,2,4}. Each active coordinate has a nonzero incidence mask v∈{1,…,2^m−1} recording which sets contain it. A mask occurring b times can contribute at most b=2 coordinates: restrict attention to the nonempty set of rows that contain this mask. Those rows remain distinct after removing the b identical columns, since all have ones there. The upper zeta transform of the indicator of those distinct projected rows is nonzero, so there is a subset U of the other coordinates with odd number of these rows containing it. For each of the 2^b−1 nonempty subsets V of the b coordinates we then have h(U∪V)=1. As h(∅)=1 and h has weight≤5, b≤2. More generally this gives b≤floor(log₂ s) when |h|≤s and h(∅)=1. Thus fixed odd budgets give a finite family of incidence types, and a polynomial-in-k count, without enumerating all 2^(2^k) words.

For a multiset of active column masks, count all subset intersections of its columns, retaining their intersection mask u (empty intersection = full row mask). For each nonempty subset U, h(U)=popcount(u) mod 2. Adding one column v preserves old subsets and produces a new family with intersection masks u&v; the added weight is the sum of old intersection multiplicities for which popcount(u&v) is odd. This is nonnegative. It is safe to prune when the budget exceeds five; it is also safe to count masks in increasing order.

The following finite certificate enumerates every possible multiset. Counts of intersections may be capped at 6, since a count≥6 cannot enter any odd accepted branch. At leaves count only distinct nonzero rows, multiply by the number of orders of the active columns (r! divided by multiplicity factorials), then divide by m! for arbitrary labeling of the nonempty sets. Inactive coordinates are then chosen by binom(k,r). The complete recursion visits 1,15,1371 states for m=0,2,4 and gives exactly the table above. This shows no active count >4 structurally, independent of k. Z is self-inverse and f depends precisely on the union of g's nonempty support sets (unique multilinear polynomial), so no further quotient of the words is needed.

```js
let pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
let fact=n=>n<2?1:n*fact(n-1);
let all={};
for(let m of [0,2,4]){
 let raw={},visits=0,M=1<<m;
 function dfs(cols,counts,h,start){
  visits++;
  let rows=Array.from({length:m},(_,i)=>cols.map(v=>(v>>i)&1).join(""));
  if(rows.every(x=>x.includes("1"))&&new Set(rows).size===m){
   let key=[m+1,h,cols.length].join();
   let fs=[...new Set(cols)].map(v=>cols.filter(w=>w===v).length);
   raw[key]=(raw[key]||0)+fact(cols.length)/fs.reduce((p,a)=>p*fact(a),1);
  }
  for(let v=start;v<M;v++){
   if(cols.filter(x=>x===v).length>=2)continue;
   let cost=0;
   for(let u=0;u<M;u++)if(pop(u&v)%2)cost+=counts[u];
   if(h+cost>5)continue;
   let nc=counts.slice();
   for(let u=0;u<M;u++)nc[u&v]=Math.min(6,nc[u&v]+counts[u]);
   dfs([...cols,v],nc,h+cost,v);
  }
 }
 let c=Array(M).fill(0);c[M-1]=1;dfs([],c,1,1);
 for(let [key,v] of Object.entries(raw)){if(v%fact(m))throw Error("orbit");all[key]=v/fact(m)}
 if(visits!==({0:1,2:15,4:1371})[m])throw Error("census");
}
let expected={"1,1,0":1,"3,3,2":3,"3,5,3":9,"5,3,3":9,"5,5,3":23,"5,5,4":152};
if(Object.keys(all).length!==6||Object.keys(expected).some(k=>all[k]!==expected[k]))throw Error("count");
console.log(all);
```

An independent direct subset enumeration for k=0,…,6 gave totals 1,1,4,51,335,1201,3146, matching all six refined bins. The original budget-three law is the first two rows. For higher budget the finite incidence bound remains valid: sharp active-coordinate growth and wheel compatibility are next tests. Even the finite named bank does not establish actual prime adjacency or a uniform physical difference bound.
