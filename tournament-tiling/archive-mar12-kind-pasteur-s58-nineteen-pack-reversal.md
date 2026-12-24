# At 19 the carousel wins only in the combined three-or-more odd-cycle layer

[March 12 S58](https://github.com/eliottcassidy2000/math/commit/388d05231e0dfbcb3a27c1e86fcf8979403d616e) left the order-19 odd-cycle decomposition as a target. The first two coefficients can already distinguish the actual mechanism from the archive's pair-layer explanation.

| Board | H (exact) | Individual odd cycles α₁ | Unordered disjoint odd-cycle pairs α₂ |
|---|---:|---:|---:|
| Paley(19) | 1172695746915 | 130965270477 | 123659531220 |
| Carousel(19) | 1184212824763 | 126443605257 | 122111579294 |

The carousel loses not only the single-cycle layer but also the pair layer. Relative to Paley it loses 4,521,665,220 singles and 1,547,951,926 pairs. It wins H by 11,517,077,848, so the sum of its advantages from three or more cycles, with weights 2^j, is exactly **26,752,215,992**. This is stronger than the sign of H and does not identify each coefficient separately. The number in the S58 broadcast is not the exact H for the stated carousel; the replay below is explicitly on the two named boards and is not an exhaustive order-19 maximizer certificate.

The carousel wins the spanning odd-cycle layer (34,841,356,485 vs 34,358,763,933 Hamilton cycles) but loses each length 5,7,…,17 individually; both have 285 triangles. Even the spanning-cycle advantage cannot pay the net single-cycle deficit.

## Exact certificate

Fix the least vertex s of a cycle's support. Hamilton-path dynamic programming on the remaining vertices larger than s counts paths starting at s with given support and end. Add counts for ends that link back to s, storing c[U] by support U. This counts cycles once and covers every odd length. After a subset zeta transform `z[W]=sum_(U⊆W)c[U]`, the pair coefficient is

    α₂ = (1/2) Σ_U c[U] z[complement U].

The formula excludes all overlapping support by construction and divides by the two choices of which cycle is counted first. Use BigInt in weighted products; input counts use Float64 only with an exact-safe-integer check at every update. Likewise H uses ordinary subset/end dynamic programming separately, checking every integer intermediate; for these two boards the final sum is also below 2^53. The identity H=Σ_j2^jα_j follows from [Grinberg–Stanley's Rédei–Berge expansion](https://arxiv.org/abs/2307.05569).

```javascript
const support=(n,S)=>{const L=2**n,c=new Float64Array(L),A=Array.from({length:n},(_,i)=>S.reduce((s,a)=>s|1<<((i+a)%n),0)),bits=new Uint8Array(L);for(let m=1;m<L;m++)bits[m]=bits[m>>1]+(m&1);const bin=Array(n+1).fill(0n);for(let s=0;s<n-2;s++){let M=1<<(n-s-1),q=n-s-1,maskHi=(1<<q)-1;const D=new Float64Array(M*q);for(let j=0;j<q;j++)if(A[s]>>(s+1+j)&1)D[(1<<j)*q+j]=1;for(let m=1;m<M;m++){let W=(m<<(s+1))|(1<<s);for(let v=m;v;v&=v-1){let b=v&-v,j=31-Math.clz32(b),i=s+1+j,e=D[m*q+j];if(!e)continue;if(bits[m]%2===0&&(A[i]>>s&1)){c[W]+=e;if(!Number.isSafeInteger(c[W]))throw Error("overflow");}for(let next=(A[i]>>(s+1))&maskHi&~m;next;next&=next-1){let b=next&-next,k=31-Math.clz32(b);D[(m|b)*q+k]+=e;if(!Number.isSafeInteger(D[(m|b)*q+k]))throw Error("overflow");}}if(c[W])bin[bits[W]]+=BigInt(c[W]);}}
const z=c.slice();for(let b=1;b<L;b*=2)for(let m=0;m<L;m++)if(m&b){z[m]+=z[m^b];if(!Number.isSafeInteger(z[m]))throw Error("overflow");}let total=0n;for(let m=0;m<L;m++)if(c[m]&&z[L-1-m])total+=BigInt(c[m])*BigInt(z[L-1-m]);return [bin.map(String),String(z[L-1]),String(total/2n)];};
const H=(n,S)=>{const L=2**n,dp=new Float64Array(n*L),A=Array.from({length:n},(_,i)=>S.reduce((s,a)=>s|1<<((i+a)%n),0));for(let i=0;i<n;i++)dp[n*(1<<i)+i]=1;for(let mask=1;mask<L;mask++)for(let w=mask;w;w&=w-1){const v=31-Math.clz32(w&-w),e=dp[n*mask+v];if(e)for(let u=A[v]&~mask;u;u&=u-1){const b=u&-u,k=31-Math.clz32(b);{const i=n*(mask|b)+k;dp[i]+=e;if(!Number.isSafeInteger(dp[i]))throw Error('overflow');};}}return dp.slice(n*(L-1)).reduce((a,b)=>a+b,0);};
for(const steps of [
  Array.from({length:9},(_,i)=>(i+1)**2%19),
  Array.from({length:9},(_,i)=>i+1)
]) console.log(H(19,steps), support(19,steps));
```

Three archive roots: S36 support multiplicities, S57's exact five-cycle margin of 1,140, and S56's order-13 slot-by-slot crossover. At order 13 the carousel already gained in triples and quadruples; at order 19 the calculation shows those higher-order gains are necessary even against the Paley board.