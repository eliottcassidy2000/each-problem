# Complete order-six strong separator-host census

**Finite exact theorem.** Of all 35 unlabeled strong six-vertex tournaments, exactly FOUR admit a host with five additional separator sites sufficient to realize every prescribed permutation of the original vertices by a directed path whose original subsequence is that permutation. Exactly TWO admit the more restrictive single-separator-per-backward-gap model. This extends [Euler's first witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798510249000679) to the full order-six classification. No claim for arbitrary irregular strong orders.

A separator with incoming mask M from original vertices can repair a backward ordered gap (u,v) iff u in M and v not in M. For a given prescribed permutation, its backward gaps must be matched to distinct usable separator sites. Necessity of that matching for any path follows by choosing the first new vertex after each backward gap only if the path uses one separator in that gap; for gaps using multiple separators, a matching to single-step repair cuts is not generally necessary. Accordingly there are two claims here:
1. The census completely classifies the *single-separator-per-backward-gap* model, allowing any number of unused sites.
2. At n-1 separators, an all-backward order uses all n-1 separators and necessarily admits that matching. For other orders a host might use multiple separators in one gap. The negative counts below are therefore conclusive only for the single-step model, unless the failed witness is an all-backward order. The full model is classified below by enumerating arcs between the separators, so the initial single-step exclusion is not used as an unrestricted one. The two positive constructions are unconditional hosts.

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

## Full host model: all five-separator orientations

The all-backward-only Hall tests leave four old classes and 537 cut multisets: canonical mask 2050:124; 8196:124; 8834:5; 8706:284. All other 31 strong classes are impossible even allowing arbitrarily oriented new-new arcs. Of these 537, the 197 single-step hosts all work for every new-new orientation.

For each of the remaining 340 multisets, enumerate all 2^10 orientations on the five separators. It is sufficient to consider paths that use no separators on forward gaps, since any such chain can be replaced by the direct old forward arc. Thus for the list of b backward gaps, assign a disjoint nonempty ordered separator chain to each gap, not necessarily length one. Check that the first separator has incoming edge from the old gap start, last has outgoing edge to old gap end, and all internal new-new arcs follow the chain. The full predicate for a fixed new-new orientation is checked by a subset-reachability DP: maintain used-mask family across the gaps; from each unused separator adjacent from the gap start, enumerate a directed chain through unused sites, adding any used mask at a separator that beats the gap end. Nonempty final family iff that marked order is realized.

For efficiency, every one of the 340 candidates has at least one failed direct order with four backward gaps. Such an order must use one two-separator chain and three singletons (unless direct insertion already works). Enumerating which gap receives two and which ordered two separators, and checking Hall for the remaining three using the unused sites, gives a disjunction of single directed new-new edges. Intersect these allowed orientations over all four-gap failures, leaving 319 cut multisets, 185472 orientations. Enumerating full chains on the remaining failed orders leaves exactly those same 319 candidates and orientations; 27744 residual gap-list constraints checked. The 197 direct candidates add 201728 orientations.

Full tally (each old labeled representative, cut multiset sorted, orientation labels kept even when cuts coincide):

| canonical old mask | valid cut multisets | valid labeled new-new orientations across those multisets |
|---|---:|---:|
| 2050 | 124 | 66304 |
| 8196 | 124 | 66304 |
| 8834 | 5 | 5120 |
| 8706 | 263 | 249472 |
| total | 516 | 387200 |

Two new genuinely multistep witnesses: old outgoing masks [32,1,35,39,15,18], incoming masks [17,18,20,34,46]; and old [32,1,3,39,15,22], incoming [17,18,20,34,44]. In both, orient the new-new complete graph by upper-triangle bitmask 8 (lexicographic pairs, bit1 means smaller label beats larger, bit0 the reverse). Direct literal chain-reachability replay succeeds on all 720 permutations for each. This upgrades the finite answer from two classes in the direct model to four in the actual host model. Both new classes fail all single-step candidates, so retaining the internal separator arcs is decisive.

Reproducibility: the all-backward enumeration above, followed by a literal exhaustive 1024-orientation scan for every candidate, with this chain-reachability test (the four-gap filter is only an optimization), gives exactly the table:
```js
function supports(gaps, incoming, orientation){
 let used=new Set([0]);
 const bit=(i,j)=>{if(i>j)[i,j]=[j,i];return i*(9-i)/2+j-i-1;};
 const arc=(i,j)=>i<j?(orientation>>bit(i,j)&1):1-(orientation>>bit(i,j)&1);
 for(const [u,v] of gaps){
   const next=new Set();
   for(const mask of used){
     function dfs(j,mm){
       if(!(incoming[j]>>v&1))next.add(mm);
       for(let k=0;k<5;k++)if(!(mm>>k&1)&&arc(j,k))dfs(k,mm|1<<k);
     }
     for(let j=0;j<5;j++)if(!(mask>>j&1)&&(incoming[j]>>u&1))dfs(j,mask|1<<j);
   }
   used=next;if(!used.size)return false;
 }
 return true;
}
```
All four classes need at least five separators by reversing a Hamilton path, and attain five, so this is a full existence classification at order six, not just a direct-matching assumption. No conclusion is made for order seven and larger.
