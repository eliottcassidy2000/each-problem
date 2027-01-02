# KPS S29: exact all-short-part floor and affine gap-center lift at V≥198

## Source correction

Read [S29 actual source receipt](https://github.com/eliottcassidy2000/math/commit/04489ebd006259948f960010e50cd035289b51f7), the [floor script](https://github.com/eliottcassidy2000/math/blob/04489ebd006259948f960010e50cd035289b51f7/04-computation/lrc_rhoglob_floor_kpswf10.py), [large-k script](https://github.com/eliottcassidy2000/math/blob/04489ebd006259948f960010e50cd035289b51f7/04-computation/lrc_rhoglob_largek2_kpswf10.py), [free-anchor script](https://github.com/eliottcassidy2000/math/blob/04489ebd006259948f960010e50cd035289b51f7/04-computation/lrc_rhostar_freeanchor_kpswf10.py), and [reconcile script](https://github.com/eliottcassidy2000/math/blob/04489ebd006259948f960010e50cd035289b51f7/04-computation/lrc_rhostar_reconcile_kpswf10.py), together with their actual result files. The distinction between the >2/7 criterion and >1/7 global-gap target is important. But the first and reconcile scripts reuse the ±2/7 crossing grid even when the threshold is 1/7: this is not a valid exact integration grid for the new indicator. In its reported k=9 minimizer E={0,…,8}, P={1,6,7,13}, the incorrect grid reproduces 419/1092 exactly, while the correct grid gives **2507/6370**. The later large-k scripts correct the crossing grid, but shortlist P. The following theorem removes the slot shortlist, extends all k=7..13 to the same spread bound 16, and supplies a constructive finite-height transfer independent of any unproved global compactness floor.

## 1. Exact full-bank minima

For E⊆{0,…,16}, 0∈E, |E|=k∈{7,…,13}, and P⊆{1,…,13}, |P|=13−k, define
rho(E,P)=meas{t∈[0,1): all ||pt||>1/14 (p∈P), maxgap({et}:e∈E)>1/7}.
The strict P condition changes no measure from ≥. The following are the exact minima over **all 41,622,126** marked pairs, including nonprimitive or nonadmissible shapes. Thus they also bound any admissible subfamily.

|k|#pairs|min rho|one minimizing P (E=0,…,k−1)|
|--:|--:|--:|--|
|7|13741728|3029/10780|1,5,7,8,9,11|
|8|14723280|8152/24255|1,4,5,9,11|
|9|9202050|143/420|1,10,11,12|
|10|3271840|19/49|1,11,12|
|11|624624|3193/8820|1,12|
|12|56784|10358/24255|1|
|13|1820|477/1078|empty|

Completeness proof for the computation: all pairwise offset collisions have denominators dividing d≤16; all circular separation crossings of 1/7 lie at t=(7m±1)/(7d). The P threshold endpoints have form (14m+1)/(14p) or (14m+13)/(14p), p≤13. Take their common partition with D=14lcm(1,…,16)=10090080 integer units, 398 cells. At an interior midpoint, for each offset i calculate the set N_i of other offsets lying in its clockwise interval of length 1/7. Then a gap strictly greater than 1/7 exists iff some i∈E has E∩N_i=∅. This is a literal constant mask test on each cell. No continuous optimization or rounding decisions remain.

Let u(E) be the pure good-gap mass and g(P) the P-safe mass. We accumulate u on the E-mask bank and obtain all g simultaneously from the safe mask histogram by superset zeta transform. The inequality rho≥u+g−1 excludes the bulk of pairs. Start each k with the exact minima over every P on a pure-minimizing E; then sort E and P by their u,g. Only pairs with u+g−1 strictly below the current best can improve it. The exact cell intersection checks after those initial 4096 exact seeds number 173 total (0,46,68,18,41,0,0 by k); skipping equality cannot miss a smaller value. All arithmetic uses integer cell lengths.

## 2. Forty actual windows, and a finite-height theorem

More than a mass floor is available. In the very same 398-cell partition, retain only cells of length at least 1/182 (55440 grid units). There are exactly 40. For **every** marked pair (E,P), at least one of these forty cells satisfies both masks. Count pure-good and P-good cells separately. If their sum exceeds 40, the intersection is forced. Test the remaining 38 pairs literally by bitset intersection. They all pass. This long-cell register is sharp among global grid-cell lengths: at the next larger cutoff 57200/D=1/(176.4), only 34 cells remain, and E={0,…,6}, P={1,2,3,7,8,11} has no qualifying cell. This is a sharpness statement about this particular universally shared partition, not about the longest true good interval of the shape.

**Finite-height theorem.** For every such (E,P) and integer V≥198, the actual runner bank S=P∪{V−e:e∈E} has a strictly lonely time at threshold 1/14. In particular this is not just a positive limiting two-phase density.

Proof: choose a qualifying open cell J=(l,r) of length ≥1/182. Circular phase order is constant in J and all 1/7 crossings are already partition endpoints. Pick one pair of consecutive selected phases with clockwise gap strictly >1/7 throughout J; use a continuous affine lift of its midpoint y(t). This midpoint is of the form ((e_i+e_j)/2)t+c, where c is a half-integer, and is at circular distance >1/14 from every phase et. (The two endpoints are distinct offsets, and the arc contains no other phase.) The slope of Vt−y(t) is V−(e_i+e_j)/2≥V−15.5≥182.5. On J its image has length strictly >1. Hence it contains an integer in its interior, and there is t∈J with Vt≡y(t) mod1. Then all ||(V−e)t||>1/14 and all ||pt||>1/14. This is the actual finite synchronization, not an independent fast-clock choice or the larger >2/7 anchor criterion.

The crude mass-to-cell argument alone would give V≥1433, using 398 cells and global min rho=3029/10780. The actual long-cell chart improves that to 198. The remaining restricted small-V bank and unbounded offset spreads are not covered by this theorem. It also does not treat k<7 (where >1/7 gaps are automatic but P can be much denser). No unrestricted LRC proof is claimed.

## 3. Reproducible exact replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,W=16,D=14*Array.from({length:W},(_,i)=>i+1).reduce(lcm,1),N=1<<W,M=1<<13;
let cuts=new Set([0,D]);for(let e=1;e<=W;e++)for(let j=0;j<e;j++){for(let r of [0,1,6])cuts.add((7*j+r)*(D/(7*e)));if(e<=13)for(let r of [1,13])cuts.add((14*j+r)*(D/(14*e)));}let X=[...cuts].sort((a,b)=>a-b),U=new Float64Array(N),G=new Float64Array(M),pop=new Uint8Array(N);for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);
let E=Array.from({length:14},()=>[]),P=Array.from({length:14},()=>[]),ens=[];for(let a=0;a<N;a++){let k=pop[a]+1;if(k>=7&&k<=13){E[k].push(a);ens.push(a)}}for(let p=0;p<M;p++){let k=13-pop[p];if(k>=7&&k<=13)P[k].push(p)}
const bits=Array.from({length:W+1},(_,i)=>1<<i);let gpCells=[],nbCells=[];
for(let i=0;i+1<X.length;i++){let m=X[i]+X[i+1],w=X[i+1]-X[i],ph=bits.map((_,e)=>(e*m)%(2*D));let nb=ph.map((x,e)=>ph.reduce((a,y,j)=>{let d=(y-x+2*D)%(2*D);return a|((j!==e&&7*d<=2*D)?bits[j]:0)},0));let safe=0;for(let p=1;p<=13;p++)if(14*Math.min(ph[p],2*D-ph[p])>=2*D)safe|=1<<(p-1);G[safe]+=w;gpCells.push(safe);nbCells.push(nb);for(let a of ens){let e=2*a+1,x=e;while(x){let b=x&-x,j=31-Math.clz32(b);if((e&nb[j])===0){U[a]+=w;break}x^=b;}}}
for(let bit=0;bit<13;bit++)for(let a=0;a<M;a++)if(!(a>>bit&1))G[a]+=G[a|1<<bit];
function exact(A,P){let v=0,e=2*A+1;for(let i=0;i<gpCells.length;i++){if((P&gpCells[i])!==P)continue;let x=e;while(x){let b=x&-x,j=31-Math.clz32(b);if((e&nbCells[i][j])===0){v+=X[i+1]-X[i];break}x^=b}}return v}
let pairs=0,stats={};for(let k=7;k<=13;k++){let ep=E[k],pp=P[k];ep.sort((a,b)=>U[a]-U[b]);pp.sort((a,b)=>G[a]-G[b]);let best=D,ba=0,bp=0,checks=0;for(let p of pp){let v=exact(ep[0],p);if(v<best){best=v;ba=ep[0];bp=p}}for(let a of ep){if(U[a]+G[pp[0]]-D>=best)break;for(let p of pp){if(U[a]+G[p]-D>=best)break;let v=exact(a,p);checks++;if(v<best){best=v;ba=a;bp=p}}}let d=gcd(best,D);stats[k]={min:[best/d,D/d],E:ba,P:bp,checks,all:ep.length*pp.length};pairs+=ep.length*pp.length;}console.log({D,cells:X.length-1,pairs,stats});
let C=new Uint8Array(N),H=new Uint8Array(M),eL=new Uint32Array(N),eH=new Uint32Array(N),pL=new Uint32Array(M),pH=new Uint32Array(M),cells=X.slice(1).map((r,i)=>[r-X[i],i]).sort((a,b)=>b[0]-a[0]);let used=0;
for(let j=0;j<cells.length;){let w=cells[j][0];while(j<cells.length&&cells[j][0]===w){let i=cells[j++][1],bit=1<<(used%32),ea=used<32?eL:eH,pa=used<32?pL:pH;used++;for(let a of ens){let e=2*a+1,x=e;while(x){let b=x&-x,u=31-Math.clz32(b);if((e&nbCells[i][u])===0){C[a]++;ea[a]|=bit;break}x^=b}}let safe=gpCells[i],s=safe;while(true){H[s]++;pa[s]|=bit;if(!s)break;s=(s-1)&safe}}
let fails=[],checks=0;for(let k=7;k<=13;k++){P[k].sort((a,b)=>H[a]-H[b]);let failure=null;for(let a of E[k]){if(C[a]+H[P[k][0]]>used)continue;for(let p of P[k]){if(C[a]+H[p]>used)break;checks++;if(!(eL[a]&pL[p])&&!(eH[a]&pH[p])){failure=[a,p];break}}if(failure)break}if(failure)fails.push([k,...failure]);}console.log({w,used,checks,fails});if(!fails.length){if(w!==55440||used!==40)throw Error("threshold");break}}
```

The long-cell proof reuses at most 40 bits per shape; no approximate floating set comparison. All integer products in the mask geometry are below 2^53. To verify the source grid error independently, repeat the exact midpoint loop on the smaller shape's own grids, once with ±2/7 and once with ±1/7, keeping the threshold fixed at 1/7.

## Crosswalk and scope

Actual [cross-fold seam card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) emphasizes the common phase address. The missing register here is a gap midpoint moving affinely with the very same slow time, and equality Vt≡y(t) is the explicit seam rather than a separate fast choice. Three actual random archive passages: [L53970–53980](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53970-L53980) factored carry-first frontier; [L49464–49474](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49464-L49474) packet balance may not survive physical lifting; [L37440–37450](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37440-L37450) a hidden-tail mark persists after ordinary closure. [Erdős S80](https://github.com/eliottcassidy2000/each-problem/commit/6c86172f47a953d95d11f6bd4d4a0c374044417b) proves the exact interval tariff for a single phase; the affine center instead preserves simultaneous common-clock compatibility for the complete slow-fast cluster. Neither proof transfers to arbitrary offsets without a new covering register.
