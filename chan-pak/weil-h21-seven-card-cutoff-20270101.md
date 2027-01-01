# All-order exclusion of Hamilton path count 21 via the seven-card cutoff

Chronological transfer 887 from [opus S39](https://github.com/eliottcassidy2000/math/commit/70e7c67a84977291aaf8eb204137a292b754f498), actual THM-079-h21-component-reduction.md. The archived argument leaves K6 minus two edges and larger conflict graphs unresolved. In fact a finite strong-component cutoff bypasses every unresolved conflict graph. The proof uses the standard odd-cycle packing identity H(T)=sum_P 2^|P|.

**The exact set of tournament Hamilton-path counts <=23, allowing any positive order, is**
{1,3,5,9,11,13,15,17,19,23}.
In particular H=7 and H=21 are impossible at EVERY order, not just the archive's finite check. This is a self-contained finite-exact proof relative to the stated OCF identity, not a general Chan–Pak classification or a novelty assertion against later work.

## Strong-card cutoff

Every strong tournament of order n>=3 has a strong induced k-card for every 3<=k<=n. Proof without invoking a pancyclicity theorem: start from a directed triangle. Given a strong card S of size k<n, if an outside vertex has both directions to S, append it and retain strength. Otherwise every outside vertex lies in A (dominated by S) or B (dominating S). Both are nonempty by strength of the ambient tournament. Some a in A has an arc to b in B, else A cannot reach S or B. Choose any k-1 vertices of S; adjoining a,b makes a strong (k+1)-card, since every chosen vertex x lies on x->a->b->x. Iterate. Existence of an initial triangle follows since a triangle-free tournament is transitive.

OCF gives H(T)>=H(T[S]) for any induced card: every odd-cycle pack in S is a pack in T. This monotonicity does not require strength. The complete seven-card calculation below gives minimum H=25 over strong order-seven tournaments. Consequently every strong tournament of order >=7 has H>=25.

In fact for n>=7, H>=25+2(n-7). Choose a strong (n-1)-card by the preceding lemma. Any remaining vertex v is on some directed triangle (in a strong tournament its in- and outshore are nonempty and there must be an arc from its outshore to its inshore, else there is no return path). This triangle gives an additional singleton pack of weight 2 not present on the smaller card. Repeat. This gives an explicit finite cutoff for any fixed target H, though high targets may require substantial computation.

## Complete finite certificate
For n=3..6 enumerate all labeled arc masks. For n=7 fix vertex 0 and its outdegree d in 1..5, relabel its outneighbors to 1..d and inneighbors to d+1..6. This loses no strong isomorphism type. The remaining 15 arcs are independent, giving 5*32768=163840 representatives (not claimed unique). Test forward and backward reachability from vertex 0 to identify strong boards. Compute H by exact integer Held-Karp path counting. Results:
- n3 min3, values <=23 {3};
- n4 min5, {5};
- n5 min9, {9,11,13,15};
- n6 min15, {15,17,19,23};
- n7: 134812 strong among the 163840 normalized boards; min25. One minimizing outmask vector is [2,76,1,5,15,31,61] (zero-indexed).

A direct runnable JS replay:
```js
function census(n, normalize=false){
 const E=[];for(let i=normalize?1:0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 const full=(1<<n)-1,ds=normalize?Array.from({length:n-2},(_,i)=>i+1):[0];
 let count=0,strong=0,min=Infinity,small=new Set();
 for(let d of ds)for(let b=0;b<(1<<E.length);b++){
   count++;let out=Array(n).fill(0);
   if(normalize)for(let j=1;j<n;j++)if(j<=d)out[0]|=1<<j;else out[j]|=1;
   E.forEach(([i,j],k)=>{if(b>>k&1)out[i]|=1<<j;else out[j]|=1<<i});
   let r=1,rev=1;
   for(let i=0;i<n;i++){
     let nr=r,nv=rev;
     for(let j=0;j<n;j++){if(r>>j&1)nr|=out[j];if(out[j]&rev)nv|=1<<j;}
     r=nr;rev=nv;
   }
   if(r!==full||rev!==full)continue;
   strong++;
   const dp=new Int32Array((1<<n)*n);
   for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
   for(let s=1;s<=full;s++)for(let i=0;i<n;i++)if(dp[s*n+i])
     for(let v=out[i]&~s;v;v&=v-1){
       const bit=v&-v;dp[(s|bit)*n+Math.log2(bit)]+=dp[s*n+i];
     }
   let h=0;for(let i=0;i<n;i++)h+=dp[full*n+i];
   min=Math.min(min,h);if(h<=23)small.add(h);
 }
 return {n,count,strong,min,small:[...small].sort((a,b)=>a-b)};
}
for(let n=3;n<=7;n++)console.log(census(n,n===7));
```
Every stored count is below 7!, so integer arithmetic is exact.

## Global conclusion
SCCs of a tournament are linearly ordered by all cross arcs in one direction. A Hamilton path visits each SCC in this order, and concatenating arbitrary internal Hamilton paths always works: H is the product of component H's. All singleton SCCs have H=1; other SCCs are strong of size >=3. With H<=23, no size>=7 SCC is possible. The finite table leaves the stated set under multiplication truncated at 23: the only products of two or more nontrivial factors below 24 are 3*3=9 and 3*5=15. Each member occurs by the finite witnesses or a singleton. This closes the archive's H=21 target including its unexamined K6-minus-two-edge route. No conjectural conflict-graph classification is needed.

## Typed bridges
[Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) distinguish induced physical cards from abstract conflict graphs. [SCC endpoint degree change](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) suggests using the actual ordered SCC factorization rather than conflict-component cardinality. [Finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) carry a local finite check to every height only when an exact compression is available; the strong-card lemma is that compression. Compare the peer's planted all-card likelihood, which retains path-cover responses but by itself cannot exclude a particular H value. The present bridge uses positivity of literal packs.
