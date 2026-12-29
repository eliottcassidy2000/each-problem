# Phase-localized six-defect certificate for the first Farey candidate

For the first candidate 012 equal-clock positive cycle, h=72057431991, K=114208327604, M=2^71. The [prior descent bank](https://github.com/eliottcassidy2000/each-problem/commit/185789f11d9913f22f2db12906d03bdeb98cd927) gave μ<1.286M; [Euler’s shared-minimum pruning](https://github.com/eliottcassidy2000/each-problem/commit/3da268671d4c8d8e9ced6a756dbfb131aa5aaf1a) motivates a complementary sharp phase-cell projection. We now certify at least **six high-octave sites in every 48-site low-start window** and hence at least 1/8 of the whole candidate cycle, improving μ<1.272M. Not a full cycle exclusion.

## Phase-specific integer bank
For a low start, φ=log₂(x₀/μ)∈[0,1). The rational mechanical thresholds −iK/h mod1 for i=0,...,47 are separated by >0.016 (exact residues). The cumulative phase error over the whole candidate is <2.386×10⁻¹¹, as in the [prior phase certificate](https://github.com/eliottcassidy2000/each-problem/commit/755e03072dd2eb3d133a37f05f78af2f3f6fee46). Therefore every feasible floor tape is the ordinary mechanical tape of one cell (a,b), and its true φ lies in [a−10⁻⁹,b+10⁻⁹] intersect [0,1): at most one nonzero threshold can cross the error band, so at a crossing choose the adjacent cell giving the actual floor. This preserves the cell identity, not only its tape.

Thus intersect every dyadic seed progression with [M·2^(max(0,a−10⁻⁹)), 1.286M·2^(min(1,b+10⁻⁹))]. Use conservative fixed-point exponential bounds with scale 10^15, ln2 bracket [0.693147180559,0.693147180560] (e.g. atanh(1/3) positive series), and 20 Taylor terms, rounding every operation outward. The omitted series for exponent ≤1 is <2/21! <2×10⁻¹⁵, so the additional two units in the upper bound suffice. Extend the earlier exact valuation recurrence. At a singleton leaf simulate its actual odd orbit to below M. Deduplicate only within each phase cell, freeing memory between cells. The count is seed-cell pairs, not claimed globally distinct. The descent cap 4096 never binds.

Exact replay output:
```json
{"L":48,"d":5,"nodes":63419544,"leaves":5769003,"pruned":1783831,"tested":5769003,"descended":3847418,"nonunit":1921585,"maxSteps":230,"unresolved":[]}
```
All 3,847,418 unit seed-cell pairs descend below M in ≤230 odd steps; other seed-cell pairs are multiples of three, impossible on a positive accelerated cycle.

```js
function scan(L,d){const K=114208327604n,h=72057431991n,M=1n<<71n,B=Array.from({length:L},(_,i)=>3n**BigInt(i));let th=Array.from({length:L},(_,i)=>(h-(K*BigInt(i)%h))%h).sort((a,b)=>a<b?-1:1);let tapes=[];const S=10n**15n, eps=1000000n;function pow2bound(f,upper){let q=(f*(upper?693147180560n:693147180559n))/(10n**12n)+(upper?1n:0n),term=S,sum=S;for(let j=1n;j<=20n;j++){let den=S*j;term=(term*q+(upper?den-1n:0n))/den;sum+=term}return sum+(upper?2n:0n);}let LO,HI;for(let j=0;j<th.length;j++){let a=th[j]+(th[j+1]??h),f=Array.from({length:L},(_,i)=>Number((a+2n*K*BigInt(i))/(2n*h)));let lo=th[j]*S/h-eps,hi=(th[j+1]??h)*S/h+eps+1n;lo=lo<0n?0n:lo;hi=hi>S?S:hi;tapes.push({t:f.slice(1).map((v,i)=>v-f[i]),lo:M*pow2bound(lo,false)/S,hi:1286n*M*pow2bound(hi,true)/(1000n*S)})}
let inv=Array.from({length:L-1},(_,i)=>Array.from({length:d+3},(_,k)=>{let mod=1<<k,v=Number((3n*B[i])%BigInt(mod));for(let a=1;a<mod;a+=2)if(v*a%mod===1)return a;return 0}));
let nodes=0,leaves=0,pruned=0,seen=new Set,found=null,best=L;
let descended=0,unresolved=[],nonunit=0,maxSteps=0;
function actual(sim){let x=sim;if(x%3n===0n){nonunit++;return;}for(let i=1;i<=4096;i++){x=3n*x+1n;while(!(x&1n))x>>=1n;if(x<M){descended++;if(i>maxSteps)maxSteps=i;return;}}unresolved.push(String(sim))}
function dfs(t,i,z,c,r,E,x){nodes++;let mod=2n*E;let seed=r>=LO?r:r+((LO-r+mod-1n)/mod)*mod;if(seed>HI){pruned++;return}if(seed+mod>HI){let key=String(seed);if(!seen.has(key)){seen.add(key);actual(seed)}leaves++;return}if(i===L-1){for(let s=seed;s<=HI;s+=mod){if(!seen.has(String(s))){seen.add(String(s));actual(s)}}return}
let a=t[i];for(let nz=0;nz<=z+a-1;nz++){let nc=c+(nz>0?1:0);if(nc>d)continue;let k=z+a-nz;let MM=1<<k,bb=BigInt(MM),T=(3n*x+1n)/2n,need=((BigInt(MM/2)-T)%bb+bb)%bb,shift=Number(need)*inv[i][k]%MM;
let rr=r+2n*E*BigInt(shift),EE=E*bb,xx=(3n*(x+2n*B[i]*BigInt(shift))+1n)/bb;dfs(t,i+1,nz,nc,rr,EE,xx)}}
let total=0;for(let {t,lo,hi} of tapes){LO=lo;HI=hi;seen.clear();dfs(t,0,0,0,1n,1n,1n);total+=seen.size}
return{L,d,nodes,leaves,pruned,tested:total,descended,nonunit,maxSteps,unresolved}}
let r=scan(48,5);
if(r.tested!==5769003||r.descended!==3847418||r.nonunit!==1921585||r.maxSteps!==230||r.unresolved.length) throw Error(JSON.stringify(r));
```

## Stronger all-window packing and weighted reciprocal loss
General lemma: in a cyclic binary word with high sites and at least one low site, if every L-site low-start window contains at least d high sites, the high fraction is at least d/L (L at most cycle length, as here). List positive cyclic gaps g_i between successive highs. If g_i≥2, the low site immediately after that high has d highs within the next L sites, so g_i+...+g_{i+d−1}≤L. If g_i=1, shift the d-gap window right until a gap≥2 begins it; each shift removes a 1 and adds ≥1, so its sum cannot decrease. If the first d gaps are all 1 the original sum is d≤L directly. Consequently every d-gap sum is ≤L and cyclic summation proves dN≤LH, stronger than the previous low-start-only averaging. Here d=6,L=48.

The rational logphase visits every h-grid point three times, up to phase error <δ=2.386×10⁻¹¹; it was previously proved that the total unpenalized mean is ≤0.72135. A high site loses at least (1/2)2^(−fractional phase). For any subset of relative size ≥1/8, the minimum possible loss places those sites at the largest phases. On the exact equally spaced phase grid the lower sum differs from integral by at most 2/h; the perturbed phase grid comparison costs at most 2δ+2/h (only phases within δ of the wrap can change by more than O(δ), and the grid has ≤2δ+2/h fraction there). Hence it suffices to subtract the integral loss (2^(1/8)−1)/(4 ln2) minus 10⁻⁸. The previously established necessary mean >0.54174 μ/M gives
  μ/M < (0.72135 − (2^(1/8)−1)/(4 ln2) +10⁻⁸)/0.54174 < 1.272.
Even the unweighted loss of 1/32 gives μ<1.274M. No unrestricted Collatz conclusion.

Historical mechanism parallels: [Farey-76 exact superlevel intervals](https://github.com/eliottcassidy2000/math/commit/931aa2542c9a30075953d76ff69bcdaed83448fd) retain each interval's physical endpoints; [rational-ray coupled fibers](https://github.com/eliottcassidy2000/math/commit/7d54158471983a9343b38cee3f748ae5c06be307) retain a shared phase before merging; [translation-sensitive Schur-triple read](https://github.com/eliottcassidy2000/math/commit/477657f5903e53cd67924906f1f47556e5a26c66) separates named positions from an invariant aggregate. The transport here is a finite exact seed compiler and a gap packing argument, not a conclusion about Lonely Runner.
