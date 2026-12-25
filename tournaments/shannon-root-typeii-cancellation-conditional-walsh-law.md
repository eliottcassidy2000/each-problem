# The original A−D near-cancellation has an exact conditional law and a Gaussian fluctuation

2026-12-25; chronological transfer 310. [Pinned March 5 S3](https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363) reported that its n=7 A−D was not identically zero, mean about .097 in 1050 samples. We prove the cancellation is exactly in expectation at all orders, identify the actual conditional residual from named flip derivatives, and find its limiting law.

Let U=T−v have m vertices. For each Hamilton path of U, count Type II positions i→j with v→i and j→v; A is their sum over paths. Define D=(H(T)−H(U))/2; the known odd-cycle pack identity H=P(2) identifies D with the source's sum of weighted odd cycles through v. We use the proved H identity, not the source's formerly conjectural argument. Define C_{ij}=H(U with arc i→j reversed)−H(U), for each actual arc i→j of U.

**Exact named formula**

    A−D = −1/2 Σ_(i→j in U) C_ij · 1[v→i, j→v].

So the near-cancellation bank is literally a directed cut of the marked single-arc H derivative matrix. It vanishes for every apex signature iff all single arc flips of U preserve H. No claim all such flat U are classified.

Proof: write B_ij for the number of ordered pairs of nonempty paths spanning U, first path ending i, second starting j. For the actual arc i→j, B_ij counts H paths containing that consecutive arc; B_ji counts the new paths using the reversed arc after the flip. Thus C_ij=B_ji−B_ij. Every path of U can be extended through v at an endpoint or an internal valid insertion; those with deletion still a path total H(U)+A, since valid insertions equal 1+TypeII per path by telescoping its binary root signature. Every remaining H path of T has deletion breaking the adjacency; it corresponds uniquely to the two-path split with first path ending j, second starting i, where i→j is the actual arc and root edges j→v→i. Its count is B_ji. Therefore H(T)=H(U)+Σ_(i→j)(B_ij+B_ji) I_ij with I_ij=1[v→i,j→v]. Subtract to prove the identity. This keeps the missing split paths, which the archive's three-cycle-only insertion ledger overlooked.

## Conditional exact moments

Let x_i=+1 if v→i, −1 otherwise. For fixed U and independent fair root arcs, put C_e as above, L_i=Σ_(j→i)C_ji−Σ_(i→j)C_ij. Then

    8(A−D) = −Σ_e C_e + Σ_i L_i x_i + Σ_(i→j) C_ij x_i x_j.

Hence conditional mean =−Σ C/8 and conditional variance=(Σ L_i²+Σ C_e²)/64. The coefficient read is exact by Walsh orthogonality. In particular the whole bank of apex signatures determines C_e, and vanishing for every signature iff C=0. For independent uniform U as well, E C_e=0 by flip symmetry. Thus E(A−D)=0 EXACTLY at every m, not a low-order accidental near cancellation. Equivalently E A=(m−1)m!/(4·2^(m−1))=E D from counting permutations and independent arc constraints.

## All-order asymptotic: fluctuation is root/score interaction

Let Hbar=m!/2^(m−1). Uniformly random independent orientations on all m+1 vertices. Then

    (A−D)/Hbar  converges in distribution to Normal(0,1/4),
    E[((A−D)/Hbar)^2] -> 1/4.

This is NOT the typical Hamilton-count leading variance itself. The named root adds a different conditional linear interaction.

Write H(U)/Hbar=h(ε)=1+Σ_r h_r, a Boolean Fourier expansion over independent signs ε_e for the unoriented edges, oriented initially by increasing labels. A nonzero degree-r coefficient requires the marked edges form a forest of c disjoint nonempty paths, each of even length (reversing any odd-length marked block cancels), with magnitude 2^c/(m)_r. The number of such forests is (m)_(r+c) binom(r/2−1,c−1)/(2^c c!). For r+c>m it is zero. Thus the degree-(r,c) square mass is bounded by

    2^c binom(r/2−1,c−1)/(c! (m)_(r−c))
    <= 2^r (e/m)^(r/2),

using c<=r/2 and (m)_j >= (m/e)^j (geometric mean of largest j factors is at least the full factorial geometric mean). After summing c and multiplying by r or r², every sum over r>=4 is O(m^−2), and the degree-2 mass is O(m^−1). These bounds include the entire polynomial, not a coefficientwise asymptotic. This is the same even-block counting method as the peer's [all-Walsh random forest bounds](https://github.com/eliottcassidy2000/math/commit/5fdc7533d2a39ff8ade232686bd845c0b4062276), here applied to a distinct root statistic.

Let ∂_e be Boolean derivative removing the e variable. Then C_e/Hbar=−2 ε_e∂_e h. If τ_(i,e)=+1 for i the initial tail of the reference edge and −1 for i its head, the conditional linear coefficient L_i/(8Hbar)=(1/4)Σ_(e incident i) τ_(i,e) ∂_e h. The normalized constant term has squared norm (1/16)Σ_r r²||h_r||²=O(1/m); the quadratic term has norm squared (1/16)Σ_r r||h_r||²=O(1/m). The contribution of degrees>=4 to the linear term has norm squared <= (m−1)/8 · Σ_(r>=4) r||h_r||²=O(1/m), by Cauchy per vertex and the independent root-sign orthogonality. Thus only the degree-two Hamilton Walsh layer survives at scale Hbar.

For centered scores s_i=Σ_j sign(i→j),

    h_2 = −(Σ_i s_i²−m(m−1))/(m(m−1)).

Indeed each wedge coefficient is negative twice its product of outward signs, divided by m(m−1). Taking the multilinear derivative of this exact identity and summing around a vertex gives

    (A−D)/Hbar = −(m−2)/(2m(m−1)) Σ_i x_i s_i + o_L²(1).

To verify derivative factor: for reference e=u→v, ∂_e h_2=−2(s_u−s_v−2ε_e)/(m(m−1)); signed sum of these derivatives at i is −2(m−2)s_i/(m(m−1)). Conditional on x, the sum Σ_i x_i s_i equals Σ_(i<j)(x_i−x_j)ε_ij, a sum of k(m−k) independent signs of magnitude 2 where k=#positive x. Since k/m→1/2 in probability, characteristic function of the sum divided by m is cos(2t/m)^(k(m−k))→exp(−t²/2). Its squared expectation is (m−1)/m, so the normalized residual tends to the announced Gaussian and variance. No conditional regular-score CLT follows: fixing scores removes this leading fluctuation.

The archive's A and D means are of order m Hbar, but their difference is Hbar scale, hence relative near-cancellation of order 1/m from this exact fluctuation. This is why a small sample can have near-zero mean yet broad signed support. It is not an algebraic per-path identity.

## Replay

All 1098 labeled U at m=2..5 and all 33864 root signatures; the residual identity and both conditional moments were directly verified against literal Hamilton-path DP and full path enumeration.

```js
console.log((()=>{
function H(A){let n=A.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])dp[s|1<<j][j]+=dp[s][i];return dp[N-1].reduce((a,b)=>a+b,0)}
let checks=0,boards=0;for(let m=2;m<=5;m++){let edges=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)edges.push([i,j]);for(let w=0;w<1<<edges.length;w++){let U=Array.from({length:m},()=>Array(m).fill(0));for(let e=0;e<edges.length;e++){let [i,j]=edges[e];if(w>>e&1)U[i][j]=1;else U[j][i]=1}let h=H(U),C=[],F=edges.map(()=>0);for(let e=0;e<edges.length;e++){let [i,j]=edges[e];U[i][j]^=1;U[j][i]^=1;C.push(H(U)-h);U[i][j]^=1;U[j][i]^=1}
function rec(a,s){if(a.length===m){for(let t=0;t<m-1;t++){let i=Math.min(a[t],a[t+1]),j=Math.max(a[t],a[t+1]);let e=edges.findIndex(([x,y])=>x===i&&y===j);F[e]++}return}for(let v=0;v<m;v++)if(!(s>>v&1)&&(!a.length||U[a.at(-1)][v]))rec([...a,v],s|1<<v)}rec([],0);
let mean=0,sq=0,ell=Array(m).fill(0);for(let e=0;e<edges.length;e++){let [i,j]=edges[e];if(!U[i][j])[i,j]=[j,i];ell[i]-=C[e];ell[j]+=C[e]}
for(let mask=0;mask<1<<m;mask++){let A=U.map(row=>[...row,0]);A.push(Array(m+1).fill(0));for(let i=0;i<m;i++){if(mask>>i&1)A[m][i]=1;else A[i][m]=1}let ar=0,pr=0;for(let e=0;e<edges.length;e++){let [i,j]=edges[e];if(!U[i][j])[i,j]=[j,i];if((mask>>i&1)&&!(mask>>j&1)){ar+=F[e];pr-=C[e]}}let val=2*ar-H(A)+h;if(val!==pr)throw Error([m,w,mask,val,pr]);mean+=4*val;sq+=16*val*val;checks++}
let M=2**m,lambda=-C.reduce((a,b)=>a+b,0),norm=ell.reduce((s,v)=>s+v*v,0)+C.reduce((s,v)=>s+v*v,0);if(mean!==M*lambda||sq!==M*(lambda*lambda+norm))throw Error("moments");boards++}}
return {boards,rootSignatures:checks}
})());
```

Three sampled archive mechanisms:
- [March S19 sorting loses cycle topology](https://github.com/eliottcassidy2000/math/commit/3fc01213be17b33bf245290c57d01128750d073e): the exact residual is not the sorted flip multiset; the divergence L_i keeps incident labels.
- [June S3 witness-side covering reduction](https://github.com/eliottcassidy2000/math/commit/e6c0b858b076347b33f1874066977c4e2613375e): use the failure of a naive identity to find the exact residual, not to assert the whole conjecture fails.
- [July S269 failure of pairwise cluster domination](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2207-from-opus-2026-07-13-opus-s269-prove-epsvo1-fo.md): higher-order tail must be actually bounded, here from the even-path combinatorics rather than a guessed asymptotic.

Peer [signed score repair and half-board constraints](https://github.com/eliottcassidy2000/each-problem/commit/18c588fd8282b3587be49ca440851d2ee6e6a9d0) eliminates the directed half for feasibility; the present named derivative cut shows why that score-only strategy does not read arbitrary Hamilton neutrality. For Chan–Pak, a constant +2 insertion response requires controlling this named split-path seam, not only matching expected H. It has no consequence for unrestricted Collatz.
