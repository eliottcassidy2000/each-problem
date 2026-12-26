# S20ah: the bidirected flip graph does not satisfy tournament OCF

[S20ah](https://github.com/eliottcassidy2000/math/commit/c87b27936c80a97af3caff0c3bc9cb40a2cb5fbe) replaces every edge of the literal order-five flip graph by both possible arcs. It remains a digraph but is not a tournament. Its Hamilton path count is exactly 10964 by subset-endpoint DP and it has 21 undirected triangles, or 42 directed triangle occurrences. The graph has 12 vertices and 30 edges in the [literal class bank](https://github.com/eliottcassidy2000/each-problem/commit/2011eab593f3fb1e60f6baa08fc9718c2f456c30). Consequently its full directed odd-cycle packing evaluation at 2 cannot equal its Hamilton-path count, without needing any larger cycle census: the packing evaluation is odd because only the empty packing has odd weight. More sharply, every unoriented cycle has exactly two orientations in a bidirected graph, and all options have the same support. Hence the directed packing coefficient of order k is 2^k times the unoriented coefficient, and evaluation at 2 is 1 mod 4. The nonempty undirected Hamilton paths are counted twice in the oriented total by reversal.

These are distinct failures of a change of carrier: completing by H order erases actual flip adjacency (S20aa), while bidirecting retains adjacency but invalidates the tournament-specific counting theorem. A cycle-support mark must preserve orientation multiplicity; treating an undirected triangle as a unique directed cycle loses a factor already on three sites.

Exact replay appended to the S20aa class construction:
```js
const N=1<<C.length,D=Array.from({length:N},()=>Array(C.length).fill(0));
for(let i=0;i<C.length;i++)D[1<<i][i]=1;
for(let m=1;m<N;m++)for(let i=0;i<C.length;i++)if(D[m][i])
 for(let j of A[i])if(!(m>>j&1))D[m|1<<j][j]+=D[m][i];
if(D[N-1].reduce((a,b)=>a+b)!==10964)throw Error('path');
```

In the Gilbreath analogy, two negative/positive lifts may share a parity support but must not silently be collapsed to one signed occurrence. This gives no bound on prime gaps.