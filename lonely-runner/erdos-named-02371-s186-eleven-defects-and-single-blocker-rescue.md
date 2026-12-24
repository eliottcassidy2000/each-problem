# S186 — Eleven Farey defects closed; singleton blocker local repair is sparse

Named rotation 2371; [source S186](https://github.com/eliottcassidy2000/math/commit/e0231951079d85e3283f890323b2ae92b8fa20ba), HYP-3022/LTI-169, asks for exact blocker-deck lemmas coupled to barcode/normal-fan supports. We sharpen both the physical completion search and the distinction between a minimum blocker and a genuine unique obstacle.

**Computer-assisted theorem:** all 13-distinct-speed rows with eleven defective Farey denominator pairs at threshold 1/14 have a strict safe time, with no assumed speed bound. Combined with [S184 ten-shell proof](https://github.com/eliottcassidy2000/each-problem/commit/ad01b1fc92274ed631616014f530e3d44e1b0c7f), any non-AP/GW closed cover requires ≥12 defective pairs and ≥**82 physical arcs**, 58 mandatory centers plus 24 repairs. This is not unrestricted LRC14.

## 1. Competing gap menus, invariant set state

The all-bad-vertex inventory, actual minima and prefix validation are S183–S184. At each state W, with r<7 free speeds, every positive uncovered interval I of length L has its own finite necessary menu

    C_I = {z not in W: compatible with the named minima and bad edges,
                    ∫_I 1[||zt||≤1/14] dt ≥ L/r}.

A true covering completion must contain at least one member of EVERY C_I. By the periodic-primitive bound, for r≥2 each member satisfies z≤6r/[7(7−r)L]; for r=1 use z≤1/(7L). Select the smallest computed menu from the four longest actual gaps, rejecting if empty. A secondary menu scan may stop once it is larger than the incumbent; it is then not used. The primary largest-gap menu is exhaustive. This does not assume the menus independent. Enumerate all possible z in the selected menu, subtract its actual closed arcs from the prior gap list, and recursively repeat. At r=1 intersect the candidate with every gap by exact interval subtraction rather than searching unrelated pair crossings. Every completion is preserved by the existential menu rule. Identical W (within one fixed m,F inventory) can occur in different insertion orders; its actual residual gap list and allowable future speeds coincide, so memoization is exact.

For any unknown minimum we keep the best upper bound supplied by W∪{z}. If some required bad edge becomes good even at its two upper bounds, reject immediately: badness is monotone in the two minima multipliers. A full row is checked against all actual divisor minima and exact F. A partial closed cover, overly large entrance cap or r≥7 branch is retained unresolved, not silently pruned.

| k defective pairs | admissible U | inventory count | completion nodes | memo hits | empty menus | final-phase rejects | max derived entrance | hits | unresolved |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|10|255|2084|282229|19290|73518|148475|260|0|0|
|11|347|3037|861092|58921|200134|532961|292|0|0|
Eleven-defect known/free counts at r=0..5: 27,188,762,1099,797,164. No r≥6 needed (maximum r=5). Ten-shell control matches earlier complete closure while reducing nodes from 815720 to 282229. Eleven-shell maximum derived entrance 292, initial forced speeds ≤156. Endpoints have denominators ≤4088, reduced gap denominator ≤4088², and products <4088⁴<2^53. Integer mass comparison uses BigInt.

## 2. Exact singleton blocker lemma

For a decoy at t, keep three distinct decks:
- A_min = speeds attaining minimum distance (the source's actual blockers).
- A_< = all speeds with distance strictly below threshold.
- A_≤ = all speeds with distance at or below threshold.

A_min singleton is insufficient even to identify the only strict blocker; A_< singleton may leave boundary blockers. Only A_≤={c} ensures t lies in the strict-safe component of all other speeds.

Write h=1/14, and if A_≤={c}, the component containing t in the c-deleted row is (L,R), where for every v≠c, k_v=floor(vt),

    L=max_v (k_v+h)/v, R=min_v (k_v+1−h)/v.

Let k be the nearest integer to ct; c's containing closed danger arc is [l,r]=[(k−h)/c,(k+h)/c]. The original row has a strict-safe point inside this SAME component iff L<l or r<R. More exactly the repaired pieces are (L,min(R,l)) and (max(L,r),R), discarding empty pieces. Equality is not rescue (strictness). This is a complete local criterion, not a statement about other components or global maxima.

The source S186 counts pair/lane incidences, not distinct rational times. We independently reproduce the 8889 named and 48037 atlas incidences, and separate actual time support.

| bank | distinct decoy times | pair-lane records | singleton minimum | only strict blocker | only closed blocker | repaired same component | repair records |
|---|---:|---:|---:|---:|---:|---:|---:|
|10 named rows|3781|8889|3482|2317|2258|241|439|
|69 one-swaps (drops 10,12,13; adds14..36)|13418|48037|11386|8461|8118|1763|5495|
Named singleton-min incidences 6275, singleton strict 5072, singleton closed 5001. Among 2258 singleton-closed times, 107 left-rescue, 138 right-rescue, 4 both, 2017 neither. Thus only 241 actually repair the same component; 439 corresponding pair-lane incidences. On atlas, 831 left, 933 right, 1 both, 6355 neither.

Explicit hostile examples:
- GW row {1..11,13,24}, t=1/29: minimum deck {1}, strict blocker deck {1,2}.
- Same GW row, t=1/28: strict blocker {1} but closed deck {1,2}.
- AP13, t=1/7: sole closed blocker c=7; deleted component (15/112,27/182) fits wholly inside [13/98,15/98]; no local rescue.
- K33 row {1..11,13,36}, t=5/12: c=36; deleted component (29/70,41/98); c danger [209/504,211/504]. A genuine left rescue exists, none to the right.

## 3. Uniformly bounded local rescues along arbitrary fast tails

Extend [S185 fixed-core decoy quasipolynomial](https://github.com/eliottcassidy2000/each-problem/commit/676c4f1b19ec4980a3005e6d54ec543a0d9e3f69). For any fixed positive integer core A, m=|A|, w>max A, the number of singleton-closed decoy times which repair their same component is **bounded independently of w**, although total decoy count can grow linearly.

Proof: separate core-core source times (a fixed finite bank) from source pairs (a,w). In a good tail-source pair the tail cannot be the blocker, so c∈A. The c-deleted component containing t lies inside one open safe cell of speed w, of length (1−2h)/w. If it can escape c's danger arc, t is within distance <(1−2h)/w of one of c's 2c circle boundaries, on the interior side. In each corresponding one-sided interval the tail-source grid spacing is 1/(w±a); as w±a≤w+max A<2w, at most two grid points fit. Thus for each c and each of 2m tail lanes, at most 4c candidate times. Add at most 1+Σ_{a<b∈A}(floor((a+b)/2)+floor((b−a)/2)) core-core grid times. The uniform bound is the latter plus 8m Σ_c c. This deliberately coarse bound is finite for every fixed core and has no w dependence. No claim that rare local repairs imply full existence or cover.

Sample exact tail rows (removed r from 1..13, add w):
|removed r|w|decoy times|unique closed|local repairs|
|---:|---:|---:|---:|---:|
|6|36|333|194|21|
|6|100|982|571|15|
|6|200|1993|1199|52|
|6|500|5078|3132|44|
|6|1000|10129|6278|41|
|6|5000|50922|31711|34|
|12|36|334|192|8|
|12|100|987|590|26|
|12|200|1972|1192|36|
|12|500|5021|3104|42|
|12|1000|10105|6308|42|
|12|5000|50673|31717|33|
|13|36|315|189|69|
|13|100|943|585|84|
|13|200|1934|1245|92|
|13|500|4897|3208|96|
|13|1000|9814|6463|80|
|13|5000|49355|32618|96|
For r=12,w=5000, 50673 decoy times, 31717 unique-closed times, but just 33 local repairs. This gives a specific quantitative mechanism behind the source's intuition that raw counts are bookkeeping: genuine local exit candidates are sparse, even on infinite height rays.

## 4. Exact completion replay (standalone JS)

```javascript

const N=14,gcd=(a,b)=>b?gcd(b,a%b):a,E=[];for(let b=1;b<14;b++)for(let d=b+1;d<14;d++)if(b+d>=14&&gcd(b,d)==1)E.push([b,d]);
const inc=Array.from({length:14},()=>[]);for(let j=0;j<E.length;j++){let[b,d]=E[j];inc[b].push([d,j]);inc[d].push([b,j]);}
const bad=(m,b,d)=>d*m[d]+b*m[b]<14*m[b]*m[d];
const compare=(x,y)=>{let n=x[0]*y[1]-y[0]*x[1];if(!Number.isSafeInteger(n))throw Error("unsafe");return n};
function subtract(G,z){let out=[];for(let [l,h] of G){let lo=Math.ceil((14*z*l[0]-l[1])/(14*l[1])),hi=Math.floor((14*z*h[0]+h[1])/(14*h[1]));let a=l;for(let k=lo;k<=hi;k++){let b=[14*k-1,14*z],c=[14*k+1,14*z];if(compare(b,h)>=0)break;if(compare(b,a)>0)out.push([a,b]);if(compare(c,a)>0)a=c;if(compare(a,h)>=0)break;}if(compare(a,h)<0)out.push([a,h]);}return out;}
function gap(G){let L=[0,1],X=[[],[]];for(let [l,h]of G){let x=[h[0]*l[1]-l[0]*h[1],h[1]*l[1]],g=gcd(...x);x=x.map(t=>t/g);if(compare(x,L)>0){L=x;X=[l,h];}}return [L,X];}
function calc(k){let stats={k,patterns:0,raw:0,unboundPatterns:0,rawUnbound:0,inventories:0,unboundInv:0,nodes:0,bound:0,hits:[],unresolved:[],free:{},unboundFree:{}};let F=0,seen=new Set();statInit();function statInit(){stats.memo=0;stats.deadMenu=0;stats.tested=0;stats.phaseReject=0;stats.maxR=0;}
function complete(m,W,r,G){stats.nodes++;let key=W.join(',');if(seen.has(key)){stats.memo++;return;}seen.add(key);stats.maxR=Math.max(stats.maxR,r);let A=Array(14).fill(0);for(let b=1;b<14;b++){let w=W.find(v=>v%b===0);A[b]=m[b]||(w?w/b:0);}for(let j=0;j<E.length;j++){let[b,d]=E[j];if((F&(1<<j))&&A[b]&&A[d]&&!bad(A,b,d))return;}if(!r){if(A.slice(1).some(x=>!x))return;for(let q of [14,17,19,23,29,31,37,41,43,47,53]){for(let a=1;a*2<=q;a++){if(W.every(v=>{let x=(v*a)%q;return 14*Math.min(x,q-x)>q;}))return;}}}if(!G){G=[[[0,1],[1,1]]];for(let z of W)G=subtract(G,z);}let [L,X]=gap(G);if(L[0]===0){if(r){stats.unresolved.push({reason:'partial-cover',m:[...m],W,r,F});return;}let a=Array(14).fill(0);for(let b=1;b<14;b++){let w=W.find(z=>!(z%b));if(!w)return;a[b]=w/b;}let actual=E.reduce((q,[b,d],i)=>bad(a,b,d)?q|(1<<i):q,0);if(actual===F)stats.hits.push({W,a,F});return;}if(!r)return;if(r>=7){stats.unresolved.push({reason:'r>=7',m:[...m],W,r,F});return;}

// All gaps are obligations. Select a smallest exact named candidate menu.
// For r=1, cover every gap, not just the largest.
function allowed(z){if(W.includes(z))return false;for(let b=1;b<14;b++)if(m[b]&&z%b===0&&z<b*m[b])return false;if(r===1&&A.slice(1).some((x,i)=>!x&&z%(i+1)))return false;let B=[...A];for(let b=1;b<14;b++)if(z%b===0&&(!B[b]||z/b<B[b]))B[b]=z/b;for(let j=0;j<E.length;j++){let[b,d]=E[j];if((F&(1<<j))&&B[b]&&B[d]&&!bad(B,b,d))return false;}return true;}
function intervalLen([l,h]){let x=[h[0]*l[1]-l[0]*h[1],h[1]*l[1]],g=gcd(...x);return x.map(t=>t/g);}
function menu(X,L,stop){let num=r===1?L[1]:6*r*L[1],den=r===1?7*L[0]:7*(7-r)*L[0];if(!Number.isSafeInteger(num)||!Number.isSafeInteger(den))throw Error('unsafe bound');let lim=Math.floor(num/den);while((lim+1)*den<=num)lim++;while(lim*den>num)lim--;stats.bound=Math.max(stats.bound,lim);if(lim>10000)return null;
let C=[];for(let z=1;z<=lim;z++){if(!allowed(z))continue;let [l,h]=X;function J(p){let [a,b]=p,v=z*a,k=Math.floor(v/b),t=v-k*b;return [2*k*b+Math.min(14*t,b)+Math.max(0,14*t-13*b),14*b];}let [hn,hd]=J(h),[ln,ld]=J(l);let coverNum=BigInt(hn)*BigInt(ld)-BigInt(ln)*BigInt(hd);if(BigInt(r)*coverNum*BigInt(L[1])<BigInt(z)*BigInt(L[0])*BigInt(hd)*BigInt(ld))continue;C.push(z);if(C.length>stop)return undefined;}return C;}
let choices=menu(X,L,Infinity);if(choices===null){stats.unresolved.push({reason:'limit',m:[...m],W,r,F});return;}if(!choices.length){stats.deadMenu++;return;}
if(r===1){for(let z of choices){stats.tested++;let H=subtract(G,z);if(H.length){stats.phaseReject++;continue;}complete(m,[...W,z].sort((a,b)=>a-b),0,H);}return;}
let ranked=G.map(X=>({X,L:intervalLen(X)})).sort((a,b)=>compare(b.L,a.L));for(let o of ranked.slice(1,4)){let C=menu(o.X,o.L,choices.length);if(C&&C.length<choices.length)choices=C;if(!choices.length){stats.deadMenu++;return;}}
for(let z of choices){stats.tested++;complete(m,[...W,z].sort((a,b)=>a-b),r-1,subtract(G,z));}}


const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
for(let U=0;U<8192;U++){let unknown=b=>!!(U&(1<<(b-1)));let force=0;for(let j=0;j<E.length;j++){let[b,d]=E[j];if(unknown(b)||unknown(d))force|=1<<j;}if(pop(force)>k)continue;
let cap=Array(14).fill(0),ok=true;for(let b=1;b<14;b++)if(!unknown(b)){let C=0;for(let[d,j]of inc[b])if(!unknown(d))C=Math.max(C,Math.floor(d/(14-b)));if(!C){ok=false;break;}cap[b]=C;}if(!ok)continue;stats.patterns++;if(U)stats.unboundPatterns++;
let m=Array(14).fill(0);function rec(b,F0){if(pop(F0)>k)return;if(b===14){if(pop(F0)!==k)return;for(let d=1;d<14;d++)if(!unknown(d)&&!inc[d].some(([e,j])=>!(F0&(1<<j))))return;stats.raw++;if(U)stats.rawUnbound++;F=F0;let W=[...new Set(m.slice(1).map((x,i)=>x*(i+1)).filter(Boolean))].sort((a,b)=>a-b);for(let i=1;i<14;i++)if(m[i]&&W.find(z=>z%i===0)!==i*m[i])return;stats.inventories++;if(U)stats.unboundInv++;seen.clear();let r=13-W.length;stats.free[r]=(stats.free[r]||0)+1;if(U)stats.unboundFree[r]=(stats.unboundFree[r]||0)+1;complete(m,W,r);return;}
if(!cap[b])return rec(b+1,F0);for(let x=1;x<=cap[b];x++){m[b]=x;let mask=F0;for(let[d,j]of inc[b])if(d<b&&m[d]&&bad(m,b,d))mask|=1<<j;rec(b+1,mask);}m[b]=0;}
rec(1,force);}
return stats;}


for(const k of [10,11]) console.log(JSON.stringify(calc(k)));
```

Local rescue controls use literal rational pair-lane grids; evaluate all distances in reduced p/q as integer depths, then compare interval endpoints by cross products, following the formulas above. The full per-row source list is reproduced in Section 2; no fitted thresholds used.

## 5. Broader archive/peer connections

[S32 exact Farey cusp](https://github.com/eliottcassidy2000/math/commit/6595d3bff5b5d0c0517e9603ca40e5b4ee7a621a) preserves actual adjacent denominator endpoints, akin to the c-deleted component. [S34 common prime witness](https://github.com/eliottcassidy2000/math/commit/43ac59c7cd0d0fa38d3d51a7c810854bdb7a2248) imposes all outsider conditions on one shared interval, the exact menu logic. [S50 finite apex-shell branch](https://github.com/eliottcassidy2000/math/commit/f9588a2752e26bbd78d11455da5d61ce22d97392) keeps actual named owner masks rather than independent scalar blockers. Peer [Parmenides physical #151 two-step guard repair](https://github.com/eliottcassidy2000/each-problem/blob/ada459ea8d6f62743f25d73543f83358d16d8d24/erdos-151/twenty-site-lock-fixture-passes-pair-price.md) is an exact analogue of why a unique visible pivot need not be locally repairable: named constraint geometry, not its cardinality, pays the repair. Peer [Euler composite signed shells](https://github.com/eliottcassidy2000/each-problem/commit/70c873f2f630f18eac1efb9226d17ba0a455d652) provides additional physical phase screens that could price multiple menus jointly.

Next S187: twelve-defect shell. Compile bad-neighbor caps into forbidden small multiples, use a common denominator in interval mass comparisons, and test stronger joint menu constraints. Unrestricted LRC14 remains open.
