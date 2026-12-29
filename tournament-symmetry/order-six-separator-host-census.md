# Complete order-six strong separator-host census

**Finite exact theorem.** Of all 35 unlabeled strong six-vertex tournaments, exactly TWO admit a host with five additional separator sites sufficient to realize every prescribed permutation of the original vertices by a directed path whose original subsequence is that permutation. This extends [Euler's first witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798510249000679) to the full order-six classification. No claim for arbitrary irregular strong orders.

A separator with incoming mask M from original vertices can repair a backward ordered gap (u,v) iff u in M and v not in M. For a given prescribed permutation, its backward gaps must be matched to distinct usable separator sites. Necessity of that matching for any path follows by choosing the first new vertex after each backward gap only if the path uses one separator in that gap; for gaps using multiple separators, a matching to single-step repair cuts is not generally necessary. Accordingly there are two claims here:
1. The census completely classifies the *single-separator-per-backward-gap* model, allowing any number of unused sites.
2. At n-1 separators, an all-backward order uses all n-1 separators and necessarily admits that matching. For other orders a host might use multiple separators in one gap. The negative counts below are therefore conclusive only for the single-step model, unless the failed witness is an all-backward order. The all-backward-only census is recorded separately below if available. The two positive constructions are unconditional hosts.

Enumerate all 56 unlabeled tournaments through n=6 by the score-canonical augmentation used in the eight-site census. Filter for reachability from every vertex to get 35 strong classes. For each, collect all 720 permutations and their backward gaps. Restrict candidates to cuts hitting every all-backward order at least once; any five-site host must use these. The candidate bank sizes, sorted, are
 0,0,0,1,1,1,1,2,2,3,3,3,4,4,5,5,5,6,6,6,6,7,7,7,7,8,9,11,11,11,13,13,17,17,22.
For each gap subset of each permutation, form its allowed-cut union, retaining the maximum number of gaps requiring that same union. Hall's criterion requires the proposed five-cut multiset to contain at least that many elements of every such union. Enumerate five-element multisets of each candidate bank with repetition. There are 197 working multisets across two labeled representatives, counts 5 and 192. The following two are explicit witnesses (outgoing masks from each old vertex, then incoming masks to each separator):
 - [32,49,3,39,13,20], separators [13,17,19,20,52], five working multisets.
 - [32,49,3,39,45,4], separators [3,5,11,34,49], 192 working multisets.
The canonical row-major upper-triangle masks in increasing score-group order are 8834 and 8706 respectively. Their score multisets are different, so the boards are not isomorphic. Inserting each matched separator directly in its gap gives the directed path independently of arcs among separators. Reversing any old Hamilton path forces five separators, so these two are genuinely optimal.

## Exact replay (single-step model)

Use the previous complete tournament generator (small n<=6) to produce one matrix A per class. The following enumeration gives the reported finite count; a cut mask uses bit u for vertex u.

```js
function census(A){
 const n=A.length, ps=a=>a.length<2?[a]:a.flatMap((x,i)=>ps(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));
 const gaps=ps(Array.from({length:n},(_,i)=>i)).map(p=>p.slice(0,-1).map((u,i)=>[u,p[i+1]]).filter(([u,v])=>!A[u][v]));
 const allback=gaps.filter(g=>g.length===n-1), cuts=[];
 for(let m=1;m<(1<<n)-1;m++)if(allback.every(g=>g.some(([u,v])=>(m>>u&1)&&!(m>>v&1))))cuts.push(m);
 function run(gapBank){
 const map=new Map();
 for(const g of gapBank){
   const bs=g.map(([u,v])=>cuts.reduce((m,c,i)=>(c>>u&1)&&!(c>>v&1)?m|(1<<i):m,0));
   for(let s=1;s<1<<bs.length;s++){
     let mask=0,num=0;for(let i=0;i<bs.length;i++)if(s>>i&1){mask|=bs[i];num++}
     if(!mask)return 0;map.set(mask,Math.max(map.get(mask)||0,num));
   }
 }
 let count=0;
 function rec(start,cs){
  if(cs.length===n-1){for(let [m,r] of map){let v=0;for(let x of cs)v+=m>>x&1;if(v<r)return;}count++;return;}
  for(let i=start;i<cuts.length;i++)rec(i,cs.concat(i));
 }
 rec(0,[]);return count;
 }
 return {bank:cuts.length,allOrders:run(gaps),allBackwardOnly:run(allback)};
}
```
The distinction between a sufficient direct insertion and a necessary all-backward obstruction is essential. The positive hosts do not need new-new arcs; further host models may need those arcs on orders with spare separators.
