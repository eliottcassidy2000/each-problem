# Pass 455 — Kind Pasteur S57: complete Paley19/interval19 packing polynomials and exact crossing

The [S57 archive](https://github.com/eliottcassidy2000/math/commit/11f2dd247d88f6cf32811868cdae25e16e9c97ff) asks for the full alpha_j decomposition at order19, and attributes the Hamilton crossover to all higher independent-packing coefficients favoring the interval. It also asserts unwrapped trace alternation, which is corrected by the [wrap theorem](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97). Here the actual length-unrefined packing polynomial is computed exactly, with a correction to the proposed mechanism.

Let Q_T(z)=sum z^r over collections of r mutually vertex-disjoint directed odd cycles. At q=19:

| r | Paley | cyclic interval | Paley−interval |
|--:|--:|--:|--:|
|0|1|1|0|
|1|130965270477|126443605257|4521665220|
|2|123659531220|122111579294|1547951926|
|3|41184418943|42960731622|−1776312679|
|4|4903920444|5521030944|−617110500|
|5|251464164|331078344|−79614180|
|6|2221081|4100656|−1879575|

In particular Paley **also wins the second packing coefficient** at n=19. It is the coefficients from three onward that win for the interval. Q_P(2)=1,172,695,746,915 and Q_I(2)=1,184,212,824,763, reproducing the archived independent Hamilton numbers; the gap is 11,517,077,848.

After dividing Q_P−Q_I by z its nonzero coefficients change sign exactly once; by Descartes and the end behavior there is exactly one positive crossing. The rational bracket 1.537360<z*<1.537361 follows by exact integer substitution, with numerator signs +6041455517877784450922004480000000 and −3457453001049618609798717150189575, respectively, at denominator 10^6. Thus Paley wins this pair below z*, the interval above z*. Compare q=7 crossing exactly3, q=11 crossing about2.607905632 (see [four-phase result](https://github.com/eliottcassidy2000/each-problem/commit/a8093f76b16bdbb135c305184ed3db4c1a7e987c)), and q=13 CT-versus-interval crossing 1.917945. These finite comparisons do not prove monotonicity, an all-circulant maximizing rule at 19, or a universal phase limit.

## Exact rotation-compressed computation

For a subset U of the cyclic group, its translate orbit has a canonical representative equal to the smallest integer bit mask among cyclic rotations. Every nonempty canonical representative contains vertex0, since rotating a mask with bit0=0 right by one strictly decreases its integer value. For a canonical U, compute c(U), the number of actual directed odd cycles with support exactly U, via a single Held–Karp DP from root0, followed by a return edge to root0. Every cycle on U has exactly one such anchored reading, so no rotational multiplicity is lost. For arbitrary U, c(U)=c(canonical U).

Likewise the complete packing polynomial Q(U,z) depends only on the translate orbit. For nonempty canonical U and named root a=0 use the exact identity
Q(U,z)=Q(U\{a},z)+z sum_{W⊂U,a∈W} c(W) Q(U\W,z),
with Q(empty)=1, the sum including W=U. Either the named site is uncovered, or it belongs to exactly one cycle in the collection. Replace both W and the residual U\W by their canonical translates when looking up counts. There is no independence assumption, and although both are separately canonicalized, their original disjointness has already been enforced by the actual set difference. Canonical masks of smaller subsets are strictly smaller as integers, so an increasing-representative loop evaluates the recurrence.

At prime order19, all nonempty proper subset orbits have size19; the polynomial register has exactly (2^19−2)/19+2=27,596 states rather than 524,288 masks. Root path DP also uses masks containing root0. Integer arithmetic is exact in this range: the counts are nonnegative, and the number of paths in any fixed subset is bounded by the total Hamilton paths (insert outside vertices one at a time while preserving the original subsequence, giving an injection). A packing coefficient on a subset is bounded by the corresponding full-board coefficient (leave outside vertices unused), and the prior exact full H bound with Q(2)=H makes all these counts <2^53. No intermediate evaluation subtracts large numbers. The program additionally reproduces the known order13 carousel polynomial and its independent H count. A BigInt version would be required once the relevant count bound exceeds exact IEEE integer precision.

## Replay
```js
function packCyclic(n,S){let N=1<<n,F=N-1,K=Math.floor(n/3),O=Array.from({length:n},(_,i)=>S.reduce((b,s)=>b|(1<<((i+s)%n)),0)),pc=new Uint8Array(N),canon=new Uint32Array(N),id=new Int32Array(N).fill(-1),reps=[0];id[0]=0;for(let m=1;m<N;m++){pc[m]=pc[m>>1]+(m&1);let a=m,b=m;for(let j=1;j<n;j++){a=((a<<1)&F)|(a>>(n-1));if(a<b)b=a}canon[m]=b;if(b===m){id[m]=reps.length;reps.push(m)}}for(let m=1;m<N;m++)id[m]=id[canon[m]];
let d=new Float64Array((N>>1)*n),cyc=new Float64Array(reps.length);d[0]=1;for(let m=1;m<N;m+=2){let base=(m>>1)*n;for(let x=m;x;x&=x-1){let i=31-Math.clz32(x&-x),v=d[base+i];if(!v)continue;if(m===canon[m]&&pc[m]>=3&&(pc[m]&1)&&(O[i]&1))cyc[id[m]]+=v;for(let y=O[i]&~m;y;y&=y-1){let j=31-Math.clz32(y&-y);d[((m|(1<<j))>>1)*n+j]+=v}}}
let Q=new Float64Array(reps.length*(K+1));Q[0]=1;for(let l=1;l<reps.length;l++){let m=reps[l],r=l*(K+1),bit=m&-m,u=id[m^bit]*(K+1);for(let k=0;k<=Math.floor(pc[m]/3);k++)Q[r+k]=Q[u+k];for(let x=m;x;x=(x-1)&m){if(!(x&bit))continue;let c=cyc[id[x]];if(!c)continue;let kmax=Math.floor(pc[m^x]/3),a=id[m^x]*(K+1);for(let k=0;k<=kmax;k++)Q[r+k+1]+=c*Q[a+k]}}
let P=Array.from(Q.slice(id[F]*(K+1),(id[F]+1)*(K+1)));return {n,S,reps:reps.length,P,H:P.reduce((s,v,i)=>s+v*2**i,0)}}
let out=[packCyclic(13,[1,2,3,4,5,6]),packCyclic(19,Array.from({length:9},(_,i)=>i+1)),packCyclic(19,[...new Set(Array.from({length:18},(_,i)=>(i+1)**2%19))])];JSON.stringify(out)
```

Three archive lenses: [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [failed absolute OCF tail](https://github.com/eliottcassidy2000/math/commit/b009e265cffed6648b318671e02b3baa4742b67c), and [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) motivate computing the entire coefficient ledger rather than extrapolating from its first two entries. The [peer's affine gain quotient](https://github.com/eliottcassidy2000/each-problem/commit/2c217b0fe35cebb4013e5e80bd1e1d64e7c95889) likewise preserves physical cycle closure: here the quotient is used only after named support disjointness. No infinite prime chain or unrestricted maximizing conjecture follows.
