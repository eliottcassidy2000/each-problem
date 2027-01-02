# KPS S31: repair the false universal small-cluster premise, and discharge 0,1,2 large runners

## Source scope audit

Read actual [S31 receipt](https://github.com/eliottcassidy2000/math/commit/d635ec0b37d7d77e7c73b020904f7792365018ce), its Lean-audit handoff, and the pinned later [LRCFourteenSkeleton.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean), [LRCGoodSet.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean), [LRCGoodSetBridge.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSetBridge.lean), [LRCP0Concrete.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCP0Concrete.lean), [LRCPeriodmaxCertificate.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCPeriodmaxCertificate.lean), and [LonelyRunner.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LonelyRunner.lean). The receipt records a working historical build with open obligations; the later frozen scaffold expresses them as conditional propositions. I did not run Lean here. A sorry-free conditional glue theorem does not verify its premise.

There is a literal FALSE premise in the general small-cluster wiring, independent of the unbounded spread question. The current shapeOf splits every nonzero integer speed family into abs speeds ≤13 (P) and remaining cluster offsets E; witnessG2 = slowμ(goodSet E ∩ safeSet P), witnessMP=14249/252252. The theorem witness_floor_from_cluster_cases assumes hsmall for ALL integer nonzero families with clusterSize≤7. But:

* k=0: take v={1,…,13}. Then E=[]; goodSet E is an empty union, hence witnessG2=0. The LRC conclusion is nevertheless true by t=1/14 and the existing sieve lemma. Repeated speeds are equally easy to handle.
* k=1: P={1,…,13} minus {6}, add V=14. Its sole offset is 0; goodSet is the whole line. Exact P-safe mass is 7/858 < witnessMP. This is even a covering, primitive set.
* k=2: P={1,…,13} minus {6,10}, add 14,20. For two offsets goodSet is again the whole line and exact P-safe mass is 313/9702 < witnessMP. Also covering and primitive.

The source THM-530 uses the hypothesis k≥3 and |P|≤10 for its m_P bound; it does NOT authorize these stronger hsmall quantifiers. The skeleton's logical theorem is valid as a conditional statement, but that premise cannot be discharged. The correct assembly must split k≤2 before applying the k=3..7 witness floor; handle repeated absolute speeds by a monotone distinct-speed extension. We repair all three excluded cases directly below, not by asking for the false density bound.

## 1. Exact all-size small-part register

At threshold 1/14, for every P⊆{1,…,13}, compute length of its safe set G_P and width W(P) of the longest safe interval. Partition using endpoints (14m+1)/(14p),(14m+13)/(14p), p=1..13: a common grid with D=5045040 and 177 cells. On each midpoint the named safe-speed mask is constant. Add its duration to every subset, and merge consecutive safe cells per subset to obtain W. This is an exact superset/read transform with an additional adjacency flag; taking the largest individual cell instead would be wrong.

All 8192 masks were checked. The familiar minima for |P|=1..10 agree with THM-530; the extra rows are as follows:

|size|min meas(G_P)|min W(P)|
|--:|--:|--:|
|10|14249/252252|9/1232|
|11|313/9702|4/637|
|12|7/858|5/1848|
|13|0|0|

The min mass rows at 11,12 are unique and explicitly the P displayed above; W's 11-row has two ties and the 12-row is unique. In particular if one wants a uniform density floor for **nonempty** clusters of size 1..7, the sharp value is 7/858, not m_P; k≤6 forces a gap >1/7 everywhere and k=7 a.e., as in THM-530. This does not alone prove finite-height reach.

## 2. Actual k≤2 theorem

**Theorem:** every family of 13 nonzero integer speeds whose absolute values have at most two distinct members >13 satisfies LRC(14). The proof below establishes the distinct positive-size-13 case. If fewer distinct positive absolute speeds occur, pad by unused integers ≤13 until there are 13 distinct positive speeds; there are enough unused small labels and the number of large labels does not increase. A witness for the padded family is a witness for the original, including signs.

k=0: sieve at 1/14.

k=1: independent expansion of the archived [THM-526](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-526-lrc-arc-width-lemma-large-stranger-discharge.md), which already proves the covering single-large case via parked multiples of 14. Use the full W12 minimum 5/1848, and an arbitrary V>13. A bad tooth for V has width 1/(7V), so if V≥53 every 12-small-part core admits a strict witness by the widest-arc lemma. Exhaust **all** 13 omitted-label choices and V=14..52, 507 distinct physical sets. In 506 the safe mass is positive; smallest positive mass 1/1260 at omit12,V36. The remaining set omits12 and adds24; it is tight at the measure level but has a closed safe point t=1/14. No counterexample. We make no new claim for the previously proved covering single-large subfamily.

k=2: fix arbitrary 11-small-part P, and distinct f,g with 14≤f<g. If f≥55, take a widest safe interval J of P, |J|≥4/637. For any speed u, the integral of its bad-phase indicator on J is at most |J|/7+6/(49u) by the centered periodic primitive's range. Thus the union of the two bad sets has measure at most 2|J|/7+12/(49f). This is strictly less than |J| when f≥55, since
5(4/637)/7−12/(49·55)>0.
Hence a strict witness for both outsiders simultaneously.

If f<55, explicitly compute W(P∪{f}) for every 78 omitted-label pair and f=14..54: exactly 3198 cores; every width is positive. For each actual core, any g>1/(7W(P∪{f})) clears its widest safe interval. The exact remainder is f<g≤floor(1/(7W)). Across the bank there are only **714** physical sets, maximum g=62. Direct exact breakpoint integration certifies positive safe mass for ALL 714, and its minimum is 1/980 at P omitting10,12 and outsiders20,24. This closes all two-large shapes regardless of their offset spread, size ratio, divisibility coverage, or arithmetic progression structure. No prior global LRC(14) proof is inferred.

The elementary union tariff deliberately uses actual width, not total mass or a false independent-phase estimate.

## 3. Reproducible exact finite certificate

All scaled lengths below are safe integers (Q≤14lcm(1,…,13)·62² and every phase product <2^53). Quotients that decide which finite boards to retain use BigInt floor division in the replay.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,base=Array.from({length:13},(_,i)=>i+1),D=14*base.reduce(lcm,1),N=1<<13;
let cuts=new Set([0,D]);for(let p of base)for(let m=0;m<p;m++)for(let r of [1,13])cuts.add((14*m+r)*(D/(14*p)));let X=[...cuts].sort((a,b)=>a-b),G=new Float64Array(N),W=new Float64Array(N),last=new Int32Array(N).fill(-2),run=new Float64Array(N),pop=new Uint8Array(N);for(let a=1;a<N;a++)pop[a]=pop[a>>1]+(a&1);
for(let i=0;i+1<X.length;i++){let w=X[i+1]-X[i],m=X[i]+X[i+1],s=0;for(let p of base){let ph=p*m%(2*D);if(14*Math.min(ph,2*D-ph)>=2*D)s|=1<<(p-1)}let a=s;while(true){G[a]+=w;run[a]=last[a]===i-1?run[a]+w:w;last[a]=i;W[a]=Math.max(W[a],run[a]);if(!a)break;a=(a-1)&s}}
const frac=(x,Q)=>{let d=gcd(x,Q);return [x/d,Q/d]};
for(let n=0;n<=13;n++){let g=D,w=D;for(let a=0;a<N;a++)if(pop[a]===n){g=Math.min(g,G[a]);w=Math.min(w,W[a])}console.log("small",n,frac(g,D),frac(w,D))}
function profile(S){let Q=14*S.reduce(lcm,1),C=new Set([0,Q]);for(let e of S)for(let m=0;m<e;m++)for(let r of [1,13])C.add((14*m+r)*(Q/(14*e)));let X=[...C].sort((a,b)=>a-b),M=0,W=0,L=0;function safe(t,d){return S.every(e=>{let a=e*t%d;return 14*Math.min(a,d-a)>=d})}for(let i=0;i+1<X.length;i++){let l=X[i],r=X[i+1];if(safe(l+r,2*Q)){L+=r-l;M+=r-l;W=Math.max(W,L)}else L=0}let point=M?null:X.find(t=>safe(t,Q));return {Q,M,W,closed:M>0||point!==undefined,point}}
let n1=0,zero1=[],min1=1;for(let omit=1;omit<=13;omit++)for(let V=14;V<=52;V++){let r=profile([...base.filter(e=>e!==omit),V]);n1++;if(!r.closed)throw Error("k1");if(!r.M)zero1.push([omit,V,frac(r.point,r.Q)]);else min1=Math.min(min1,r.M/r.Q)}
let core=0,n2=0,maxg=0,min2=1;for(let a=1;a<=13;a++)for(let b=a+1;b<=13;b++){let P=base.filter(e=>e!==a&&e!==b);for(let f=14;f<=54;f++){let r=profile([...P,f]);if(!r.W)throw Error("k2 core");core++;let G=Number(BigInt(r.Q)/(7n*BigInt(r.W)));for(let g=f+1;g<=G;g++){let s=profile([...P,f,g]);if(!s.M)throw Error("k2");n2++;maxg=Math.max(maxg,g);min2=Math.min(min2,s.M/s.Q)}}}
console.log({n1,zero1,min1,core,n2,maxg,min2});
if(n1!==507||zero1.length!==1||core!==3198||n2!==714||maxg!==62)throw Error("bank");
```

## Crosswalk and handoff boundary

Actual [adaptive pivot charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md) motivates charging the single surviving interval rather than all cells. Three actual random archive passages: [L3137–3147](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3137-L3147) separates the Covering-restricted sufficient target from the exact residual statement and warns against false width recursions; [L40808–40818](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40808-L40818) distinguishes moment depth from the separate Diophantine recursion; [L27319–27329](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27319-L27329) records an actual failure of naive residue steering, so no unsupported extrapolation to more outsiders. [Euclid's marked geodesic core and singleton quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798854334789069) also emphasizes an exact split before applying a core lemma; here the formal hsmall branch likewise needs its literal domain before the arithmetic witness floor. This is a source-level scope audit and exact finite mathematical certificate, not a replacement Lean theorem or a fresh kernel build. The repaired DAG can now exclude k≤2 entirely; k=3..7 still needs the actual finite-height glue, k≥8 the general spread floor and glue.
