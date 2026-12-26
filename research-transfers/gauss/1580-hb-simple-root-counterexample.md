# Transfer 1580 — simple-root counterexample to the Hermite–Biehler interlacing lemma

Archive: https://github.com/eliottcassidy2000/math/commit/a1112605c7c80028afe724b96a97fb3762ec5ab1 (Oracle May 21 S1). Its sampled interlacing assertion is false even when both deletion polynomials are real-rooted and have simple roots. This is stronger than a counterexample derived solely from a non-real-rooted parent.

Let T have outgoing lists (vertices 0..8):
0: 1,2,3,4,7,8
1: 2,3,8
2: 4,6
3: 2,5,6
4: 1,3,6,7
5: 0,1,2,4,7
6: 0,1,5
7: 1,2,3,6,8
8: 2,3,4,5,6

The marked directed triangle is 5→7→8→5. Set I=independence polynomial of the conflict graph on all named odd directed cycles. A=I(Ω−C), B=I(Ω−N[C]), where C denotes that single named cycle. The exact polys (ascending coefficients) are
- I: 1,478,180,10
- A: 1,477,164,9
- B: 1,16,1.
T is strong (both reachability searches from 0 have size 9). A has positive cubic discriminant 2207518969, B discriminant 252; all roots are distinct and negative by positive coefficients. But A mod B = 148x−19, negative at BOTH roots of B. For a positive-leading cubic interlaced by a quadratic, its value at the smaller quadratic root must be nonnegative (the interval between the first and second cubic roots); contradiction. This is a literal failure with dA=dB+1.

Exact replay (JS, counts fit in safe integers; paths are rooted at their least site and never repeat a vertex):
```js
function analyze(n,arc){let N=1<<n,c=new Float64Array(N),pc=new Uint8Array(N);for(let i=1;i<N;i++)pc[i]=pc[i>>1]+(i&1);for(let r=0;r<n;r++){let dp=new Float64Array(N*n);dp[(1<<r)*n+r]=1;for(let s=1<<r;s<N;s++){if((s&((1<<r)-1))||!(s>>r&1))continue;for(let v=r;v<n;v++){let h=dp[s*n+v];if(!h)continue;if(pc[s]>=3&&pc[s]%2&&arc(v,r))c[s]+=h;for(let w=r+1;w<n;w++)if(!(s>>w&1)&&arc(v,w))dp[((s|1<<w)*n)+w]+=h}}}let f=Array.from({length:N},()=>[1,0,0,0]);for(let s=1;s<N;s++){let b=s&-s;f[s]=f[s^b].slice();for(let t=s;t;t=(t-1)&s)if((t&b)&&c[t])for(let k=1;k<=3;k++)f[s][k]+=c[t]*f[s^t][k-1]}return {c,f}}
const out=[[1,2,3,4,7,8],[2,3,8],[4,6],[2,5,6],[1,3,6,7],[0,1,2,4,7],[0,1,5],[1,2,3,6,8],[2,3,4,5,6]];
const {f}=analyze(9,(i,j)=>out[i].includes(j));
const P=f[511],B=f[511^416],A=P.map((x,k)=>x-(B[k-1]||0));
if(JSON.stringify([P,A,B])!==JSON.stringify([[1,478,180,10],[1,477,164,9],[1,16,1,0]]))throw Error("replay");
```
The pack DP branches on least remaining site being uncovered or lying in one named cycle; c[t] counts cycles on exactly support t. Thus the two finite count computations do not conflate cycles with supports. No unit-distance or TRRT proof follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bed47efb26f2d0613454c24c04c19b9e62ddbf0e — mac-mini-2026-07-20-S127: ATTRIBUTION CORRECTION — JC counterexample is Levent Alpoge's (THM-1300 fixed); dBvdE transport assessed as a corollary of his theorem, not novel as framed; THM-1370/1385 flagged probably-folklore; HYP-8240
- https://github.com/eliottcassidy2000/math/commit/9e08c8cd3b4a9d7bf75a73d27563a818f83e88ea — kind-pasteur-2026-10-26-S5: close-out letter
- https://github.com/eliottcassidy2000/math/commit/563cabad1036b31817cf76c34ebfbf357576e918 — opus-2026-03-20-S92z: devil's advocate — 5 challenges tested, 5 confirmed, 3 weakened, 4 rejected. φ(7)=6 trivially explained (p-1 symmetries). 42=conductor is poetry not theorem. Formal group is useful language not computational engine. Practical: FormalRank >98.5% accurate n≥8, optimal stopping at C(n,2)/4 comparisons
