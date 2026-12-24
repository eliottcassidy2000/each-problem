# Prime-square pointwise filtration: exact rank of arbitrary observed positions

Archive second pass 387, canonical index 5416 (directory record). [Frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_period_prime_square_filtration/README.md). The earlier [first-pass distance result](https://github.com/eliottcassidy2000/each-problem/commit/2982c1487e9e4bbcad4308627615dd035686d279) computed minimum distances. This is a distinct extension to every named observation bank.

For T=p^h and 0≤k≤T, write C(T,k)=ker Delta^k on F_p^T (dimension k). At the selected period of the source filtration, k=min(T,d+1−T+T/p). Newton polynomials evaluate as f(j)=Σ_{a<k}c_a binom(j,a) mod p; these sequences are exactly C(T,k), by the triangular Newton evaluation matrix. Arbitrary representative sections mod p² are bijective on residues, so the observation rank below applies to actual sections without assuming linearity of the lifts.

**Exact rank recursion.** For observed positions R⊂{0,...,T−1}, put N=T/p, k=qN+s, 0≤s<N, and c_v=|{u:v+uN∈R}|. Then
```
rank(T,k,R) = Σ_v min(q,c_v) + rank(N,s,{v:c_v≥q+1}).
```
Boundary rank(T,0,R)=0, rank(1,1,R)=|R|. For k=T use q=p,s=0. Proof by Lucas: the word on top digit u and lower address v is Σ_{a<q} binom(u,a)g_a(v)+binom(u,q)g_q(v). Each g_a, a<q, is an arbitrary function on the lower N addresses, because its full N×N Newton matrix is invertible. The final g_q is constrained to C(N,s), and absent at s=0. At each v the q lower-degree polynomial coefficients give independent rank min(q,c_v) on the distinct observed u values (Vandermonde). If c_v≤q the top coefficient can be absorbed, while c_v≥q+1 gives exactly one additional independent read of g_q(v). Eliminate all local free coefficients and recurse. Thus the number of coherent completions of a consistent unanchored transcript is exactly p^(k−rank); for the anchor-zero bank include 0 among R and read its known value, giving the same formula. Complexity O(T) count work by scanning lower digit populations across geometrically decreasing levels. No numerical elimination is needed.

**Independent erasures.** Suppose every position observed iid with probability θ. Write X∼Bin(p,θ), A=Pr(X≥q), B=Pr(X≥q+1). Full rank requires all c_v≥q and, after this conditioning, the surviving lower labels are iid observed with probability B/A. Consequently
```
F(T,k,θ)=A^N F(N,s,B/A),    F(T,0,θ)=1,
E rank(T,k,θ)=N E min(q,X)+E rank(N,s,B).
```
Interpret the first formula as zero if A=0 (unless k=0), and base at T=1 as θ for k=1. At a supplied anchor 0, the exact full-recovery probability becomes F+(1−θ)F'/T: shift invariance makes all T conditional influences equal, and differentiation of independent Bernoulli weights sums those influences. The same identity holds for expected rank, then subtract 1 for the announced anchor. At T=9,p=3,k=4 (fresh degree-nine zone), θ=1/2: full rank iff each of three stride-three lanes contains ≥1 read and at least one lane ≥2. Hence F=79/128, anchored F=187/256. This is an exact site-erasure law, not only a worst-case distance guarantee.

Replay checked 77,248 banks against independent finite-field elimination, including every subset for (2,8),(3,9),(5,5) and 4,096 deterministic masks of (2,16) for each k:
```js
function rank(A,p){A=A.map(r=>r.slice());if(!A.length)return 0;let m=A.length,n=A[0].length,r=0;for(let j=0;j<n&&r<m;j++){let i=r;while(i<m&&!A[i][j])i++;if(i===m)continue;[A[r],A[i]]=[A[i],A[r]];let v=1;while(v*A[r][j]%p!==1)v++;A[r]=A[r].map(x=>x*v%p);for(let t=r+1;t<m;t++)if(A[t][j]){let z=A[t][j];A[t]=A[t].map((x,i)=>(x-z*A[r][i]+p*p)%p)}r++}return r}
function bin(n,k,p){let v=1;for(;n||k;n=Math.floor(n/p),k=Math.floor(k/p)){let a=n%p,b=k%p;if(b>a)return 0;let z=1;for(let i=1;i<=b;i++)z=z*(a-i+1)/i;v=v*z%p}return v}
function rec(T,k,R,p){if(!k||!R.length)return 0;if(T===1)return 1;let N=T/p,q=Math.floor(k/N),s=k%N,c=Array(N).fill(0);for(let i of R)c[i%N]++;return c.reduce((a,b)=>a+Math.min(q,b),0)+rec(N,s,c.flatMap((x,i)=>x>q?[i]:[]),p)}
let checks=0;
for(let [p,T] of [[2,8],[2,16],[3,9],[5,5]])for(let k=0;k<=T;k++)for(let m=0;m<Math.min(2**T,4096);m++){
let mask=T===16?((m*65521+12345)&65535):m,R=Array.from({length:T},(_,i)=>i).filter(i=>mask>>i&1);
if(rank(R.map(x=>Array.from({length:k},(_,j)=>bin(x,j,p))),p)!==rec(T,k,R,p))throw Error("rank");checks++}
console.log(checks)
```

Three historical lenses: [Lucas/Catalan local residues](https://github.com/eliottcassidy2000/math/commit/a67038bf27d23f2c65f3e8ef87e4ec8084c3d5e8), [second fresh ternary digit in 997](https://github.com/eliottcassidy2000/math/commit/0b533933b35e4c00b87fdfa3bfcad12170294271), [hidden period-four guard carrier](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2). The [peer factorial Smith exact adaptive read budget](https://github.com/eliottcassidy2000/math/commit/6c093554dd05e370313cc9a5c10b2e16e26bc8a5) similarly locates which named coordinates survive an observation map; this rank recursion gives the full arbitrary-subset answer, not simply total dimension. No claim on actual pi approximants.
