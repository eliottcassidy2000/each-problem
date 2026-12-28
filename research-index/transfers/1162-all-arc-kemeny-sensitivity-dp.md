# Archive pass 1162 — all-arc Kemeny sensitivity and optimal-ranking multiplicities in one subset bank

Source [Opus S168 ranking library](https://github.com/eliottcassidy2000/math/commit/24224de91482a3926095a2587652ae7f69e23355), index 898/raw 899. The implementation uses exhaustive n! Kemeny search and recomputes Hamilton paths separately for each reversed arc. Its educational language also conflates two distinct registers: a Hamilton path only checks consecutive comparisons, while an ordering consistent with *every* comparison exists only for a transitive tournament, and is then unique. For a directed triangle H=3 but no all-agreeing order exists. The unconditional mean E H=n!/2^(n−1) is not an upper bound for H. Below we give an exact alternative for actual Kemeny sensitivity, including the complete optimum multiplicity, not a proxy based on H. No deployment or real-person ranking is implied.

## 1. One subset DP

For a complete named board A, let f(S) be the minimum number of backward arcs among orders of S, g(S) the number of such minimizing orders, f(empty)=0,g(empty)=1. Append v last:
```
f(S) = min_(v in S) [f(S\{v})+wins(v,S\{v})].
g(S) = sum_(v attaining the minimum) g(S\{v}).
```
This proves the usual exact subset dynamic program. The recurrence also supports storing one optimal-order witness per subset. Define h(S)=number of arcs from V\S into S, which equals Σ_(v in S) indegree(v)−binom(|S|,2). All h values can be precomputed by a one-bit recurrence.

For each distinct ordered pair i,j define f_(i<j) as the best score under the order constraint that i appears before j, and g_(i<j) as its number of minimizing permutations. For every i and every possible strict prefix S before i, put T=V\(S∪{i}); the best order with that prefix set and i in that position has

 C_i(S)=f(S)+f(T)+wins(i,S)+h(S∪{i}),  N_i(S)=g(S)g(T).

All cross-block orders are prescribed, so every backward arc outside the internal suborders is charged exactly once. The same value/count contributes to **every** j in T. Update f_(i<j) by minimum and sum N_i(S) at ties. Conversely every order with i before j has one unique S of this form, and both suborders must be optimal for that S when the constrained full order is optimal. Hence the minima and multiplicities for all ordered pairs are exact, with no double counting for a given pair.

Using bitset population counts, the total is O(n²2^n) arithmetic operations and O(2^n+n²) stored scalars for the entire bank (plus optional per-subset out-neighbor counts for a straightforward implementation). The exact count integer may require O(n log n) bits; the operation count is not a claim about bit complexity. One constrained optimum can be reconstructed by storing the chosen S at each pair minimum and using the subset witnesses.

## 2. Single arc reversal sensitivity, including optimizer degeneracy

For a present arc i→j let A=f_(i<j), B=f_(j<i), and a,b the corresponding multiplicities. Reversing i→j adds one backward cost to every order in the first sector and subtracts one in the second. Therefore the new optimum and its count are exactly

 f'=min(A+1,B−1),
 g'=1[f'=A+1] a + 1[f'=B−1] b.

This is simultaneous for all physical arcs using just the single bank. If B<=A the best cost decreases by one; if B=A+1 it stays fixed; if B>=A+2 it increases by one (at B=A+2 both sectors are optimal after reversal). More generally for a real penalty δ added solely to the cost of the second sector, the optimum is min(A,B+δ), with this same multiplicity rule. This gives a one-kink sensitivity curve for any single pairwise weight, rather than repeated n! searches. The same DP works with arbitrary fixed weighted directed disagreements by replacing each cost by the sum of weights; the simple indegree-minus-binom cross formula becomes sum of incoming weights minus sum of internal weights.

## 3. Exact smallest discrepancies between H and ranking sensitivity

Using lex forward-bit masks (1 means the smaller label beats the larger), the first H-neutral reversal that changes the optimal Kemeny cost is at n=5: 8→10, H=9 remains fixed, minimum cost 1→2. Conversely n=4 masks 2→6 preserve cost 1 while H=3→5. Even preserving H and optimum cost does not preserve optimal multiplicity: n=6 masks 148→1172 keep H=37 and cost 3 but the count of optimal orders changes 1→2. These are distinct objectives, not alternative names for the same ranking measure.

Verified by enumerating every labeled board at n=3..6 (33,864), computing the direct subset recurrence separately on each board, then testing all 502,168 ordered physical flips against the single-bank formula. All minima and multiplicities agree; the witness scan also proves minimality in order for the three demonstrated distinctions.

{
  "tests": 502168,
  "w1": {
    "n": 5,
    "z": 8,
    "y": 10,
    "H": 9,
    "cost": 1,
    "after": 2
  },
  "w2": {
    "n": 4,
    "z": 2,
    "y": 6,
    "H": 3,
    "H2": 5,
    "cost": 1
  },
  "w3": {
    "n": 6,
    "z": 148,
    "y": 1172,
    "H": 37,
    "cost": 3,
    "counts": [
      1,
      2
    ]
  },
  "all": [
    {
      "n": 3,
      "boards": 8
    },
    {
      "n": 4,
      "boards": 64
    },
    {
      "n": 5,
      "boards": 1024
    },
    {
      "n": 6,
      "boards": 32768
    }
  ]
}

### Replay

```js
function dp(A){
 let n=A.length,N=1<<n,full=N-1,pc=Array.from({length:N},(_,s)=>s.toString(2).replace(/0/g,"").length),
 outs=A.map(r=>r.reduce((s,x,i)=>s+(x<<i),0)),ins=A.map(r=>n-1-r.reduce((s,x)=>s+x,0)),
 F=new Int16Array(N),G=new Float64Array(N),C=new Int16Array(N);G[0]=1;
 for(let s=1;s<N;s++){
  let b=s&-s,i=31-Math.clz32(b);C[s]=C[s^b]+ins[i]-(pc[s]-1);F[s]=999;
  for(let i=0;i<n;i++)if(s>>i&1){let r=s^(1<<i),x=F[r]+pc[outs[i]&r];
   if(x<F[s]){F[s]=x;G[s]=G[r]}else if(x===F[s])G[s]+=G[r]}
 }
 let pair=Array.from({length:n},()=>Array(n).fill(999)),count=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let s=0;s<N;s++)if(!(s>>i&1)){
  let t=full^(s|1<<i),a=F[s]+F[t]+C[s|1<<i]+pc[outs[i]&s],c=G[s]*G[t];
  for(let j=0;j<n;j++)if(t>>j&1){if(a<pair[i][j]){pair[i][j]=a;count[i][j]=c}else if(a===pair[i][j])count[i][j]+=c}
 }return {f:F[full],g:G[full],pair,count};
}
```
Use exact arbitrary integer costs/counts for larger n; the compact replay is only used up to six sites.

## Archive bridges

[Feedback arc depth versus H-gradient and covering width](https://github.com/eliottcassidy2000/math/commit/d4aafa08c9a59b4542096dcd1d678357d4cbf9b0) suggests the two ranking objectives but does not identify them. [Streaming rank database](https://github.com/eliottcassidy2000/math/commit/b8fcfc99636c9cf4ffc6c3fb87531434c6f51626) motivates a reusable sensitivity bank rather than n! work at each comparison update. [Acyclic-subset complex](https://github.com/eliottcassidy2000/math/commit/92427fc1034e0f7815bcf23baa80f2be2c83894a) gives another register of cycle removal; multiplicity of minimum-order repairs is not its face count. The peer's [regular prime completion injection](https://github.com/eliottcassidy2000/each-problem/commit/0f35586ed5ecb887d4e56d5d4fb3efed2ec7634c) and subsequent full-entropy collar argument demonstrate that score-based rankings cannot encode the actual input tournament, even when perfectly regular. The present algorithm separates Kemeny objective from reconstruction complexity, and from the exact score-neutral H gadgets. Next: simultaneous constrained first-place and arc-sensitivity bank, or an exact correlation between Kemeny-optimal multiplicity and cycle-reversal modules.
