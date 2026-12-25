# Pass 451 — Kind Pasteur S55: cyclotomic NDR tournaments do not maximize Hamilton paths

The [S55 archive](https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6) asks whether the cyclotomic nearly-doubly-regular family CT_q maximizes H. This fails at the first nontrivial order 13, and fails asymptotically as well. The archived Betti implementation correction is valid, but equal constraint ranks do not imply equal boundary ranks.

## Finite exact comparison

Use [Satake's definition and Theorems 1–2](https://arxiv.org/html/2502.12090v2): when q≡5 mod8, the connection set is the union of quartic classes 0 and 1, and the tournament is NDR iff q=s²+4. We use the converse orientation (which preserves all Hamilton path counts); at q=13 the set obtained with primitive root 2 is {1,2,3,5,6,9}. At order5, CT_5 and the cyclic interval give 15. At order13 CT_13 has 3,703,011 Hamilton paths; the cyclic interval {1,2,3,4,5,6} has 3,711,175, exceeding it by 8,164. Thus CT_13 cannot be a global maximizer.

There are 64 skew sets on Z/13. Their exact count histogram is:
|H|sets|
|---:|---:|
|3,669,497|12|
|3,683,797|12|
|3,703,011|4|
|3,704,857|12|
|3,707,483|12|
|3,711,175|12|

The twelve maximizing sets are the nonzero scalar multiples of {1,…,6}. This is a complete **circulant** census at 13, not a census of all tournaments. The exact subset DP initializes one path on every singleton and extends an endpoint along each outgoing arc into an unvisited site; all intermediate counts are integers bounded by 13!, so the floating point representation is exact. Order29 is not enumerated here.

## Asymptotic separation via primary theorem

Write n=q, d=(n−1)/2, A adjacency, D=A/d, B=D−J_n (J_n has entries 1/n). Regularity gives doubly stochastic D. Satake's spectrum for CT_q gives ||B||op=O(n^−1/2): a Cayley matrix on the abelian additive group is normal, so the eigenvalue bound controls the singular norm. Also tr B=−1 and tr B²=−1 because there are no loops or two-cycles. ||B||F²=n/d−1→1.

Apply [Divoux–Wang, Proposition 5.1 and the weighted-apex argument of Section 10](https://arxiv.org/html/2610.23755v1). Their hypotheses hold: entries of D are O(1/n) and spectral norm of B is bounded below one. The cycle asymptotic factor is det(I−B)/sqrt(det(I−BᵀB)). Expand the log determinants: the traces of higher powers of B have total o(1), since ||B||F is bounded and ||B||op→0. Hence log det(I−B)=−tr B−tr B²/2+o(1)=3/2+o(1), and log sqrt(det(I−BᵀB))=−||B||F²/2+o(1)=−1/2+o(1). The factor tends to e².

Their weighted-apex reduction gives path(D)=(1+o(1))n² cyc(D). Undo the regular scaling A=dD and normalize by n!/2^(n−1). The resulting Hamilton path ratio tends to e because the degree factor (1−1/n)^(n−1) tends to e^−1. By the same paper's Theorem 1.4 and Section 10, the cyclic interval family has normalized limit cosh(1)/cos(1)>e. Thus for every sufficiently large order satisfying Satake's hypothesis, the cyclic interval beats CT_q. This does not establish infinitely many qualifying q; the infinite-prime assertion is conditional on Hardy–Littlewood F. This is a deduction from the cited preprints, not a new unrestricted extremal theorem.

## Betti implementation identity

If N_m counts allowed p-paths, M_m is their complete raw boundary, and F_m its forbidden-row restriction, then
beta_m = N_m − rank M_m − rank M_(m+1) + rank F_(m+1).
Indeed dim Omega_m=N_m−rank F_m, and rank d_m=rank M_m−rank F_m. The two F_m terms cancel. This works in each translation-character bank independently: one can obtain d_m ranks from complete/raw and forbidden ranks without explicitly storing a dense nullspace. It does not justify dropping forbidden rows, and the rank certificate remains field-specific unless integer pivots or another exact proof are available. The archive's T_11 claim that all positive homology is at the trivial character is not the earlier full calculation; the [peer's integral distinct-path result](https://github.com/eliottcassidy2000/each-problem/commit/9337133243effd9e8c01084e79f413bbc41719a0) now gives H5=Z^5,H6=Z^15, whereas their character distribution and the standard regular convention must be kept separate.

## Replay
68 skew sets at q=5,13.
```js
function count(n,S){let O=Array.from({length:n},(_,i)=>S.reduce((b,s)=>b|(1<<((i+s)%n)),0)),d=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<(1<<n);m++)for(let x=m;x;x&=x-1){let i=31-Math.clz32(x&-x),v=d[m*n+i];if(!v)continue;for(let y=O[i]&~m;y;y&=y-1){let j=31-Math.clz32(y&-y);d[(m|(1<<j))*n+j]+=v}}let z=0;for(let i=0;i<n;i++)z+=d[((1<<n)-1)*n+i];return z}
function cyclo(n){let B=[];for(let g=2;g<n;g++){let x=1,S=[];do{S.push(x);x=x*g%n}while(x!==1);if(S.length===n-1){B=S.filter((_,i)=>i%4<2);break}}return B}
function scan(n){let H={},best=0,sets=[],c=cyclo(n);for(let b=0;b<1<<((n-1)/2);b++){let S=Array.from({length:(n-1)/2},(_,i)=>b>>i&1?n-i-1:i+1),h=count(n,S);H[h]=(H[h]||0)+1;if(h>best){best=h;sets=[]}if(h===best)sets.push(S)}return {n,c,ct:count(n,c),interval:count(n,Array.from({length:(n-1)/2},(_,i)=>i+1)),best,sets,H}}
JSON.stringify([scan(5),scan(13)])
```

Archive lenses: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), and [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) distinguish extremality of one count from another. The [previous regular spectral determinant](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) is the conceptual bridge, while the finite q13 count is independent of the asymptotic theorem. 
