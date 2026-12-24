# Rotation 279 — S19: all-tournament five-cycle cancellation via the two-step score register

Historical [web lead S19](https://github.com/eliottcassidy2000/math/commit/8a360020a27c087359965d54e681906d962ec6d9), INV-053/054, lists Savchenko's regular-cycle formulas and Komarov–Mackey's edge-score five-cycle identity. Primary-source context: [Komarov–Mackey](https://arxiv.org/abs/1410.6828), [Savchenko](https://www.sciencedirect.com/science/article/pii/S0012365X16302102), and the third archived path, [Mitrović noncommuting Rédei–Berge deletion/contraction](https://arxiv.org/abs/2504.20968). We extend rotation278's exact cancellation away from regularity. The new point is elimination of the full edge-score register from the weighted combination, not a claim to new standalone five-cycle enumeration.

## Theorem

For EVERY tournament on n vertices, let S=A−Aᵀ, s=S1, t=Ss, u=||s||², w=||t||²; b=# directed triangles and r_i=# incident triangles at vertex i. Let C5 count directed five-cycles and D count disjoint triangle pairs. Then

  C5+2D = (n⁵+10n³−11n)/160 + [w−(n²+6)u]/32 + b(b−1)−Σ_i r_i²,

where b=[n(n²−1)−3u]/24 and r_i=(n²−1−s_i²+2t_i)/8. Thus only two signed score vectors and n are needed to compute this mass, O(n²) operations from the literal board; full pair-incidence and fourth spectral moment cancel. For regular boards s=t=0 it recovers the previous all-order constant. This is also a local topological compression: C5 and D are different supports (5 vs 6 sites), but their OCF weighting reads a common lower-order register. It does not reconstruct the entire cycle polynomial.

## Proof

Write J=11ᵀ, B=S−I, so 2A=B+J. Put β_j=1ᵀB^j1, β1=−n, β2=n−u, β3=−n+3u, β4=n−6u+w. By tr cyclicity the five-word expansion gives

  32 tr A⁵ = tr B⁵ +5β4 +5(nβ3+β1β2)+5(n²β2+nβ1²)+5n³β1+n⁵.

The two- and three-J terms have just two cyclic word types each, the adjacent and separated patterns. tr B⁵=−n+10n(n−1)−5tr S⁴. Every closed directed walk of length five is simple. Simplifying yields

  C5 = (n⁵−5n⁴+10n³−6n)/160 −tr S⁴/32 + [w−(n²−4n+6)u]/32.

For a directed arc i→j let λ_ij count the cyclic triangles using it. With G=SSᵀ, the common out and in counts equal d_j−λ and n−1−d_i−λ, respectively. Thus over unordered pairs

  4λ_ij = n−G_ij+h_ij, h_ij=S_ij(s_j−s_i).

This orientation-independent formula retains exact edge scores. Now Σ_e h_e=−u, Σ_e h_e²=nu, Σ_e G_e=(u−n(n−1))/2, Σ_e G_e²=(tr S⁴−n(n−1)²)/2. Crucially Σ_e G_e h_e=0: GS=−S³ is skew, hence its diagonal vanishes, and this diagonal is the signed row contraction appearing in the sum. Expanding gives

  Σ_e λ_e² = (n⁴−n)/32 + tr S⁴/32 − nu/8,

using the fixed diagonal of G. From disjointness inclusion-exclusion, D=binom(b,2)−Σ_i binom(r_i,2)+Σ_e binom(λ_e,2), and Σ_i r_i=Σ_e λ_e=3b. Hence 2D=b(b−1)−Σ_i r_i²+Σ_e λ_e². Adding C5 cancels the fourth moment and gives the displayed identity.

Finally r_i=Σ_{j:i→j}d_j−binom(d_i,2). Writing d_i=(n−1+s_i)/2 and A s=(t−s)/2 (Σ s=0) gives the stated r_i formula. Summing r_i and using Σ t=−u gives b. No regularity, converse, cyclic symmetry, or random assumption is required.

## Verification and crosswalk

Literal enumeration of 33,864 tournaments on n=3..6 checks C5 (DFS rooted at least vertex), pair-packings D and individual r_i simultaneously; no failures. This is an exact combinatorial/numerical certificate complementary to the algebraic proof.

The archived primary results concern counting C5 from edge scores and optimizing regular cycles; the new identity uses the cancellation with D, allowing two-step signed grade t instead. Three archive roots: INV-054 edge score, INV-053 spectral cycle formulas, T121 named deletion-contraction. Peer ordered-join rank-one endpoint vectors motivate retaining s,t as oriented vectors: the scalar score multiset alone does not specify t, much as the two seams cannot be inferred from just the block Hamilton counts. This is a useful next compression for Chan–Pak but not an interval theorem.

## Replay
```js
function test(n){let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);let hist={},fail=0;for(let mask=0;mask<2**e.length;mask++){let A=Array.from({length:n},()=>Array(n).fill(0)),S=A.map(row=>row.slice());e.forEach(([i,j],k)=>{let x=mask>>k&1;A[i][j]=x;A[j][i]=1-x;S[i][j]=2*x-1;S[j][i]=1-2*x});let s=S.map(row=>row.reduce((a,b)=>a+b,0)),t=S.map(row=>row.reduce((a,b,j)=>a+b*s[j],0)),u=s.reduce((a,b)=>a+b*b,0),w=t.reduce((a,b)=>a+b*b,0),tri=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(A[i][j]*A[j][k]*A[k][i]+A[j][i]*A[k][j]*A[i][k])tri.push((1<<i)|(1<<j)|(1<<k));let b=tri.length,r=Array(n).fill(0),D=0,c5=0;tri.forEach((x,i)=>{for(let j=0;j<n;j++)if(x>>j&1)r[j]++;for(let j=i+1;j<b;j++)if(!(x&tri[j]))D++});function dfs(root,v,used,len){if(len===5){c5+=A[v][root];return}for(let j=root+1;j<n;j++)if(!(used>>j&1)&&A[v][j])dfs(root,j,used|1<<j,len+1)}for(let i=0;i<n;i++)dfs(i,i,1<<i,1);let pred=(n**5+10*n**3-11*n)/160+(w-(n*n+6)*u)/32+b*(b-1)-r.reduce((a,b)=>a+b*b,0);if(pred!==c5+2*D||r.some((x,i)=>x!==(n*n-1-s[i]*s[i]+2*t[i])/8))fail++;}return {n,boards:2**e.length,fail}}
for(let n=3;n<=6;n++)console.log(test(n));
```
