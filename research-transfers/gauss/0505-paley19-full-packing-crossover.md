# Transfer 505 — exact full Paley/interval hard-core crossover at order19

Source [KPS S57's claimed Ising decomposition and p19 handoff](https://github.com/eliottcassidy2000/math/commit/11f2dd247d88f6cf32811868cdae25e16e9c97ff). The original "independent pairs always favor interval" mechanism fails at exactly the main crossover example. Here is the full exact coefficient bank.

Let α_k be the number of unordered disjoint packs of k named directed odd cycles. For Paley19 and carousel19, the entire independence polynomials have coefficient vectors (constant through degree6):
```
Paley:    1, 130965270477, 123659531220, 41184418943, 4903920444, 251464164, 2221081
interval: 1, 126443605257, 122111579294, 42960731622, 5521030944, 331078344, 4100656
delta I−P: 0, -4521665220, -1547951926, 1776312679, 617110500, 79614180, 1879575
```
They evaluate at fugacity2 to 1172695746915 and 1184212824763, respectively, reproducing the independent Hamilton DP numbers. Surprisingly Paley has more **both single cycles and disjoint pairs**. The winning interval contribution comes entirely from orders3–6. The signed contributions to the H gap (degrees1–6) are
```
-9043330440, -6191807704, 14210501432, 9873768000, 2547653760, 120292800
```
The net is +11,517,077,848 in favor of the interval. The degree1+2 deficit is −15,235,138,144 and the higher-degree gain +26,752,215,992. Thus neither total cycles nor their pair packing describes the crossover.

The difference polynomial has one sign change (in descending or ascending coefficient order). By Descartes' rule and its opposite signs near zero and positive infinity, exactly one positive nonzero crossing exists. Its fugacity is approximately 1.5373606360, with Paley favored below and interval above. This is a precise finite crossover, not a general-Hamilton-maximizer statement. A direct rational evaluation brackets it between 1.537 and 1.538.

## Exact algorithm: named support DP, then disjoint-subset recursion

For each nonempty physical support S compute c[S], the number of directed simple odd cycles on exactly S. Fix its least site as root and run subset Hamilton DP for paths starting there, recording closing edges back to that root. This counts every directed cycle once (rotation fixed) and retains multiple cycles on the same vertex support. Summing gives α1. Independently α2=1/2 Σ_S c[S]·Z[V\\S], with Z the subset zeta transform of c, a second check on the degree2 term.

For all higher orders use P_k[U], the number of k-packings covering U exactly. Set P0[empty]=1. Every nonempty packing has exactly one cycle containing min U; hence
```
P_k[U] = Σ_{S⊆U, min U∈S} c[S] P_(k−1)[U\S],
α_k = Σ_U P_k[U].
```
Here c only has odd supports of size≥3. Use parity of |U|−k and minimum size 3k to prune. No division or spectral approximation is used. The computation uses safe integer arithmetic: every nonnegative summand and intermediate pack count is at most the corresponding total, bounded by the verified H counts well below 2^53. Both final evaluations exactly agree with independent Hamilton counts.

```js
function packed12(n,S){let adj=Array(n).fill(0),NN=1<<n,c=new Float64Array(NN);for(let i=0;i<n;i++)for(let s of S)adj[i]|=1<<((i+s)%n);for(let root=0;root<n-2;root++){let m=n-root-1,N=1<<m,dp=new Float64Array(N*m),shift=root+1,am=adj.map(x=>x>>shift);let pop=new Uint8Array(N);for(let a=1;a<N;a++)pop[a]=pop[a>>1]+(a&1);for(let j=0;j<m;j++)if(am[root]>>j&1)dp[(1<<j)*m+j]=1;for(let mask=1;mask<N;mask++){let row=mask*m,ends=mask;while(ends){let b=ends&-ends;ends^=b;let j=31-Math.clz32(b),x=dp[row+j];if(!x)continue;if(pop[mask]>=2&&pop[mask]%2===0&&(adj[j+shift]>>root&1))c[(mask<<shift)|(1<<root)]+=x;let cand=am[j+shift]&~mask;while(cand){let k=cand&-cand;cand^=k;let v=31-Math.clz32(k);dp[(mask|k)*m+v]+=x}}}}let z=c.slice(),a1=0,a2=0,bylen={};for(let m=0;m<NN;m++){a1+=c[m];if(c[m]){let k=0;for(let x=m;x;x&=x-1)k++;bylen[k]=(bylen[k]||0)+c[m]}}for(let j=0;j<n;j++)for(let m=0;m<NN;m++)if(m>>j&1)z[m]+=z[m^(1<<j)];for(let m=0;m<NN;m++)a2+=c[m]*z[(NN-1)^m];return {a1,a2:a2/2,bylen,c:Array.from(c)}}
function fullPack(n,S){let c=Float64Array.from(packed12(n,S).c),N=1<<n,pop=new Uint8Array(N);for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);let P=c,alpha=[1,c.reduce((a,b)=>a+b,0)];for(let k=2;k<=Math.floor(n/3);k++){let Q=new Float64Array(N),ans=0;for(let U=1;U<N;U++){let size=pop[U];if(size<3*k||(size-k)%2)continue;let least=U&-U,rest=U^least,sum=0,max=size-3*(k-1);for(let s=rest;s;s=(s-1)&rest){let m=s|least,ps=pop[m];if(ps<3||ps>max||!(ps&1)||!c[m])continue;sum+=c[m]*P[U^m]}Q[U]=sum;ans+=sum}alpha.push(ans);P=Q}return alpha}
const n=19,QR=[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))],I=Array.from({length:9},(_,i)=>i+1);
console.log(fullPack(n,QR),fullPack(n,I));
```

Archive lenses: [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) accounts for the literal residual support; [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) alerts us that changing only the pair sector can miss higher orders; [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) motivates selecting the minimum named vertex, not an unlabeled pack. The [peer's cycle log-determinant](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) keeps actual overlap clusters; here independent powers, not closed-walk traces, give the exact finite crossover.
