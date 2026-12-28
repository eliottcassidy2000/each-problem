# Strong spectral Hamilton relative-error obstruction with two-vertex wrapper

This extends the peer ordered-join obstruction https://github.com/eliottcassidy2000/each-problem/commit/d2be87bb9b8deba75a6798ad8afdf64555f4a10f to STRONG tournaments, using the same cospectral regular founder pair https://github.com/eliottcassidy2000/each-problem/commit/dcf10ca429ad2c5d91c7a1d9c0f4f3d25057e46b.

Given a tournament A, attach two vertices x,y with A→x→y→A. This is strong for any nonempty A. Write H(A) for Hamilton paths, P(A)=sum_{U⊆V(A)} H(A[U])H(A[V\U]), with H(empty)=1 (two ordered paths, empty allowed). Any Hamilton path in the wrapper either traverses consecutive x,y, or has y first and x last (the only outgoing edge of x is to y, and the only incoming edge of y is from x). In the first case an ordered pair of disjoint, possibly empty A paths surrounds x,y, giving P(A) choices; in the latter case H(A). Thus H(wrapper)=P(A)+H(A).

For an ordered join of blocks A_i, each path must visit blocks in increasing order. Its restriction to each block is a path, possibly empty. Conversely every choice of two ordered disjoint path pieces partitioning each block concatenates uniquely to two ordered paths. Consequently P and H are BOTH multiplicative on ordered joins (P is the inclusive count; the nonempty-pair count is not). For t repeated founder blocks T, H(wrapper)=P(T)^t+H(T)^t.

Use named regular 11-site founders U,V, masks:
U=[1588,333,968,1441,1166,1558,185,803,625,1114,454]
V=[1588,301,968,1441,1166,1620,155,803,625,1114,454].
The source proves equal characteristic polynomials, regular scores and pair triangle incidence histogram (1,12,29,12,1) at 1,...,5. Independent exact subset DP gives:
H(U)=92809, H(V)=92691, P(U)=1759712, P(V)=1758732 (nonempty ordered pair counts 1574094,1573350).
On all 11t+2 vertices the two strong wrappers have identical named scores, entire adjacency spectrum, vertex triangle incidence and unordered pair triangle histogram. Proof of spectrum: each regular founder block's zero-sum subspace is invariant under the whole adjacency because external arcs are entire block-to-block contacts and founders regular; restriction is the founder adjacency on its zero-sum subspace. Its characteristic polynomial is the full founder polynomial divided by (z-5). The quotient on block-constant space is identical for both wrappers. All row scores are named and identical by block positions. Cyclic triangles are precisely internal founder triangles and {a,x,y} for any a∈A. Therefore incidence on a founder vertex is its regular triangle count plus one; x,y have |A|. For pairs, inside a founder retain its histogram, cross-founder pairs have zero, (a,x),(a,y) each have one, (x,y) has |A|. Thus histogram and all other claimed registers are identical. No assertion of equality of the full named pair-incidence matrix.

Yet the Hamilton count ratio is (1759712^t+92809^t)/(1758732^t+92691^t) ~ (1759712/1758732)^t, exponentially divergent. For any common positive prediction based ONLY on these registers, at least one of the two multiplicative errors (max(prediction/H,H/prediction)) is at least square root of this ratio. Hence no uniform fixed multiplicative approximation from those registers, even on strong boards. This is not an algorithmic lower bound against reading actual adjacency, nor Chan-Pak existence.

Exact founder replay:
```js
for(let masks of [[1588,333,968,1441,1166,1558,185,803,625,1114,454],[1588,301,968,1441,1166,1620,155,803,625,1114,454]]){
 let n=masks.length,L=1<<n,dp=Array.from({length:L},()=>Array(n).fill(0)),H=Array(L).fill(0);
 H[0]=1;for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let s=1;s<L;s++)for(let i=0;i<n;i++)if(dp[s][i]){
  let v=dp[s][i];H[s]+=v;
  for(let j=0;j<n;j++)if((masks[i]>>j&1)&&!(s>>j&1))dp[s|1<<j][j]+=v;
 }
 let P=H.reduce((z,h,s)=>z+h*H[L-1-s],0);
 console.log(H[L-1],P);
}
```
All numbers exact safe integers at founder order. Archive lenses: https://github.com/eliottcassidy2000/math/commit/6fe3cc730ce8e331ed3212c5ea83d12aee66880b (ordered path/SC support); https://github.com/eliottcassidy2000/math/commit/fc26a1788392aaa9aba97266186cd457b1794d6d (same local data different magnitude); https://github.com/eliottcassidy2000/math/commit/29a8874cd2af256d44bcaad014f6e5ac50af1cb0 (scoped exact bound).
