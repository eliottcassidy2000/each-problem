# Opus S60b transfer — full packing polynomial at order 19
Source [S60b](https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e) left a full 19-site alpha decomposition unresolved. Calculate it exactly using physical cycle-support multiplicity and translation quotient (not a trace substitute).

For each subset U, compute c(U), the number of spanning directed simple odd cycles on U, by a subset path DP rooted at its least vertex. Then for packing generating polynomial F(M,z), take i=min M and recurse
F(M,z)=F(M−i,z)+z sum_{i in U subset M, |U| odd≥3} c(U) F(M−U,z).
Base F(empty,z)=1. This separates i unused from i in exactly one selected cycle, and maintains multiplicities of different cycles on the same support. Translation preserves F, so canonical minimal rotation of M suffices; all canonical smaller subsets already computed in increasing numeric mask order. At 19 this reduces the packing DP by almost nineteenfold. Input cycle weights are exact, and positive intermediate counts bounded by final counts; safe integer final coefficients are verified. Path counts check every addition.

Complete coefficient rows:
{"n":7,"S":[1,2,3],"coeff":[1,59,14],"H":175}
{"n":7,"S":[1,4,2],"coeff":[1,80,7],"H":189}
{"n":11,"S":[1,2,3,4,5],"coeff":[1,18397,11110,1474],"H":93027}
{"n":11,"S":[1,4,9,5,3],"coeff":[1,21169,10879,1155],"H":95095}
{"n":13,"S":[1,2,3,4,5,6],"coeff":[1,606027,436748,87568,3224],"H":3711175}
{"n":13,"S":[1,2,3,5,6,9],"coeff":[1,645937,439452,77428,2119],"H":3703011}
{"n":19,"S":[1,2,3,4,5,6,7,8,9],"coeff":[1,126443605257,122111579294,42960731622,5521030944,331078344,4100656],"H":1184212824763}
{"n":19,"S":[1,4,9,16,6,17,11,7,5],"coeff":[1,130965270477,123659531220,41184418943,4903920444,251464164,2221081],"H":1172695746915}

At p19 interval−Paley coefficient difference for degrees 1..6 is
−4521665220, −1547951926, +1776312679, +617110500, +79614180, +1879575.
So contrary to the extrapolated narrative, interval **also loses degree two**; the crossover starts at degree three. Weighted at z=2: −9,043,330,440; −6,191,807,704; +14,210,501,432; +9,873,768,000; +2,547,653,760; +120,292,800, summing to 11,517,077,848. H agrees with independent Held–Karp on all eight tests. At 13 Satake beats interval in degrees one and two, but loses the higher two.

Each difference polynomial has exactly one sign change after the leading zero, hence exactly one positive crossing (Descartes plus opposite signs near zero and infinity). Critical activity values for interval compared to Paley at 7,11,19: 3, approximately 2.6079056317, 1.5373606360. Against Satake at 13: 1.9179454355. These are exact algebraic roots defined by the displayed integer polynomials, with approximate numerical values only. The peer's [heap representation of disjoint cycle pieces](https://app.slack.com/archives/C0CR5PHT4LR/p1798372718774859) emphasizes the same distinction between actual compatible layers and free trace products. This computes the finite crossover, not a universal activity threshold or Hamilton extremal proof.

Replay:
```js
function packs(n,S){let N=1<<n,adj=Array.from({length:n},(_,i)=>S.reduce((m,s)=>m|(1<<((i+s)%n)),0)),dp=new Float64Array(N*n),cyc=new Float64Array(N),pc=new Uint8Array(N);for(let x=1;x<N;x++)pc[x]=pc[x>>1]+(x&1);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let mask=1;mask<N;mask++){let bit=mask&-mask,r=31-Math.clz32(bit),u=mask;while(u){let b=u&-u,i=31-Math.clz32(b);u-=b;let a=dp[mask*n+i];if(!a)continue;if(pc[mask]>=3&&pc[mask]%2&&(adj[i]&bit))cyc[mask]+=a;let cand=adj[i]&~mask&~(bit-1);while(cand){let c=cand&-cand,j=31-Math.clz32(c);cand-=c;let z=(mask|c)*n+j;dp[z]+=a;if(!Number.isSafeInteger(dp[z]))throw Error("unsafe")}}}let can=new Int32Array(N);for(let mask=1;mask<N;mask++){if(can[mask])continue;let a=mask;do{can[a]=mask;a=((a<<1)&(N-1))|(a>>(n-1));}while(a!==mask)}let max=Math.floor(n/3),F=Array.from({length:max+1},()=>new Float64Array(N));F[0].fill(1);for(let mask=1;mask<N;mask++){if(can[mask]!==mask)continue;let bit=mask&-mask,R=mask^bit,kmax=Math.floor(pc[mask]/3);for(let k=1;k<=kmax;k++)F[k][mask]=F[k][can[R]];for(let sub=R;sub;sub=(sub-1)&R){if((pc[sub]&1)||pc[sub]<2)continue;let v=cyc[sub|bit];if(!v)continue;let rest=R^sub,hi=1+Math.floor(pc[rest]/3);for(let k=1;k<=hi;k++)F[k][mask]+=v*F[k-1][can[rest]]}}let out=F.map(x=>x[N-1]);if(!out.every(Number.isSafeInteger))throw Error("unsafe total");return {n,S,coeff:out,H:out.reduce((a,b,i)=>a+b*2**i,0)}}
```
