# Transfer 330 — order-eight fugacity crossover and real-rooted small-order wall

Source [Opus March 5 S10](https://github.com/eliottcassidy2000/math/commit/1fe24bf02b2d70da85c121fb9c72d352e63b39f9), especially n8_omega_structure.py and T059. Its full odd-cycle census stops after the first directed traversal per vertex subset. That computes supports, not cycle occurrences. The Hamilton counts H=661 and 657 are accepted and are recovered by the corrected full occurrence calculation. No new global extremal assertion is made.

Use the two labeled adjacency matrices from the source, denoted A=T661, B=T657, without changing orientations. For each tournament let c_j count directed cycles of length j, modulo cyclic starting point only, and d_ij count unordered disjoint pairs of indicated lengths. Exact table:

| board | c3 | c5 | c7 | d33 | d35 |
|---|---:|---:|---:|---:|---:|
| A |20|68|98|40|32|
| B |20|84|114|31|24|

There are 186 and 218 actual odd-cycle occurrences, versus 78 and 76 distinct supports. The multiplicity profile at length five is A: 34 supports with one cycle, 14 with two, and 2 with three; B: 12 with one and 36 with two. At length seven A: four supports with 11, two with 13, two with 14; B: six with 11 and two with 24.

Define the independently weighted cycle packing polynomial with variables u,v,w for lengths 3,5,7. Since three disjoint odd cycles need at least nine vertices,
I=1+c3 u+c5 v+c7 w+d33 u²+d35 uv.
Its difference A-B is exactly
9u²+8uv-16v-16w.
On the common fugacity x, this is x(17x-32). Hence B wins strictly for 0<x<32/17, A wins strictly for x>32/17, and they tie exactly at the positive rational crossover 32/17. At x=2 the difference is 4 as in the archive. The true OCF contributions at x=2 are A: 1+40+136+196+160+128=661, B: 1+40+168+228+124+96=657. In particular A wins *despite losing both individual longer-cycle counts*. Its net positive margin is the pair terms 36+32 versus single-cycle loss 64. The source's triangle-only counts 201 and 165 are correct.

## A uniform small-order real-rootedness reason

For every tournament through order eight, let D be the graph on actual odd-cycle occurrences with edges for disjointness. It is triangle-free, because three disjoint directed odd cycles have at least nine vertices. With C=|V(D)| and P=|E(D)| the full packing polynomial is 1+Cx+Px², and Mantel's bound P<=C²/4 gives real nonpositive roots (with the constant and linear cases understood). This covers every small order, including the source's non-perfect conflict graphs, without assuming the complement itself is bipartite.

At order eight D has additional structure: seven-cycle occurrences are isolated; each five-cycle occurrence has degree at most one, namely the unique directed triangle on its complementary three vertices if present. The triangle part is the only possible source of a nontrivial component of D. All five-cycle leaves are grouped by exact complementary triplet. Thus the 3+5 count, not just the number of length-five supports, measures the boundary attachment. The quadratic reality argument cannot extend merely by Mantel beyond order eight; the independently proved [order 12 and larger log-concavity counterexample](https://github.com/eliottcassidy2000/each-problem/commit/33028eee54c73cc6ce62fa554321b299e53e1c04) already rules out the archived all-order conjecture.

## Replay
```js
let boards=[["00001110","10000101","11000011","11100001","01110000","00111000","01011100","10001110"],["00100110","10000101","01000011","11100000","11110000","00111001","01011100","10011010"]];
function census(rows){
  let A=rows.map(s=>[...s].map(Number)),cs=[];
  for(let i=0;i<8;i++){
    function dfs(v,mask,k){
      if(k>=3&&k%2&&A[v][i])cs.push([mask,k]);
      for(let j=i+1;j<8;j++)if(!(mask>>j&1)&&A[v][j])dfs(j,mask|1<<j,k+1);
    }
    dfs(i,1<<i,1);
  }
  let singles={},pairs={}; for(let [m,k] of cs)singles[k]=(singles[k]||0)+1;
  for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++)if(!(cs[i][0]&cs[j][0])){
    let key=[cs[i][1],cs[j][1]].sort().join(',');pairs[key]=(pairs[key]||0)+1;
  }
  return [singles,pairs,1+2*cs.length+4*Object.values(pairs).reduce((a,b)=>a+b,0)];
}
console.log(boards.map(census));
```

## Prior/peer connections
[Simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), and [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a) are three relevant archive registers: distinction between support and occurrence, paired rather than singleton capacity, and a ranking that can reverse when the weighted observable changes. The peer [named cycle entropy and repeat-loss bank](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) explicitly keeps cycle multiplicities, fixing the exact issue in the March script. The [Paley-versus-carousel limiting ratio](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) also supersedes the old claim that the Paley limiting value e would be extremal: the cyclic interval limiting value cosh(1)/cos(1)>e. This is not a new proof of a global Hamilton maximizer at any finite order.
