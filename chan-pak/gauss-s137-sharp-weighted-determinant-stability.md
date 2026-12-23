# S137 — sharp asymptotic weighted determinant stability constant

**Proved: the optimal stability coefficient is asymptotic to 8/n, not 24/n².** This answers the large-order coefficient frontier of [S137 weighted stability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/WEIGHTED_STABILITY.md). We use the [archived determinant identities](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/GLOBAL_PROOF.md) and the independently developed [Shannon S137 rounding/packing mechanism](https://github.com/eliottcassidy2000/each-problem/commit/3bc29a74a9edc6de01be8868ac1c17e3fbd9f0f2), which credits Neményi's last-star bound. The new step is an optimized **matching** rounding order together with a small-variance firewall.

For a real weighted tournament A of order n≥3, set u=det(I+A), v=(−1)^n det A, H=weighted Hamilton count, Δ=H−u−|v|, w_e=p_e(1−p_e), V=Σ_e w_e. Define the true optimal coefficient beta*_n=inf_{V>0} Δ/V. Then

    beta*_n = (8+O(n^−1/3))/n,    in particular lim n beta*_n=8.

No exact finite-order optimality claim beyond the inherited n3,n4.

## 1. Rounding and the local pair tariff

For sign eps∈{−1,+1} write G_eps=H−u+eps v, so Δ=min G_eps. Independent rounding of an individual edge e gives the exact identity

    G_eps(A)=E G_eps(A^e)+w_e (u(R)−eps v(R)), R=A−V(e).

This is the two-cycle transposition term in the two determinant expansions, since H is affine in one unordered edge probability. Both signed brackets are nonnegative. Round all edges and use the ordinary proper-cycle bound; for n≥4 every triangle is proper. Thus Δ≥E C3(T) for the rounded tournament T.

Let S=Σ_{e~f} w_e w_f over unordered distinct incident edges, and I_v=Σ_{e incident v}w_e. In a triple the cycle probability is a convex combination of pq and (1−p)(1−q) for any specified incident edge pair (orient p,q along the two-arc path). Both products are at least w_e w_f. Therefore each pair tariff is at most the triangle probability, and

    3 Δ ≥ S = (Σ_v I_v²−2Σ_e w_e²)/2
            ≥ 2V²/n−V/4.                               (1)

Here Σ_v I_v=2V and w_e≤1/4. This distinguishes diffuse uncertainty (which buys many physical cycles) from uncertainty concentrated on disjoint edges.

## 2. A dimension-free firewall for small total uncertainty

We first show that Δ≥c min(V,1) for an explicit universal c>0. This prevents an optimizing sequence from hiding in arbitrarily small V where the asymptotic matching argument alone would not be uniform.

For any nonempty weighted remainder R, let K=A_R−A_R^T, M=I+K, M0 its analogue after majority rounding to a deterministic tournament. Let V_R be the remainder variance. Along the straight interpolation M_t between M and M0, the skew part stays real skew, so every smallest singular value is at least1. The log determinant derivative satisfies

    |log det M−log det M0| ≤ 8 V_R.

Indeed perturbing one skew pair changes each entry by 2 min(p,1−p); the trace against M_t^−1 has magnitude at most twice this, and min(p,1−p)≤2w_e. Also ||M−M0||_op≤Σ 2 min(p,1−p)≤4V_R. Write s=||M^−1 1||², s0=||M0^−1 1||², as in the source. From M0^−1 1=M0^−1 M M^−1 1 and ||M0^−1||≤1, obtain s≥s0/(1+4V_R)².

The two exact signed cofactor identities are u+v=2^(1-r)det M and u−v=2^(1-r)det M·s, r=|R|. For the rounded ordinary remainder both are positive integers, hence ≥1. Combining yields

    u(R)±v(R) ≥ exp(−8V_R)/(1+4V_R)².                (2)

If V≤1, round every edge, applying (2) to each residual bracket (R nonempty since n≥3), obtaining Δ≥c0 V, c0=e^−8/25. If V>1, select a bank of edges with total variance in [1/2,3/4] (accumulate until first reaching 1/2; each ≤1/4). Round all others first, retaining nonnegative corrections, then use (2) on the bank. Every remainder now has variance ≤1, giving Δ≥c0/2. Thus

    Δ ≥ (e^−8/50) min(V,1).                            (3)

This weak constant is used solely to ensure uniformity when taking the optimal large-n limit. It is not claimed sharp.

## 3. Round a named matching last

Let M be a matching of t uncertain edges and order it as e_1,...,e_t. Round all other edges first, then these edges in order. Immediately before rounding e_j the remainder R=A−V(e_j) has n−2 vertices and at most t−j unrounded matching edges. Every principal skew minor that uses at most one endpoint of each such edge has all entries ±1 off the diagonal. On an even-size subset its Pfaffian is odd: the number of terms is the odd double factorial, each term ±1. Hence its determinant is at least1. The same applies to the skew augmentation by an all-one root, for odd-size subsets of R together with the root.

For r vertices with l disjoint forbidden pairs, the number of subsets using at most one endpoint per pair is 3^l 2^(r−2l). Their even and odd counts differ by (−1)^l if r=2l, else zero. By the principal-minor expansions of det(I+K) and its augmented-root part det(I+K)s, each of the two signed brackets therefore satisfies

    u(R)±v(R) ≥ (3/4)^l − 2^−r.

Apply to every retained matching edge in the exact rounding identity. We get for EVERY weighted A, every matching and every order of its edges,

    Δ ≥ Σ_(j=1)^t w_(e_j) [(3/4)^(t−j) − 2^(−(n−2))].    (4)

This is an additional variance tariff; it is not inferred merely from the matching number. Large weights should be rounded later. For t large and every retained weight≥w, the right side is at least 4w(1−(3/4)^t)−V2^(−(n−2)). A matching of many nearly fair edges thus gives a nearly unit determinant gap.

## 4. Asymptotic optimum, including all possible variance scales

The easy upper bound comes from the ordinal sum of floor(n/2) independent symmetric weighted 2-blocks (each arc probability1/2), plus one singleton if n odd. Write m=floor(n/2). Then H=1, u=(3/4)^m, V=m/4, and |v|=(1/4)^m for n even or 0 for n odd. Consequently n beta*_n≤8+O(1/n).

To prove the lower bound it suffices to examine arbitrary sequences with n Δ/V≤9: all other matrices already beat the target. By (1), V≤n/8+O(1). By (3), for sufficiently large n, V>1 and V/n≥c0/18>0. Therefore along all these sequences Δ=O(1), and S≤3Δ=O(1) uniformly. We show there is a large actual matching with weights almost at the vertex-average a=2V/n, not just a scalar fractional matching.

Set η=n^−1/3. The total mass V_low of edges with w_e<η obeys, using the same incidence-square identity restricted to them,

    S ≥ 2 V_low²/n − η V_low,

so V_low=O(n^(2/3)+sqrt n)=O(n^(2/3)). For the other edges, each adjacent pair spends at least η² in S. There are at most O(η^−2)=O(n^(2/3)) such pairs. Delete one edge per conflict until they form a matching; lost mass is at most one quarter times the number of conflicts. The surviving matching thus has total mass W≥V−C n^(2/3) for a universal constant C in the restricted sequence.

A matching has at most n/2 edges, each of weight at most1/4. Choose epsilon=(4C+1)n^−1/3. If fewer than t edges have weights≥a−epsilon, the matching mass is at most (n/2)(a−epsilon)+t/4 (a−epsilon positive for sufficiently large n). Comparing to W≥V−Cn^(2/3) forces t=Ω(n^(2/3)). Retain just those t edges as M in (4). Therefore

    Δ ≥ 4(a−epsilon)(1−(3/4)^t)−V2^(−(n−2))
      ≥ 8V/n−O(n^−1/3).

Since V/n is bounded away from0 uniformly by (3), division gives nΔ/V≥8−O(n^−1/3). Taking the infimum and using the explicit symmetric-block upper construction proves the theorem. No assumption of an attained infimum is needed.

This shows the decisive mechanism behind the coefficient: small normalized gap forces uncertainty to concentrate on almost disjoint pairs. A simple mean or independently chosen star cannot price the full collection. Neither the logarithmic triangle-packing feedback vertex bound nor the n^-2 cofactor average alone sees this effect.

## 5. Exact controls

The script uses entries scaled by4, endpoint subset DP for H (scaled denominator4^(n−1)), determinant subset DP for both determinants (denominator4^n), and exact integer arithmetic on these small orders. It checks the incident pair inequality and proper triangle gap on 59,805 ternary-weight matrices through n5. On a further 2,100 named matching-uncertainty matrices through n9 it checks (4) and the principal-minor cofactor lower bound on 5,700 remainders. These are numerical controls, not an inference of the asymptotic limit.

```js
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function det(B){let n=B.length,N=1<<n,D=Array(N).fill(0);D[0]=1;
for(let s=0;s<N-1;s++){let i=pop(s);for(let j=0;j<n;j++)if(!(s>>j&1))
D[s|1<<j]+=D[s]*B[i][j]*((-1)**pop(s>>>(j+1)))}return D[N-1]}
function check(A){let n=A.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;
for(let s=1;s<N;s++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])dp[s|1<<j][j]+=dp[s][i]*A[i][j];
let H=4*dp[N-1].reduce((a,b)=>a+b,0),u=det(A.map((r,i)=>r.map((x,j)=>x+4*(i===j)))),v=det(A),D=H-u-Math.abs(v),w=A.map((r,i)=>r.map((x,j)=>x*A[j][i]));
let tr=0,S=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
tr+=A[i][j]*A[j][k]*A[k][i]+A[i][k]*A[k][j]*A[j][i];
S+=w[i][j]*w[j][k]+w[i][j]*w[i][k]+w[i][k]*w[j][k]}
if(S>12*tr)throw Error("tri pair");if(n>=4&&D<tr*4**(n-3))throw Error("delta tri");return {D,w}}
let checks=0,matching=0,ranks=0,rand=777;
function rng(){rand=(Math.imul(rand,1664525)+1013904223)>>>0;return rand}
for(let n=3;n<=5;n++)for(let mask=0;mask<3**(n*(n-1)/2);mask++){
let A=Array.from({length:n},()=>Array(n).fill(0)),z=mask;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let p=2*(z%3);z=Math.floor(z/3);A[i][j]=p;A[j][i]=4-p}
check(A);checks++}
for(let n=3;n<=9;n++)for(let s=0;s<300;s++){
let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let p=(rng()>>>16)%2*4;A[i][j]=p;A[j][i]=4-p}
let M=[];for(let i=0;i+1<n;i+=2){let p=1+(rng()>>>16)%3;A[i][i+1]=p;A[i+1][i]=4-p;M.push([i,i+1,p*(4-p)])}
let {D}=check(A);M.sort((a,b)=>a[2]-b[2]);let lb=0;
for(let i=0;i<M.length;i++){let t=M.length-i-1;
lb+=M[i][2]*(3**t*4**(n-2-t)-2**(n-2));
let R=A.filter((_,j)=>j!==M[i][0]&&j!==M[i][1]).map(r=>r.filter((_,j)=>j!==M[i][0]&&j!==M[i][1]));
let u=det(R.map((r,i)=>r.map((x,j)=>x+4*(i===j)))),v=det(R),actual=M.length-1,rr=n-2;
let bound=3**actual*4**(rr-actual)-2**rr;if(u-Math.abs(v)<bound)throw Error("cofactor");ranks++}
if(D<lb)throw Error("matching");matching++}
console.log({checks,matching,ranks});
```

## Archive and peer connections

* [S137 polynomial cofactor stability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/WEIGHTED_STABILITY.md) provides the two-block n4 extremizer. Its growing ordinal powers now attain the true leading constant.
* [S125 pair-arrival forests](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S125.md): pair-level minors retain named ownership. Our Pfaffian subset bank keeps every deterministic pair simultaneously rather than inferring the sign from a diagonal product.
* [S133 exceptional-component stabilization](https://github.com/eliottcassidy2000/each-problem/commit/d5908ee894a045e0311a55a4aca3102ff9b81c3d): a bounded physical defect forces a small exception bank; here (1) gives sparse adjacency conflicts among uncertain edges, enabling near-matching recovery instead of triangle-SCC substitution.
* Shannon [S137 packing deficit and last star](https://github.com/eliottcassidy2000/each-problem/commit/3bc29a74a9edc6de01be8868ac1c17e3fbd9f0f2), Neményi's credited star point to the same separation. The present argument upgrades a single last star to a long matching.

Scope: sharp large-n rounding coefficient for weighted determinant gap. Not exact finite-n minimizers, not an RH, Chan–Pak, or absolute-shtuka proof.
