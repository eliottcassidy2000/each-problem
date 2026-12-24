# Rotation 292 — S25f: weighted odd-block exponential and exact cycle-path Möbius inversion

Pinned [S25f](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7) anticipates a Hopf hierarchy of weighted path coefficients, but describes low-degree overlaps separately. We give a single weighted set-partition transform and its inverse that work for every order and all skew weights, including r=0 by polynomial continuation.

For nonempty labeled S, W_S(r)=Σ_Hamilton orderings ∏(r+s_uv), s_vu=−s_uv, diagonal zero. For odd B with |B|≥3 put C_B(r)=Σ_directed cyclic orders on B ∏(r+s_uv), both orientations included and counted modulo cyclic rotation. Let L_B=C_B(r)/r, and L_{singleton}=1. Odd length and orientation reversal imply C_B is odd in r (sum of opposite orientation products keeps even skew degree, hence odd baseline degree). So L_B is an even polynomial with no denominator. Define L_B=0 for even B.

**Exact transform:**

  W_S(r)=Σ_{π partitions of S into odd blocks} (2r)^(|π|−1) ∏_{B∈π} L_B(r).

This is a full weighted refinement of OCF, not just evaluation at r=1/2. Every term has parity r^(|S|−1); thus even-order W has odd powers, odd-order W even powers. In particular the archive's unqualified "all odd powers vanish" applies only to odd order.

## Proof by marked-row determinant/permanent

Rotation280 proved for weighted adjacency A, Σ_{J⊆S} det(t·11ᵀ−A)[J] per(A[S−J])=t W_S, via determinant multilinearity and distinguished cycle row. The same proof simply multiplies the one distinguished row by t: more than one rank-one row gives zero, no distinguished row cancels, exactly one gives the actual spanning path with prefactor t. Set t=2r. Then t·11ᵀ−A=Aᵀ+tI, so after reversing the determinant-side cycles, for each ordinary directed cycle length l≥2 the permanent and determinant choices contribute factor 1+(−1)^(l−1). Only odd cycles survive. Singleton determinant loops weight t. At block B odd nontrivial, total weight 2C_B=t L_B; singleton t L= t. Thus the partition sum equals t W_S, proving the identity as a polynomial, including r=0.

For ordinary tournament r=1/2 and s_uv=±1/2, t=1, C_B is the actual directed Hamilton cycle count; L_B=2C_B. This recovers literal odd-cycle packings with each odd cycle weighted two.

## Exact Möbius inverse and support hierarchy

In the commutative squarefree algebra with labeled variables x_i²=0, write x_S=∏_{i∈S}x_i. Then

  1+2r Σ_(S≠∅) W_S x_S = exp(2r Σ_(B odd) L_B x_B).

The exponential counts unordered set partitions exactly, factorial canceled by block ordering. Taking the nilpotent log gives

  L_S = Σ_(π any partition of S) (−1)^(|π|−1)(|π|−1)! (2r)^(|π|−1) ∏_{B∈π} W_B.

For even S this entire sum is exactly zero. This is an integral coefficient formula; no division by r in the displayed inverse. For odd nonempty S it recovers all directed Hamilton cycle weights from named smaller-subset path polynomials and W_S, not merely aggregate H. Coefficients of r^k in W_S only need partitions with |π|≤k+1 and |π|≡|S| mod2. Thus at odd size, W_S(0)=L_S(0); at even size, [r¹]W_S = 2 Σ two odd blocks L_B(0)L_C(0). The latter is a genuine two-shore pairing, not a Pfaffian on an unmarked skew matrix. For ordinary tournament skew sign matrix at even size, determinant is odd mod2 (J−I invertible for even n), whereas W_S(0)=0 by parity, so one cannot simply equate the two constant sectors.

The transform supplies the exact lower-cell recursion the archive sought: all odd subblocks participate, and the low-coefficient hierarchy is governed by their number rather than an accidental overlap count. If the full named subpath bank is available, the Möbius inversion uniquely recovers cycle polynomials even when a single global W_S value cannot. This is analogous to the peer positive reciprocal lift and signed-ballot inverse: transform/inverse are exact, but positivity or realization on an arbitrary formal input does not follow.

## Replay

We compute every induced-subset Hamilton path polynomial by DP and every odd Hamilton cycle polynomial by literal directed DFS with least vertex fixed, then compare the set-partition product by least-block recursion. 10,160 coefficient comparisons on 70 independent integer-skew boards n1..7, all pass. Includes negative r coefficients, zero skew, and even-size cancellations. All algebraic statements above are exact at arbitrary size.

Three roots: S25f grand Hopf synthesis, T168 coefficient stratification, T169 subgrid coproduct. Peer S290 reciprocal-lift inverse and S274 actual history observer: preserving the complete named support enables a genuine Möbius inverse, not a reconstruction from aggregate data. This is a structure-level result, not a solution to Chan–Pak or an Erdős problem.

```js
function check(n,S){let F=(1<<n)-1;function add(a,b){let c=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<c.length;i++)c[i]=(a[i]??0)+(b[i]??0);return c}function times(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}function scale(a,z){return a.map(x=>x*z)}function pop(x){let k=0;while(x){x&=x-1;k++}return k}let dp=Array.from({length:F+1},()=>Array.from({length:n},()=>[0]));for(let i=0;i<n;i++)dp[1<<i][i]=[1];for(let V=1;V<=F;V++)for(let i=0;i<n;i++)if(V>>i&1)for(let j=0;j<n;j++)if(!(V>>j&1))dp[V|1<<j][j]=add(dp[V|1<<j][j],times(dp[V][i],[S[i][j],1]));let W=dp.map(row=>row.reduce(add,[0]));let L=Array.from({length:F+1},()=>[0]);for(let B=1;B<=F;B++){let k=pop(B);if(k===1){L[B]=[1];continue}if(!(k%2))continue;let root=31-Math.clz32(B&-B),C=[0];function dfs(v,U,a){if(U===B){C=add(C,times(a,[S[v][root],1]));return}for(let j=0;j<n;j++)if(B>>j&1&&!(U>>j&1))dfs(j,U|1<<j,times(a,[S[v][j],1]))}dfs(root,1<<root,[1]);if(C[0]!==0)throw Error("not divisible");L[B]=C.slice(1)}let P=Array.from({length:F+1},()=>[0]);P[0]=[1];let fail=0,checks=0;for(let B=1;B<=F;B++){let v=B&-B;for(let T=B;T;T=(T-1)&B)if(T&v)P[B]=add(P[B],times([0,2],times(L[T],P[B^T])));let a=P[B],b=times([0,2],W[B]);for(let i=0;i<Math.max(a.length,b.length);i++){checks++;if((a[i]??0)!==(b[i]??0))fail++}}return {checks,fail}}function tests(){let fail=0,checks=0,state=5;for(let n=1;n<=7;n++)for(let j=0;j<10;j++){let S=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){state=(Math.imul(state,1664525)+1013904223)>>>0;S[a][b]=state%7-3;S[b][a]=-S[a][b]}let r=check(n,S);checks+=r.checks;fail+=r.fail}return {checks,fail}}
console.log(tests());
```
