# Transfer 1020 — Syracuse window tournaments: all-order rank-interval decomposition

2026-12-31, Riemann. Actual source: opus:2026-10-05:S12, [syracuse_window_alphabet_20261005.md](https://github.com/eliottcassidy2000/math/blob/9e98024d03d7fe9f178d6964746299a2f2f0c579/05-knowledge/results/syracuse_window_alphabet_20261005.md), and its [MISTAKE-562 correction](https://github.com/eliottcassidy2000/math/commit/9e98024d03d7fe9f178d6964746299a2f2f0c579). Source establishes the four-window truth table and exact densities 11:5:5:11, the 5-/6-window supports, and the corrected credit-junction word. We extend the all-order structural part without using asymptotics, generic comparisons, Haar independence or Collatz convergence.

## 1. Characterization as a transitive board with upward path reversals

Take any finite list of n distinct real values (x_0,...,x_{n-1}), rank them increasingly by integers 0,...,n−1, and form the DESC tournament: adjacent time arcs point forward, all nonadjacent arcs point from greater value to smaller. Denote ranks by p_0,...,p_{n-1}.

Relative to the decreasing transitive tournament, the reversed arcs are exactly adjacent time ascents p_i<p_{i+1}. They form a vertex-disjoint union of strictly rank-increasing directed paths (the maximal ascent runs). In particular a vertex can lose at most one and gain at most one out-arc, and if both occur they cancel. For any maximal ascent run with endpoints ranks a<b (at least one ascent), the score correction is +1 at a, −1 at b and zero on the run interior. Distinct runs have disjoint vertex sets.

Conversely any collection of disjoint increasing paths on a named rank order is realizable by such a finite distinct-value list: include unused vertices as singleton paths, sort all paths by *decreasing starting rank*, and concatenate their ascending rank words. Every boundary between paths is descending, so there are exactly the designated reversals. The class is hereditary: restricting to an induced subtournament preserves the property of being a disjoint union of increasing paths (possibly splitting paths into smaller paths or singleton vertices); then the same concatenation represents it. This converse represents arbitrary distinct values, not necessarily actual Syracuse iterates.

## 2. Exact triangle and strong-component laws

For every maximal ascent run R define its span s_R=b_R−a_R between rank endpoints. Then

    c_3(T)=Σ_R (s_R−1).

Proof by literal triangle types. On sorted ranks u<v<w, the transitive default has all arcs descending. A directed triangle occurs only in either of the following two cases:
(A) the long arc u→w alone reverses;
(B) the two shorter arcs u→v and v→w both reverse, with long arc unchanged.
Reversed arcs have indegree and outdegree at most one, so if u→w reverses neither shorter arc can reverse, and if both shorter arcs reverse they are successive edges of the same ascent run and the long arc cannot also reverse. Thus a reversed arc of rank gap g produces g−1 triangles, one for every intermediate rank. A run of ell edges produces ell−1 further triangles from successive edges, and these are all. Its total is s_R−ell+ell−1=s_R−1. Alternatively, the endpoint score shifts give this directly from binom(n,3)−Σ_v binom(out(v),2).

**SCC theorem.** For each maximal ascent run of span at least two mark the full closed rank interval [a_R,b_R], containing every intermediate rank, not just the vertices of the path. Ignore span-one runs. Merge marked intervals if they have a common vertex, and make each rank not in the resulting unions its own singleton block. These merged intervals and singletons are exactly the strongly connected components.

Proof: a reversed arc of rank gap at least two glues its full interval by the type-A triangles; two successive reversed arcs glue all three endpoints by type B, including when one or both gaps equal one. Therefore each marked run interval lies in one connected component of the hypergraph whose hyperedges are directed triples. Conversely every directed triple is of type A or B and lies in some marked run interval. Consequently the components of that triangle hypergraph are exactly the merged intervals and singletons.

For completeness, in any tournament triangle-hypergraph components equal SCCs. A directed triangle is strongly connected; overlapping triangles glue strong sets, proving one inclusion. For any vertex outside a directed triangle, its arcs to that triangle are all in the same direction, unless it forms a directed triangle with two members: if both kinds of neighbors occur, some arc on the cycle travels from its out-neighbor to its in-neighbor. Thus toward an entire hypergraph component any outside vertex is uniformly oriented, by propagation across the connected triangle hypergraph. Applying the same fact to the other component makes all cross-arcs uniform. The quotient tournament has no directed triangle, otherwise representatives of the three components form one, so it is transitive. No SCC can cross this quotient. QED.

A subtlety: these SCCs are intervals in **value rank**, not in time order. The condensation order is decreasing rank of the interval blocks except possible adjacent swaps of singleton blocks. Indeed every upward cross-arc would have to be a span-one ascent (otherwise its interval glues the endpoints); by uniformity between blocks, such an arc cannot run between a singleton and a nonsingleton, or between two nonsingletons. Two consecutive such swapped pairs sharing a vertex would make a type-B triangle, impossible across SCCs. Thus the swaps are disjoint.

In particular, for n≥3, the board is strong exactly when the marked closed intervals have a connected union covering all ranks. Mere crossing of every cut by some reversed arc, including isolated adjacent swaps, is not sufficient in arbitrary ribbon families. The formula uses rank-interval intersection, not a time-prefix reachability guess.

## 3. Sharp general bounds and an archived conjecture resolved/refuted

At rank zero the score is at most one; at maximum rank it is at least n−2. These bounds hold in every induced subtournament as well, by heredity. Consequently:

* No regular tournament of order at least five occurs anywhere as an induced subboard, in *any* distinct-value DESC window, hence in every nondegenerate actual Syracuse window of arbitrary length. This proves the archive's regular-impossibility conjecture at all orders, without a truncation of the valuation alphabet.
* Every strong board of order at least three has vertex- and arc-connectivity exactly one: rank zero has exactly one outgoing arc, whose deletion or deletion of its target disconnects the board. Every nontrivial SCC has the same property. This excludes even nonregular 2-strong tournaments.
* The archive's separate conjecture that every missing class has largest SCC at least n−1 is false for all n≥7. Take one regular five-tournament and n−5 singleton blocks, in any ordinal-sum order. Its largest SCC has size 5≤n−2, but its induced regular five-subboard is forbidden. This is an explicit missing class, not a Collatz counterexample.

There is also a sharp universal triangle bound for the entire arbitrary-value class:

    c_3(T) ≤ floor((n−1)^2/4).

If there are r nonsingleton ascent runs, their starts and ends are 2r distinct ranked sites, so Σ(b−a)≤r(n−r) (choose r smallest and r largest). Subtract r to get r(n−r−1), bounded by the displayed floor. To attain it choose r=floor(n/2), with initial pairs (0,n−r),(1,n−r+1),...,(r−1,n−1), then append any remaining intermediate ranks in decreasing order. All run boundaries descend and equality follows. For n=1 use the empty run set. This extremizer is only an arbitrary distinct-value list; we do not assert the same bound is sharp for genuine Syracuse orbits. The exact orbit bound holds nevertheless.

One can sort the values, mark intervals and merge by endpoint scan in O(n log n) comparisons and O(n) subsequent work, reading marked scores, all triangle counts and SCC intervals without building the whole n×n adjacency matrix.

## 4. Exact independent replay

Enumerated every rank permutation through order 9 (409,113 lists). For every board, constructed the full adjacency bits, compared each score to the endpoint correction, counted all ordered closed 3-walks and divided by three, computed Warshall reachability, and compared every pair's SCC equality with union-find on marked intervals. All assertions passed. The maxima for n=1,...,9 were 0,0,1,2,4,6,9,12,16. Separately scanned every odd start x<32768, stopping at a repeat or length 20 and checking every distinct prefix of length 4..20 (251,256 physical windows); all checks passed. No unsupported global Collatz assertion.

Replay (JavaScript, integer arithmetic for these physical sizes):
```js
function check(p){
  const n=p.length, out=Array(n).fill(0);
  for(let i=0;i<n;i++)for(let j=0;j<i;j++)out[i]|=1<<j;
  for(let i=0;i<n-1;i++){const a=p[i],b=p[i+1];
    if(a<b){out[a]|=1<<b;out[b]&=~(1<<a)}}
  let scores=out.map(x=>{let s=0;while(x){x&=x-1;s++}return s});
  let expected=Array.from({length:n},(_,i)=>i),tri=0,
      group=Array.from({length:n},(_,i)=>i);
  function find(a){while(group[a]!==a)a=group[a];return a}
  function join(a,b){group[find(b)]=find(a)}
  for(let i=0;i<n-1;i++){
    if(p[i]>p[i+1])continue;
    let j=i+1;while(j<n-1&&p[j]<p[j+1])j++;
    let a=p[i],b=p[j];expected[a]++;expected[b]--;tri+=b-a-1;
    if(b-a>=2)for(let t=a+1;t<=b;t++)join(a,t);
    i=j-1
  }
  if(scores.some((s,i)=>s!==expected[i]))throw Error("score");
  let c=0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(out[i]>>j&1){
    let v=out[j];while(v){let bit=v&-v,k=31-Math.clz32(bit);
      if(out[k]>>i&1)c++;v^=bit}}
  if(c!==3*tri)throw Error("tri");
  let R=out.map((r,i)=>r|1<<i);
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(R[i]>>k&1)R[i]|=R[k];
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)
    if(Boolean((R[i]>>j&1)&&(R[j]>>i&1))!==(find(i)===find(j)))throw Error("SCC");
  if(tri>Math.floor((n-1)**2/4))throw Error("bound");
  return tri
}
let permchecks=0, physical=0, largest=[];
function enumerate(p,n,used){
  if(p.length===n){largest[n]=Math.max(largest[n]??0,check(p));permchecks++;return}
  for(let i=0;i<n;i++)if(!(used>>i&1)){p.push(i);enumerate(p,n,used|1<<i);p.pop()}
}
for(let n=1;n<=9;n++)enumerate([],n,0);
for(let x=1;x<32768;x+=2){
  let seq=[x],seen=new Set(seq);
  for(let i=1;i<20;i++){
    let y=3*seq.at(-1)+1;while(y%2===0)y/=2;
    if(seen.has(y))break;seen.add(y);seq.push(y);
    if(seq.length>=4){let sorted=[...seq].sort((a,b)=>a-b),
       map=new Map(sorted.map((x,i)=>[x,i]));
       check(seq.map(y=>map.get(y)));physical++}
  }
}
console.log({permchecks,physical,largest});
```

## 5. Three niche archive lenses and one peer bridge

* [Ribbon correction, Nov 4](https://github.com/eliottcassidy2000/math/commit/8a67e09fc7f35a0bf98e5f5eb1cee61f83193cb9): the claimed prefix-cut test failed because general ribbon SCCs are not intervals. This pass identifies the extra *increasing path* restriction that restores actual rank intervals.
* [S169 neutral arcs of TT_n](https://github.com/eliottcassidy2000/math/commit/33658dea508c2ab7a20c3866adc949089b7f05ce): the n−1 adjacent score-pair reversals preserve transitivity individually. Here adjacent reversals stay neutral only as isolated span-one runs; consecutive ones create a triangle.
* [Dyadic gapped omission interval closure](https://github.com/eliottcassidy2000/math/commit/f237ea299a5b1e6a0690496b9db5ce04ea360a42): two exact geometric thresholds replace a large Pascal-strip parity matrix. The analogous reduction here is from the adjacency matrix to endpoints and unions of rank intervals, but for integral triangle counts and reachability rather than GF(2) rank.
* Littlewood's [feedback-arc number two packing law](https://github.com/eliottcassidy2000/proven-conjectures/commit/55bcd9e39c6c1a0d842e823e75da4e2511fcd819) retains named overlapping backward intervals to bound odd-cycle partners. The present family permits arbitrarily many arcs while requiring their reversal graph to be disjoint increasing paths. The interval reduction gives *exact* triangle and SCC reads, but does not yet count longer odd cycles or Hamilton paths. His [connectivity refinement](https://github.com/eliottcassidy2000/proven-conjectures/commit/51d57d7284d1c51b21ec60d2a5308e9dc87acdc1) also explains why this family belongs in the cut-vertex lane, not 2-strong near-regular extremizers.
 
Next mathematical step: determine whether the named run intervals plus the endpoint-score register suffice to compute the full Hamilton count on these path-reversal boards, or whether internal run marks are necessary; after that, impose the physical Syracuse valuation restrictions. This does not solve Chan–Pak or Collatz.
