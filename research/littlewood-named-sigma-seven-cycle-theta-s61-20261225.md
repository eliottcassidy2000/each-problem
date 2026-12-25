# S61 transfer: the entire named simplex Sigma matrix misses seven-cycles

Source [KPS March 13 S61](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5), index 218/raw 219, transfer 482. The old small-order sigma-power-sum observer is not universal. Even preserving the entire labeled real matrix fails. In odd-order regular tournaments the failure has an exact missing scalar and an infinite family.

## Sigma and the skew square

Let A be ordinary 0/1 tournament adjacency, K=A−Aᵀ skew, and J0 the all-ones matrix. The archived simplex matrix Sigma=(n−2)(J0−I)−(A²+(Aᵀ)²) satisfies for every tournament
```
2 Sigma = (n−2) J0 − (2n−3) I − K².
```
This follows by writing A=(J0−I+K)/2 and adding the squares; no regularity required. Thus keeping *all named Sigma entries* is equivalent to keeping K², not just its eigenvalues. On a regular tournament K1=0, so Sigma has trivial eigenvalue (n−1)(n−3)/2 and all other eigenvalues are the correspondingly shifted eigenvalues of −K². Equality of named K² implies full ordinary adjacency cospectrality when both are regular.

For regular tournaments with the same **named** square, denote by Δ the second minus the first and let
```
Theta(K) = Σ_ij K_ij (K²)_ij (K³)_ij .
Δc7 = −ΔTheta/64 .
```
This is a genuine all-order identity for the difference, and the scalar Theta is the same endpoint-sensitive J register in the [degree-six Hamilton Walsh formula](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613).

Proof: let t_uv,q_uv count named directed triangles and quadrangles containing distinct u,v. Triangle count t_uv=(n+(K²)_uv)/4, obtained by common outneighbor counting. It is therefore fixed entrywise. For a pair in a directed quadrangle, the two positions are either adjacent on the cycle or opposite. The exact count is
```
q_uv=A_uv(A³)_vu + A_vu(A³)_uv + (A²)_uv (A²)_vu .
```
No repeated vertices occur in a four-step closed walk in a tournament; the first two terms distinguish the directed adjacent arc, and the last term counts paths of length 2 in each direction. Because K commutes with J0−I under regularity, the symmetric part of A³ is fixed by K², and its skew part is (3K+K³)/8. Similarly the two opposite A² entries have fixed sum and a skew half-difference −K_uv/2. Their product is fixed. Thus
```
Δ q_uv = − (1/8) Δ[K_uv(K³)_uv].
```
The [length-seven repeat correction](https://github.com/eliottcassidy2000/each-problem/commit/0c0c203474ff422a60aeb9bd406c5c6a244ca3bb) says tr(A⁷)/7=c7+O34, where O34 counts overlapping triangle–quadrangle pairs. By inclusion-exclusion O34=Σ_v t_v q_v−Σ_(u<v)t_uv q_uv+2c4: every directed quadrangle has a strongly connected four-site support, necessarily containing precisely two directed triangles. The last term and tr(A⁷) are fixed by the common spectrum. The first is fixed too even without transitivity: t_v=(A³)_vv and q_v=(A⁴)_vv, because closed walks of these lengths are simple, and their diagonal entries depend only on K² (odd skew powers have zero diagonal). Consequently Δc7=Σ_(u<v)t_uv Δq_uv. Expanding t_uv, the constant-n term cancels since Σ_ij K_ij(K³)_ij=−tr(K⁴) is fixed. The remaining weighted term, with two ordered entries per unordered pair, is −ΔTheta/64.

## Physical same-Sigma pair and infinite family

Order 27, skew connection words masks 34 and 2054, bit i selects +(i+1) rather than −(i+1):
```
S={26,2,24,23,22,6,20,19,18,17,16,15,14}
U={26,2,3,23,22,21,20,19,18,17,16,12,14}.
```
Their common signed square convolution row is
```
−26,−7,−7,−7,−7,1,1,1,5,1,5,9,9,9,9,9,9,5,1,5,1,1,1,−7,−7,−7,−7.
```
Thus all 729 entries of Sigma agree in the common literal site labels. The cycles c3..c6 are (819,7776,72900,690633) for both, c7=6489477 vs 6489801. Theta=−65610 vs −86346, giving exactly 324 extra seven-cycles. This improves the *unordered spectrum* obstruction in the former composite pair to a named-matrix obstruction, and fixes every named triangle incidence.

For any odd b, replace each vertex by the same regular b-vertex tournament B. If its skew matrix is L, the lifted sign matrix is K⊗J_b+I⊗L. Since L1=0, its square is bK²⊗J_b+I⊗L², its cube b²K³⊗J_b+I⊗L³. The squares still coincide entrywise. The outside-fiber terms of Theta scale by b⁵; the inside-fiber terms cancel because the founding diagonal squares coincide. Hence the discrepancy in simple seven-cycles is exactly **324 b⁵**. Picking an interval b-fiber realizes this construction on the cyclic group Z/(27b): steps project onto S or U modulo 27, and multiples of 27 use the same interval fiber. This gives infinitely many genuinely nonisomorphic circulants with exactly the same named Sigma.

## Cyclotomic sign budget, exact at prime powers

For skew step S on the cyclic odd group n, encode f(0)=0, f(a)=±1 and F(X)=Σ f(a)X^a. Its autocorrelation matrix is the negative cyclic square; equivalently one may use C_d=|S∩(S+d)| because (K²)_0d=n−2−4C_d for d≠0. By Chinese remaindering Q[X]/(X^n−1) into cyclotomic fields, equality of the full square is exactly equality F(ζ_d)^2=G(ζ_d)^2 for all d|n, d>1. In a field this means independent sign choices on the *whole* cyclotomic components; at d=1 both are zero. Therefore a named-square fiber has size at most 2^(τ(n)−1). This says nothing about arbitrary choices being physically skew.

When n=p^a (p odd prime) the bound 2^a is sharp. Use one independent skew pattern g_v on F_p^* per valuation v=0,...,a−1, and put f(x)=g_v(x/p^v mod p). Fourier transform of the v-layer vanishes except on characters of exact order p^(v+1): summing over the higher digits enforces p^(a−v−1)|k; if p^(a−v)|k the skew sum vanishes. Consequently all independent reversals of these layers preserve the square and are distinct realized skew words. This extends the prime case without claiming all composite fibers attain the bound.

In the displayed order-27 witness the cyclotomic components have signs (+,−,+) on d=3,9,27 respectively, with the degree-27 primitive component unchanged. This is not a global converse or multiplier relabeling; c7 proves it.

All odd orders 3 through 27 exhaustively grouped by exact named autocorrelation; nontrivial fiber histogram:
|order|size-2 fibers|size-4 fibers|size-8 fibers|
|---:|---:|---:|---:|
|9|6|1|0|
|15|56|4|0|
|21|496|8|0|
|25|2040|4|0|
|27|3960|66|1|
At odd primes all fibers have size two. Through 25 no nontrivial fiber splits c3..c7. At 27, 36 size-four fibers split c7 (none split c3..c6); the maximal size-eight fiber does not split c7. The exact Theta difference identity passed 136 representatives after ignoring global converse in those 67 nontrivial fibers. This is minimality within named-square cyclic tournaments, not all arbitrary boards.

## Exact replay

```js
function bank(n){let m=(n-1)/2,B=new Map();for(let mask=0;mask<2**m;mask++){let S=Array.from({length:m},(_,i)=>mask>>i&1?i+1:n-i-1);let C=Array(n).fill(0);for(let a of S)for(let b of S)C[(a-b+n)%n]++;let k=C.join(",");if(!B.has(k))B.set(k,[]);B.get(k).push([mask,S]);}return B}
function cycles(n,S,K=7){let A=new Uint8Array(n);for(let s of S)A[s]=1;let c=Array(K+1).fill(0);function go(v,mask,k){if(k>=3&&A[(n-v)%n])c[k]++;if(k===K)return;for(let s of S){let w=(v+s)%n;if(!(mask>>w&1))go(w,mask|1<<w,k+1)}}go(0,1,1);return c.map((a,k)=>k>=3?a*n/k:0)}
for(let n of [3,5,7,9,11,13,15,17,19,21,23,25,27]){let B=bank(n),sizes={},g=[];for(let C of B.values()){sizes[C.length]=(sizes[C.length]||0)+1;if(C.length>2)g.push(C)}let a={n,keys:B.size,sizes};if(n<=25){let bad=0;for(let C of g){let u=new Set(C.filter(([m])=>m<(1<<((n-1)/2-1))).map(([m,S])=>cycles(n,S).join(",")));if(u.size>1)bad++}a.cycleSplit=bad}console.log(a)}
function theta(n,S){let s=Array(n).fill(-1);s[0]=0;for(let v of S)s[v]=1;let conv=(a,b)=>{let c=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)c[(i+j)%n]+=a[i]*b[j];return c};let q=conv(s,s),u=conv(s,q);return [n*s.reduce((a,v,i)=>a+v*q[i]*u[i],0),q]}
let N=0,splits=Array(8).fill(0);
for(let g of bank(27).values()){
 if(g.length<=2)continue;
 let C=g.filter(([mask])=>mask<4096).map(([mask,S])=>[theta(27,S)[0],cycles(27,S)]);
 if(C.some(([j,c])=>64*(c[7]-C[0][1][7])+j-C[0][0]!==0))throw Error(g);
 for(let k=3;k<=7;k++)if(new Set(C.map(v=>v[1][k])).size>1)splits[k]++;
 N+=C.length;
}console.log(N,splits);
```

Three archived lenses: [owner-weighted phase and mixed gain Radon ladders](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/01-canon/theorems/THM-2533-owner-weighted-phase-and-mixed-gain-radon-ladders.md) preserves odd signals under an observer; [prime-axis Möbius parity](https://github.com/eliottcassidy2000/math/commit/b23356da6ab60b50e3e2e0591187e224725483d1) separates local sign choices; [congruence phase-sidecar](https://github.com/eliottcassidy2000/math/commit/a733ed7edeea45e0a61fbb6acc3f3815a59be53c) warns against silently merging a phase register. Abel's [CRT Farey quotient](https://github.com/eliottcassidy2000/each-problem/commit/a5d07c1d9b4f51a59711067554a1a8e4e502c328) provides the analogous distinction between local signs and one global sign. No claim is made about unrestricted Hamilton extremality or arbitrary path homology.
