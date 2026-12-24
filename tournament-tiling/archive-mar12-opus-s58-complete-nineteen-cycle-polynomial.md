# Full order-19 odd-packing polynomial and the exact positive crossover

[Opus March 12 S58](https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4) gives the correct H values for the Paley/carousel comparison (unlike the abbreviated Kind-Pasteur broadcast). The new calculation completes the higher-degree ledger from the [Kind-Pasteur S58 follow-up](archive-mar12-kind-pasteur-s58-nineteen-pack-reversal.md).

| Degree j | Paley(19) | Carousel(19) | Carousel minus Paley |
|---:|---:|---:|---:|
| 0 | 1 | 1 | 0 |
| 1 | 130965270477 | 126443605257 | -4521665220 |
| 2 | 123659531220 | 122111579294 | -1547951926 |
| 3 | 41184418943 | 42960731622 | 1776312679 |
| 4 | 4903920444 | 5521030944 | 617110500 |
| 5 | 251464164 | 331078344 | 79614180 |
| 6 | 2221081 | 4100656 | 1879575 |

The difference has two negative nonconstant low coefficients and four positive high coefficients. By Descartes it has just one positive zero after dividing out z. More explicitly, dividing by z² gives a strictly increasing function on z>0: its only negative z-dependent term is −4521665220/z. The switch is at z=1.5373606360159… (bounded by 1.537 and 1.538 by direct exact substitution). Every pack size 3–6 already favors the carousel. This is an exact finite crossover between two boards, not a proof of global extremality, or of a limiting threshold as n grows. Direct Hamilton DP at z=2 independently confirms both sums.

## Exact subset computation without enumerating all cycles as paths

First compute c[U], the number of directed odd cycles whose support is exactly U. For each least allowed vertex, a subset/end path DP counts paths rooted there, closing to it only at odd support size. This is the support DP in the linked Kind-Pasteur S58 note. Track set sizes and keep the allowed path counts exact with an integer safety check.

For a subset W let D_j(W) be the coefficient of z^j in its collection polynomial. Compute D_1 for every W by a subset zeta transform. For j≥2 use the least bit v of W:

    D_j(W) = D_j(W−v) + Σ_(v∈U⊆W) c[U] D_(j−1)(W−U).

The recurrence distinguishes whether the marked vertex is unused or belongs to a unique chosen cycle. Since cycles need at least three vertices, ignore coefficient rows beyond floor(|W|/3). No kernel or approximate root fit enters this count. All numbers in the packing DP are nonnegative integer terms bounded by H of the full board by the [odd-cycle expansion](https://arxiv.org/abs/2307.05569): every collection on W is also a collection on the full set. The exact-safe-integer Hamilton DP establishes that bound independently for both named boards (well below 2^53).

```javascript
const support=(n,S)=>{const L=2**n,c=new Float64Array(L),A=Array.from({length:n},(_,i)=>S.reduce((s,a)=>s|1<<((i+a)%n),0)),bits=new Uint8Array(L);for(let m=1;m<L;m++)bits[m]=bits[m>>1]+(m&1);const bin=Array(n+1).fill(0n);for(let s=0;s<n-2;s++){let M=1<<(n-s-1),q=n-s-1,maskHi=(1<<q)-1;const D=new Float64Array(M*q);for(let j=0;j<q;j++)if(A[s]>>(s+1+j)&1)D[(1<<j)*q+j]=1;for(let m=1;m<M;m++){let W=(m<<(s+1))|(1<<s);for(let v=m;v;v&=v-1){let b=v&-v,j=31-Math.clz32(b),i=s+1+j,e=D[m*q+j];if(!e)continue;if(bits[m]%2===0&&(A[i]>>s&1)){c[W]+=e;if(!Number.isSafeInteger(c[W]))throw Error("overflow");}for(let next=(A[i]>>(s+1))&maskHi&~m;next;next&=next-1){let b=next&-next,k=31-Math.clz32(b);D[(m|b)*q+k]+=e;if(!Number.isSafeInteger(D[(m|b)*q+k]))throw Error("overflow");}}if(c[W])bin[bits[W]]+=BigInt(c[W]);}}
return [c,bits];};
const packing=(c,bits)=>{const L=c.length,D=Array.from({length:7},()=>new Float64Array(L)),z=c.slice();for(let b=1;b<L;b*=2)for(let m=0;m<L;m++)if(m&b)z[m]+=z[m^b];D[1]=z;
for(let W=1;W<L;W++){if(bits[W]<6)continue;let v=W&-W,X=W^v;for(let j=2;j<=bits[W]/3;j++)D[j][W]=D[j][X];for(let U=X;U;U=(U-1)&X){let a=c[U|v];if(!a)continue;let b=W^(U|v);for(let j=2;j<=bits[b]/3+1;j++)D[j][W]+=a*D[j-1][b];}}
return [1,...D.slice(1).map(x=>x[L-1])];};
for(const S of [
  Array.from({length:9},(_,i)=>(i+1)**2%19),
  Array.from({length:9},(_,i)=>i+1)
]) console.log(packing(...support(19,S)));
```

Three archive roots: S36's support-multiplicity retrieval, S59's co-occurrence microcosm, and the order-13 fugacity comparison. The named support recurrence answers exactly which coefficients pay the crossover without substituting a trace or a spectral moment.