# Transfer 2366 — exact all-height one-far extrema for every anchored width-15 core

Historical [Codex June21 S75](https://github.com/eliottcassidy2000/math/commit/cf5cd65962458ad1840225483b2dcbd4b29dba96) and [literal endpoint-period scout](https://github.com/eliottcassidy2000/math/blob/cf5cd65962458ad1840225483b2dcbd4b29dba96/04-computation/lrc14_onefar_endpoint_period_codex_s75.py). The source's remaining issue is non-consecutive bounded-base slack in the one-far branch. The following gives sharp extrema for **every** anchored core within [0,15], including nonprimitive rows, not only the consecutive-base binding rows.

## 1. Exact theorem
Let 0∈B⊂{0,...,15}, |B|=k−1, k=8,...,12, and f be any integer >15. The measure p0(B∪{f}) that the seven physical sector labels cover all seven sectors has exact maxima:
| k | sharp all-f maximum | unique maximizing (B; f) | cap_k |
|---:|---:|---|---:|
| 8 | 1609/5880 | 0,4,6,8,10,12,14; 16 | 2243/5880 |
| 9 | 2447/5880 | 0,2,4,6,8,10,12,14; 16 | 1979/4004 |
| 10 | 233/490 | 0,2,4,6,7,8,10,12,14; 18 | 55/91 |
| 11 | 6439/11760 | 0,1,2,3,4,5,6,7,8,9; 16 | 66/91 |
| 12 | 4167/6664 | 0,2,3,4,5,6,7,8,10,12,14; 17 | 6/7 |

These are all strictly below their corresponding archived caps. With a primitive filter gcd(B,f)=1, for k8 the sharper unique maximum is 391/1764 at B=(0,3,6,9,12,14,15), f=18; for k9 it is 1331/3570 at B=0..7, f=68. At k10..12 the displayed unique extremizers already are primitive. The first two extremizers are nonprimitive, deliberately included in the stated all-row bank. The theorem extends the preceding two-far width-14 result with an enlarged core and the separate sharp one-far case. It is not an unrestricted synchronized-wide or lonely-time theorem.

## 2. Exact one-port identity and adaptive cutoff
Let T_B(x) denote missing inner sectors. Adding one clock can complete only a depth-one miss or an already complete row. Set w_s(x)=1_{T_B(x)={s}} and
```
H1_B(f)=∫ Σ_s w_s(x) I_s(fx) dx.
p0(B∪{f})=p0(B)+H1_B(f).
Φ_B=p0(B)+p1(B)/7.
```
This is an equality, not a union upper bound. The same centered sector primitive from [2363](https://github.com/eliottcassidy2000/each-problem/commit/afbe04db29b777c0d8c76e78069b8dbc4af17437) yields
```
|p0(B∪{f})−Φ_B| ≤ 3 V_B/(49 f),
V_B=Σ_s Var(w_s).
```
Here w is a one-hot vector on depth-one cells and zero otherwise; endpoints are zero by the anchor and the slow core. Center the periodic primitive at ±3/49 and integrate by parts; V_B is the exact integer total variation of the named one-miss vector. The analytic bound is indifferent to f's residue or gcd.

For any proposed maximum M_k, provided Φ_B<M_k for every B, an exact finite certificate only needs the base-dependent cutoff
```
W_B=floor(3 V_B/[49(M_k−Φ_B)]).
```
Every integer f>W_B is strictly below M_k. The threshold includes possible equality when its argument is an integer, so exhaustive equality classification is valid. No assumption that every B shares the same endpoint period, or that the upper bound itself is close, is needed.

## 3. Exact finite replay and equality
Use D=7·lcm(1,...,15)=2522520, giving 504 common core cells. Integrating one sector exactly uses the integer primitive G_f(a,s)=D floor(fa/D)+clamp(7fa−7D floor(fa/D)−sD,0,D); for cell [a/D,b/D], its length in sector s is [G_f(b,s)−G_f(a,s)]/(7fD). The actual miss word is constant on each slow cell. Accumulate the already-complete mass plus the appropriate primitive differences on depth-one cells. For the adaptive certificate, if the one-port variation is zero then W_B=0, and the plateau is already strictly below the maximum.

First a uniform f16..150 scan over 25,883 cores proposed the five maxima (3,494,205 finite reads). The centered tail with f≥151 already proves every cap; for sharp extrema at k10..12, its crude upper bound can slightly exceed the proposed maximum. Rather than scan all further f, use the above exact per-base cutoff. All 25,883 plateau gaps Φ_B<M_k verified strictly, and every f within its own cutoff tested:
| k | core count | active cores (cutoff≥16) | largest cutoff | exact finite f reads | equality count |
|---:|---:|---:|---:|---:|---:|
| 8 | 5005 | 3784 | 73 | 22562 | 1 |
| 9 | 6435 | 6063 | 126 | 45945 | 1 |
| 10 | 6435 | 6434 | 174 | 94421 | 1 |
| 11 | 5005 | 5005 | 218 | 102323 | 1 |
| 12 | 3003 | 3003 | 151 | 72058 | 1 |

The adaptive certificate uses only 337,309 exact port reads. All five maxima are attained uniquely by their specified rows, with no larger value. Independent direct full E wall sweeps reproduce the five extrema exactly, and the cutoff proof was independently audited.

For the primitive-only maxima in k8 and k9, start from the exact consecutive lower witnesses 32/147 and 1331/3570, respectively. As each base is processed, use the current established lower bound in the same cutoff (all plateau gaps remain positive), test only gcd(B,f)=1, and improve the witness whenever a larger exact fraction occurs. Every earlier discarded tail is strictly below the final lower bound, since the latter can only increase. The two scans have respectively 51,929 and 70,329 finite reads, largest cutoffs 267 and 639, and one equality each as stated above. The new k8 primitive witness also checks by direct wall sweep (1955/8820). It is not consecutive: this is a concrete correction to any assumption that consecutive is sharp on the whole width-15 primitive bank.

## 4. Consecutive endpoint-period compression and minimal period
For each fixed core B, the endpoint numerator Γ_B(f)=f[p0(B∪{f})−Φ_B] is a finite signed sum of the same centered periodic sector primitives evaluated at f times rational endpoints of depth-one miss arcs. Thus its period divides the lcm of **only the relevant endpoints** after merging neighboring intervals of the same missing sector and cancelling interior seams. The original S75 period used all base endpoints. One can check minimality by evaluating Γ over any such candidate period L and testing every positive divisor d of L for circular period d. This is exact: the integer translations preserving a periodic sequence form a subgroup of Z containing LZ, so its fundamental positive period divides L.

For the five consecutive cores the merged endpoints already recover the archived periods, and the actual numerator has no smaller period. Independent merged-seam replay certifies:
| final k | fundamental period | max Γ | best f≥15 | max Δ=p0−Φ |
|---:|---:|---:|---:|---:|
| 8 | 420 | 1/1 | 21 | 31/1470 |
| 9 | 2940 | 43/49 | 68 | 1877/174930 |
| 10 | 5880 | 1007/980 | 22 | 739/45276 |
| 11 | 17640 | 1289/980 | 16 | 4021/246960 |
| 12 | 17640 | 2034/1715 | 71 | 23911/2191770 |

On a residue with positive Γ, the earliest admissible f maximizes Γ/f, with negative Γ unable to exceed the plateau. The positive best rows therefore follow from one exact period. This is a separate all-height single-consecutive-core result (here f≥15; all winners exceed 15). It establishes that a tiny residue table cannot replace the actual signed endpoint phases even on the consecutive core. It also corrects the potential confusion between a period and a provably least period.

## 5. Bounded replay for sharp arbitrary-core result
Integer ticks are safe (D=2522520); BigInt comparisons and cutoff divisions are exact. The following self-contained verification checks the candidate maxima directly with the adaptive test only, so it does not require the initial exploratory scan or any external tools.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function pop(a){let c=0;for(;a;a&=a-1)c++;return c}const D=2522520;let cuts=new Set([0,D]);for(let e=1;e<=15;e++)for(let j=0;j<=7*e;j++)cuts.add(D*j/(7*e));let U=[...cuts].sort((a,b)=>a-b);let cells=[];for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],u=a+b,m=Array.from({length:16},(_,e)=>1<<(Math.floor(7*e*u/(2*D))%7));cells.push([a,b,m])}function* comb(n,k,B=[],i=1){if(k===0){yield [0,...B];return}for(let j=i;j<=n-k+1;j++)yield*comb(n,k-1,[...B,j],j+1)}
const maxima=[[77309232,282522240],[117573456,282522240],[151134984,317837520],[154690536,282522240],[187702515,300179880]];function fc(f,x,s){let q=Math.floor(f*x/D),r=7*f*x-7*D*q;return D*q+Math.max(0,Math.min(D,r-s*D))}function check(){let out=[];for(let n=7;n<=11;n++){let [p,q]=maxima[n-7],reads=0,active=0,cut=0,eq=[],bases=0,minGap=null;for(let B of comb(15,n-1)){bases++;let m0=0,m1=0,TV=0,prev=0,L=[];for(let[a,b,m]of cells){let mask=0;for(let e of B)mask|=m[e];let T=127^mask,t=pop(T),w=t===1?T:0;TV+=pop(prev^w);prev=w;if(t===0)m0+=b-a;if(t===1){m1+=b-a;L.push([a,b,31-Math.clz32(T)])}}let gn=BigInt(p)*7n*BigInt(D)-BigInt(q)*BigInt(7*m0+m1),gd=BigInt(q)*7n*BigInt(D);if(gn<=0n)throw Error("plateau");let ratioN=3n*BigInt(TV)*gd,ratioD=49n*gn,w=Number(ratioN/ratioD);cut=Math.max(cut,w);if(w>=16)active++;for(let f=16;f<=w;f++){let sum=0;for(let[a,b,s]of L)sum+=fc(f,b,s)-fc(f,a,s);let num=7*f*m0+sum,den=7*f*D,c=BigInt(num)*BigInt(q)-BigInt(den)*BigInt(p);if(c>0n)throw Error("upper exceeded");if(c===0n)eq.push({B,f});reads++}}out.push({n,bases,reads,active,cut,eq})}return out}
const R=check();
if(R.reduce((s,a)=>s+a.bases,0)!==25883)throw Error("core count");
if(R.reduce((s,a)=>s+a.reads,0)!==337309)throw Error("read count");
if(R.some(a=>a.eq.length!==1))throw Error("equality");
```

The primitive refinement is a separate replay, using the same base-grid code. Run the following in a fresh scope to avoid identifier collisions with the preceding checker.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function pop(a){let c=0;for(;a;a&=a-1)c++;return c}const D=2522520;let cuts=new Set([0,D]);for(let e=1;e<=15;e++)for(let j=0;j<=7*e;j++)cuts.add(D*j/(7*e));let U=[...cuts].sort((a,b)=>a-b);let cells=[];for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],u=a+b,m=Array.from({length:16},(_,e)=>1<<(Math.floor(7*e*u/(2*D))%7));cells.push([a,b,m])}function* comb(n,k,B=[],i=1){if(k===0){yield [0,...B];return}for(let j=i;j<=n-k+1;j++)yield*comb(n,k-1,[...B,j],j+1)}
function fc(f,x,s){let q=Math.floor(f*x/D),r=7*f*x-7*D*q;return D*q+Math.max(0,Math.min(D,r-s*D))}function check(){let R=[];for(let n=7;n<=8;n++){let [p,q]=n===7?[32,147]:[1331,3570],eq=[],cut=0,reads=0,bases=0;for(let B of comb(15,n-1)){bases++;let m0=0,m1=0,TV=0,prev=0,L=[];let gb=B.reduce(gcd,0);for(let[a,b,m]of cells){let mask=0;for(let e of B)mask|=m[e];let T=127^mask,t=pop(T),w=t===1?T:0;TV+=pop(prev^w);prev=w;if(t===0)m0+=b-a;if(t===1){m1+=b-a;L.push([a,b,31-Math.clz32(T)])}}let gn=BigInt(p)*7n*BigInt(D)-BigInt(q)*BigInt(7*m0+m1),gd=BigInt(q)*7n*BigInt(D);if(gn<=0n)throw Error("plateau");let w=Number((3n*BigInt(TV)*gd)/(49n*gn));cut=Math.max(cut,w);for(let f=16;f<=w;f++){if(gcd(gb,f)!==1)continue;let sum=0;for(let[a,b,s]of L)sum+=fc(f,b,s)-fc(f,a,s);let num=7*f*m0+sum,den=7*f*D,c=BigInt(num)*BigInt(q)-BigInt(den)*BigInt(p);if(c>0n){p=num;q=den;eq=[]}if(c>=0n)eq.push({B,f});reads++}}R.push({n,p,q,eq,bases,cut,reads})}return R}
const P=check();if(P.some(a=>a.eq.length!==1))throw Error("primitive equality");
```
Source-scope guardrail: the sector-cover cap does not directly imply a positive lonely-measure lower bound. Cores of width>15 or major wide configurations with multiple far clocks not covered by [2363](https://github.com/eliottcassidy2000/each-problem/commit/afbe04db29b777c0d8c76e78069b8dbc4af17437) are not concluded.
