# S254 / transfer 624: the moving-port cubic has a critical ternary clock
2026-12-29, chronological index 5271, kind-pasteur S19 ([source](https://github.com/eliottcassidy2000/math/commit/c6b43e22d63533b397bd7a05fa4befb3aa56d4cb)). THM-5085 treated stationary ports, and specifically left moving-root capacity open. The binary sole-exit tower is inherited from THM-4865 (see [Session236](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/offsets/PROOF.md)). Here the new read is the weighted moving-root amplitude and exact critical seven-adic return. This does not prove either Chan-Pak conjecture.

Let b>=2 be integral and h=I(Omega(T),b), E,O the sums of the same weighted packing polynomial on the complement of all even/odd-order paths starting at the marked u. Append w with its only outgoing arc w->u and move the port to w. Then
```
(h',E',O')=(h+bE,O,h+E).
M_b = [[1,b,0],[0,0,1],[1,1,0]].
```
Every new odd cycle goes through w and then an even-order old path from u; it contributes b times the old remainder polynomial. The new starting paths are the singleton w (remainder h), and w followed by an old path from u, swapping parity. That proves the actual-board transfer for every b, not merely a formal register. Repeating gives the inherited binary recurrence h_(n+3)=h_(n+2)+h_(n+1)+(b-1)h_n; b=2 is tribonacci. For a strong initial core, every new board is strong (w reaches u, and every other old vertex enters w); the singleton founder becomes strong at order 3.

## Unique critical base
The characteristic polynomial is (t-1)^2(t+1)-b. It has one real dominant root r>1 for b>=2 (the local maximum on the negative side is 32/27), and a conjugate pair whose modulus is sqrt(r^2-r-1) by the product of roots. The residual modulus is less than, equal to, or greater than 1 exactly for b=2, b=3, b>3 respectively. Thus base 3 is the unique integral critical base: a bounded but persistent phase correction occurs there; binary has exponentially vanishing residual, and higher bases have unbounded residual along a subsequence.

No actual root state is a pure dominant eigenvector. Such a vector requires E>0, O=rE and h=(r^2-1)E. Rational r would be an integer by monicity, hence b=(r-1)(r^2-1) and h is divisible by r^2-1>1, contrary to h≡1 mod b. A zero E cannot satisfy the eigenvector equations for nonzero h. The two residual terms therefore genuinely occur; h alone observes the entire state because h_1-h_0=bE and h_2-h_1=bO. For a nonreal pair, two consecutive scalar residuals cannot both be arbitrarily small relative to the modulus power (their cosine/sine linear read is invertible). In particular for b>3 no constant-amplitude leading-root approximation has bounded error. Integral Perron roots occur exactly at b=(r-1)^2(r+1), r=2,3,..., giving 3,16,45,96,...; only the first has residual on the unit circle.

## Exact marked ternary split
At b=3, write v=(3,1,2)^T, ell=(1,2,1), L=ell*s=h+2E+O. Direct multiplication gives
```
M_3^3=I+v ell, ell*v=7,
M_3^(3k)=I+((8^k-1)/7) v ell.
```
Consequently every actual root state has
```
h_(3k+r)= h_r + 3*2^r L*(8^k-1)/7,  r=0,1,2.
h_n=(3L/7)*2^n + delta_(n mod 3),
delta_0+delta_1+delta_2=0.
```
Here the first formula follows from ell*M=2ell. The sum-zero law follows because h_0+h_1+h_2=3L. The full two-phase sidecar is indispensable: h_(n+1)-2h_n is integer, 3-periodic, sums to zero over each cycle, and is always -1 modulo 3. In particular no phase vanishes and no exact dyadic doubling step is possible on any actual state. At a singleton one gets 1,1,4,7,13,28,55,... (L=2). Along a phase the affine ray has integral offset precisely when 7|L; if integral, the offset is 1 mod 3 and never zero. These are fixed-founder rays, not cofinite coverage.

## Seven-adic clock and integral resource
For modulus 7^e and state s, the return under three-step packets is exactly 7^max(e-v7(L),0), with v7(0)=infinity: the difference from the starting state is v L (8^k-1)/7, and v7((8^k-1)/7)=v7(k) by LTE. If the state is not zero modulo 7^e the full period is exactly three times that packet period. Indeed its reduction after removing common powers of 7 is nonzero, and M mod7 has eigenvalues 2 and 4 (both of order 3, possibly nonsemisimple). A return at a power of 7 is impossible since M^(7^j)-I is invertible mod7. Every period divides three times the packet period, so the factor three is necessary. Zero state has period one. The two-dimensional residual lattice and growing direction separate over moduli coprime to 7, not at 7.

The integer image of M_3^k has Smith factors (1,1,2^k) for k>=1. Its determinant has magnitude 2^k; mod2 the characteristic polynomial is t(t^2+t+1), giving a two-dimensional invariant invertible summand and stable rank two for all positive powers. Thus exactly one Smith factor is even. This says why an arbitrary stopped three-coordinate observation cannot act as a cost-free full-state reset; it does not establish a physical all-target compiler.

## Exact replay
Enumerate all labeled cores of orders 1..5, every port, and b=2,3,4,16, using direct odd cycles and their disjoint-pack DP and direct simple paths, and compare every actual extension to the transfer. The count is 21,620 literal checks.
```js
function state(A,u,b){let n=A.length,N=1<<n,C=[];function dfs(r,l,s,k){if(k>=3&&k%2&&(A[l]>>r&1))C.push(s);for(let j=r+1;j<n;j++)if(!(s>>j&1)&&(A[l]>>j&1))dfs(r,j,s|1<<j,k+1)}for(let i=0;i<n;i++)dfs(i,i,1<<i,1);let H=Array(N).fill(1);for(let m=1;m<N;m++){let bit=m&-m,v=H[m^bit];for(let c of C)if((c&bit)&&(c&m)===c)v+=b*H[m^c];H[m]=v}let E=0,O=0;function path(l,s,k){if(k%2)O+=H[N-1^s];else E+=H[N-1^s];for(let j=0;j<n;j++)if(!(s>>j&1)&&(A[l]>>j&1))path(j,s|1<<j,k+1)}path(u,1<<u,1);return [H[N-1],E,O]}
function add(A,u){let n=A.length,B=A.map((a,i)=>i===u?a:a|1<<n);B.push(1<<u);return B}
let checks=0;for(let n=1;n<=5;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);for(let mask=0;mask<1<<edges.length;mask++){let A=Array(n).fill(0);for(let e=0;e<edges.length;e++){let [i,j]=edges[e];if(mask>>e&1)A[i]|=1<<j;else A[j]|=1<<i}for(let u=0;u<n;u++)for(let b of [2,3,4,16]){let [h,E,O]=state(A,u,b),[g,F,P]=state(add(A,u),n,b);if(g!==h+b*E||F!==O||P!==h+E)throw Error("transfer");checks++}}}console.log(checks);
```

Three historical lenses: [binary tribonacci projective root phases](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/chan-pak-tribonacci-return-projective-root-phases.md), [seam thickness and moving-root response barrier](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/seam_gadget_thickness_spectrum_20261104.md), [two-embedding golden bridge](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/session252_fivefold_bridges_20261111/golden/PROOF.md). Compare [Shannon's variable-prefix common-reset register](https://github.com/eliottcassidy2000/each-problem/commit/5db51d9d305b7b0d231556f02239e25eb7aa0c7c): here three ordinary moving-root moves preserve the residual exactly, but scale L by 8 and do not erase the marked state. The next problem is whether actual mixed stationary/moving operations can change the residual at fixed L, including physical admissibility.
