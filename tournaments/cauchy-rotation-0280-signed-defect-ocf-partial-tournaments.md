# Rotation 280 — S20: exact signed-defect OCF for arbitrary partial tournaments

Pinned [S20](https://github.com/eliottcassidy2000/math/commit/b45f00702e205bb52917bd03b0adc6b41169e184), T131/INV-051, correctly refutes the naive odd-cycle packing formula after arc deletion. We repair it completely for every partial tournament (simple oriented graph). This is an explicit missing-pair correction, not ordinary OCF on the incomplete board. Source context: [Mitrović's noncommuting Rédei–Berge deletion–contraction](https://arxiv.org/abs/2504.20968) and the earlier archive's Irving–Omar determinant/permanent formula.

## The signed defect rule

Let D have n vertices, no loops or antiparallel arcs, missing unordered pairs M. Let D⁺ fill both directed arcs on each missing pair. Consider literal vertex-disjoint directed cycles of length at least two in D⁺. Give each ordinary cycle using no missing-pair arc weight 2 if odd and 0 if even. Give each defect cycle using at least one missing-pair arc weight (−1)^(length−1). Uncovered sites have weight 1. Then

  H(D)=Σ_(packings P) ∏_(C in P) weight(C).

In particular a missing pair contributes a **negative two-cycle** even though the original board has no two-cycle. All marked longer cycles are allowed, not only odd ones. Multiple missing pairs can appear on the same defect cycle, whose sign still depends only on length, not the number of holes.

## Proof, including determinant/permanent identity

For any loopless adjacency A (no tournament assumption), let J be all ones. Then H(A)=Σ_{S⊆V} det((J−A)[S]) per(A[V−S]), with empty determinant and permanent 1. Here H for weighted A counts products along actual Hamilton paths.

To derive it directly, multilinearly expand each determinant by rows of J or −A. Two or more J rows make the determinant zero. With no J row, partition any full permutation into cycles and assign each to determinant or permanent. Each determinant-side cycle, regardless of length, has coefficient −1 (negative row factors combine with permutation sign), while permanent coefficient +1. So these contributions cancel. With exactly one J row i, the cycle containing i has one removed outgoing arc, and its remaining entries give a path through the cycle ending at i with coefficient +1. All other cycles independently cancel as before. What survives is precisely full Hamilton paths, each ending at its unique i. The identity also covers n=1.

For an oriented graph D, (J−A)ᵀ is the identity plus the adjacency of D⁺ (off-diagonal). Determinant cycles can be reversed, without changing their signs, hence compared directly with permanent-side cycles in D. Every ordinary directed cycle can be assigned to either side, producing 1+(−1)^(length−1). Every defect cycle can belong only to the determinant side, producing the signed weight. Uncovered sites are determinant loops of weight 1. Disjointness allows independent assignments of cycles. This proves the rule.

## Exact single-hole correction

For a tournament T and e={u,v}, delete its arc to form D. Let P_D=I(Omega_odd(D),2), and let T₊,T₋ be the two directed completions on e. Then

  H(D)−P_D = −H(T−{u,v})
      + Σ_{C directed simple, length≥3, using e in T₊ or T₋}
          (−1)^(length−1) H(T−V(C)).

No two defect cycles can coexist because both contain u,v, so after choosing one the complementary board is an actual tournament. This is the exact numerical test for when the naive incomplete-board OCF happens to agree. It gives a well-defined boundary register for an arc-deletion compiler: retain signed physical cycles through the pair and the hole two-cycle. It avoids pretending that ordinary contraction by union of neighbors preserves the directed entry/exit ports.

For many missing pairs, signed cycles on D⁺ and weighted packing convolution give a universal repaired induction; for example the all-empty board on n>1 has H=0 by cancellations, whereas naive odd-cycle packing would assign 1. No claim about positivity, root location or Chan–Pak interval coverage.

## Verification and historical crosswalk

Enumerate every partial tournament on orders1..5 (1+3+27+729+59049=59,809 boards), each pair absent or directed in either direction. Literal Hamilton path DP equals signed-cycle packing DP in every case, including 5120 order-five one-hole boards and arbitrary multiple holes. The cycle compiler explicitly retains both orientations of missing pairs and counts each directed cycle by least vertex, never as a bare vertex set.

Roots: T131's failed deletion-contraction, T121's noncommuting function, the archive's signed determinant/permanent split (T117/T118), and rotation279's actual pair-register cancellation. Peer transfer's two oriented endpoint vectors are exactly what naive contraction loses; defect cycles are an alternative exact boundary representation. This completes the missing-pair formula while leaving global extremal conjectures open.

## Replay
```js
function signedPacking(A){let n=A.length,F=(1<<n)-1,cyc=new Int32Array(1<<n);for(let i=0;i<n;i++){function dfs(v,S,k,marked){if(k>=2&&(A[v][i]||!A[i][v])){let mark=marked||!A[v][i];if(mark)cyc[S]+=k%2?1:-1;else if(k%2)cyc[S]+=2}for(let j=i+1;j<n;j++)if(!(S>>j&1)&&(A[v][j]||!A[j][v]))dfs(j,S|1<<j,k+1,marked||!A[v][j])}dfs(i,1<<i,1,false)}let f=Array(1<<n).fill(0);f[0]=1;for(let S=1;S<=F;S++){let v=S&-S;f[S]=f[S^v];for(let B=S;B;B=(B-1)&S)if((B&v)&&cyc[B])f[S]+=cyc[B]*f[S^B]}return f[F]}function H(A){let n=A.length,F=(1<<n)-1,dp=new Int32Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<=F;S++)for(let i=0;i<n;i++){let v=dp[S*n+i];if(v)for(let j=0;j<n;j++)if(!(S>>j&1)&&A[i][j])dp[(S|1<<j)*n+j]+=v}return dp.slice(F*n).reduce((a,b)=>a+b,0)}function verify(n){let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);let fail=0,total=3**e.length,byMissing={};for(let k=0;k<total;k++){let A=Array.from({length:n},()=>Array(n).fill(0)),z=k,missing=0;for(let [i,j] of e){let v=z%3;z=(z-v)/3;if(v===0)missing++;else if(v===1)A[i][j]=1;else A[j][i]=1}let x=H(A),y=signedPacking(A);if(x!==y)fail++;byMissing[missing]=(byMissing[missing]??0)+1}return {n,total,fail,byMissing}}
for(let n=1;n<=5;n++)console.log(verify(n));
```
