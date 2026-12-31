# S90ac transfer: exact orbit-certificate erasure budget for tournaments

Archive 687/5413, source index 500, opus S90ac [f5f71849](https://github.com/eliottcassidy2000/math/commit/f5f71849c2972a34387f2ffc4e34f5a4bc6d5702). Full "symmetry truths" script and output read. The source's entropy of a uniform labeling of a fixed tournament really is log₂(n!/|Aut(T)|). It must not be subtracted from binom(n,2) as if every comparison supplied an independent bit of that labeling. Nor does setwise invariance mean each vertex is fixed. A tournament's automorphism group has odd order (any element of order two swaps some pair, impossible for its unique directed arc); thus reflections can be converse symmetries rather than ordinary automorphisms. Triangular and hexagonal tilings are distinct duals; square is self-dual. Physical time and the molecular analogies in the archive do not follow from these formal comparisons.

## Exact response to the comparison-budget question

Let T be a labeled tournament on n≥3 vertices and E a set of omitted physical arc queries. Call E **safe** if every one of the 2^|E| completions of the other arcs is isomorphic to T, so its isomorphism class is uniquely certified by the observed arcs. Put m=binom(n,2).

1. Every safe set is a matching; furthermore every omitted arc i→j has score difference d⁺(i)−d⁺(j)=1 in T. Thus every class certificate by literal physical query needs at least m−floor(n/2) comparisons.
2. This lower bound is attained on every transitive tournament, by omitting a matching of consecutive pairs in its linear ordering. The unqueried edges of a transitive class certificate are exactly such matchings.
3. The optimal worst-case adaptive number of literal arc queries for identifying the unlabelled tournament class is m for all n≥3. The optimal fixed bank likewise needs m. At n=1,2 the class is known with zero queries.

Proof of 1: flipping one arc i→j changes scores p,q to p−1,q+1. Preservation of their multiset (all others unchanged) forces p=q+1. If two omitted arcs share an endpoint, first flip either. The second arc retains its direction, but one of its endpoint scores changed by ±1, the other did not. It cannot still have difference one, so flipping it cannot preserve the score multiset. This contradicts safety. Thus a matching is mandatory, regardless of adaptive query choices.

For 2, if an arc in a transitive order skips a vertex, reversing only it produces a directed triangle. If omitted edges are consecutive disjoint pairs, any combination is just the adjacent transpositions of that order; every completion remains transitive. This proves both necessity and sufficiency.

For 3, a regular tournament at odd order has equal scores, so no arc can be omitted. At even order n≥4 adjoin one dominating source to a regular tournament on n−1 vertices. All internal scores equal (n−2)/2; the source score n−1 differs by n/2≥2. No arc has score difference one, hence no single erasure is safe. On these inputs an adaptive transcript omitting any arc still has two nonisomorphic completions, so at least m queries are necessary. Conversely reading all arcs works. For a fixed bank, even considering transitive inputs alone, any specified omitted edge can be placed nonconsecutively in one such ordering, so no fixed omission works. This is a worst-case class-identification result; it does not contradict savings from aggregated writhe/coin-weighing probes, which are a different query alphabet.

## A genuinely joint obstruction at six sites

The matching condition, score difference condition, and even individual isomorphism of each flip are NOT sufficient. On n=6, label edges lexicographically and encode bit1 as i→j for i<j. Mask 280 has isomorphic single flips at (0,3) and (2,5); the explicit relabelings are cyclic shifts +1 and −1 respectively. Masks are 284 and 2328; all three give Hamilton path count 41. Both flips together give mask 2332 and Hamilton count 45. Scores still have the same multiset (three 2s and three 3s), so the failure is a global constraint invisible to the score register. The two omitted edges are disjoint. Adding a transitive dominating prefix preserves this counterexample for every larger order, because every Hamilton path traverses that prefix first.

Exact orbit census through six vertices:
| n | isomorphism classes | maximum safe erasure size histogram (size: number of classes) |
|--:|--:|---|
|3|2|0:1, 1:1|
|4|4|0:2, 2:2|
|5|12|0:5, 1:3, 2:4|
|6|56|0:26, 1:19, 2:7, 3:4|

No disjoint individually isomorphic pair with a bad joint flip occurs at orders below six in this complete census. A non-twin individually isomorphic flip already occurs at n=4 mask4, edge (0,2); the graph's individual isomorphisms cannot be modeled solely by twin exchanges.

## Exact replay

Enumerate labeled masks; adjacent vertex transpositions generate each isomorphism orbit. Test all subsets of individually isomorphic flip edges that form a matching, checking every completion. This covers the possible safe sets by the theorem. All 33,864 labeled masks from n=3..6 are accounted for.

```javascript
for(let n=3;n<=6;n++){
 const edges=[],eid=Array.from({length:n},()=>Array(n));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){eid[i][j]=eid[j][i]=edges.length;edges.push([i,j]);}
 const m=edges.length,N=1<<m;
 const maps=Array.from({length:n-1},(_,k)=>edges.map(([i,j])=>{
  const a=i===k?k+1:i===k+1?k:i,b=j===k?k+1:j===k+1?k:j;
  return [eid[a][b],a>b?1:0];
 }));
 const perm=(x,mp)=>mp.reduce((v,[h,sign],i)=>v|((((x>>i)&1)^sign)<<h),0);
 const cls=new Int32Array(N).fill(-1),reps=[];
 for(let x=0;x<N;x++)if(cls[x]===-1){
  const q=[x],id=reps.length;cls[x]=id;reps.push(x);
  for(let i=0;i<q.length;i++)for(let mp of maps){const y=perm(q[i],mp);if(cls[y]===-1){cls[y]=id;q.push(y);}}
 }
 const hist={};let pairbad=null;
 for(let x of reps){
  const ties=[];for(let e=0;e<m;e++)if(cls[x^(1<<e)]===cls[x])ties.push(e);
  let max=0;
  function rec(i,used,bag){
   max=Math.max(max,bag.length);
   for(let p=i;p<ties.length;p++){
    const e=ties[p],ms=(1<<edges[e][0])|(1<<edges[e][1]);if(used&ms)continue;
    let ok=true;
    for(let z=0;z<1<<bag.length;z++){
     let y=x^(1<<e);for(let a=0;a<bag.length;a++)if(z>>a&1)y^=1<<bag[a];
     if(cls[y]!==cls[x]){ok=false;if(bag.length===1&&!pairbad)pairbad={x,pair:[edges[e],edges[bag[0]]]};break;}
    }
    if(ok)rec(p+1,used|ms,[...bag,e]);
   }
  }
  rec(0,0,[]);hist[max]=(hist[max]??0)+1;
 }
 console.log(n,reps.length,hist,pairbad);
}
```

The [recent binary aggregate writhe bank](https://github.com/eliottcassidy2000/each-problem/commit/decfed8f58e340a9e6258a712e430c9c2bdfbea4) achieves logarithmic saving precisely because each read can summarize many physical arcs. Three archived lenses: [collision correction](https://github.com/eliottcassidy2000/math/commit/edc2bf3b89ea8217546158e7c4d7b1e57747f4e1), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [the joint bad-edge projection](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e). The new six-site obstruction says that even exact individual orbit preservation and disjoint physical edges do not ensure a simultaneous safe erasure. Next: characterize higher-dimensional isomorphic subcubes and their minimal mixed obstruction size. This does not prove Chan–Pak or a general complexity separation.
