# All-depth physical equal-slope guard is redundant through one million odd starts

Independent exact physical extension of [Parmenides' finite CRT equal-slope test](https://github.com/eliottcassidy2000/each-problem/commit/dbabfd4c1e7517fc79fa8d95d98961698e961542) and [Euclid's finite forward/inverse ceiling](https://github.com/eliottcassidy2000/each-problem/commit/c50e719fb494f9801f647996e38bee141d6fd9e0). We use the ordinary raw map C(x)=3x+1 if odd, x/2 if even. A raw ascent from n odd stops at the first y<n. At any named predescent vertex y≥n, a smaller odd source m<n hitting y has a slope (forward multiplier 3^a/2^e); compare that rational to the forward multiplier for n's prefix to y.

**Exact all-depth reduction to first-descent paths of smaller sources.** Suppose a smaller odd source m hits a predescent vertex y of n, but has already descended below m. After the first descent, continue halvings to the next odd m'<m. This occurs before y, since the intervening even run stays below m<n≤y. Removing the initial segment strictly INCREASES the forward multiplier: that removed segment is affine with positive or zero constant and sends m to m'<m, so its multiplier is <1. Repeat; the source decreases as a positive odd integer, so the process terminates at an odd m*≤m that hits y before its own first descent. For source 1, the first loop has multiplier 3/4<1, so deleting complete loops can only increase the multiplier; the first visits 1,4,2 suffice. Consequently the maximum possible smaller-source multiplier is fully captured by processing only the literal finite ascent of every smaller odd source (if those ascents are known finite), with the 1 cycle handled as above. This avoids any fixed inverse depth and does not assume Collatz outside the tested starts.

Store at each ordinary vertex y the largest forward multiplier from earlier odd sources and its source. For the next odd n, compare it to n's own exact prefix multiplier before recording its vertices. A larger multiplier from smaller m certifies strict inverse slope; equality certifies equal-slope rival. Any strictly smaller multiplier not recorded cannot improve this max; smaller odd sources can also reach y after their descent, but the reduction proves they cannot increase the maximum. Count tie-only if at least one equality to max is detected and no strictly larger multiplier is detected anywhere on the predescent path.

Results (all starts odd ≥3, not counting 1):
| N | Strict | Equal-slope only | Completely blind | Raw transitions | Distinct marked vertices |
|---:|---:|---:|---:|---:|---:|
|100000|34852|0|15147|470911|200546|
|1000000|348641|0|151358|4726260|2001945|

No maximum-slope tie was detected at any predescent vertex in either census. This does not say no two arbitrary parity words have equal slopes (the peer exhibits 561 and 563 meeting). It means equality never attained the maximum over all smaller actual sources at a named predescent site. Thus adding an equal-slope test would reject no extra source even with arbitrary inverse length on this finite input range. Longest first descent 287 ordinary steps at ≤1m. All vertex calculations use exact safe integers with fail-loud guard; all slope comparisons use BigInt 3^a2^e cross-products. The all-depth proof uses only known finiteness of tested first ascents, not convergence of arbitrary inputs.

```js
function census(N){let best=new Map(),strict=0,tieOnly=0,blind=0,ties=0,witness=[],maxT=0,steps=0;
let P3=[1n],P2=[1n];function p3(a){while(P3.length<=a)P3.push(P3.at(-1)*3n);return P3[a]}function p2(e){while(P2.length<=e)P2.push(P2.at(-1)*2n);return P2[e]}
function cmp(a,e,b,f){if(a===b)return f-e;if(e===f)return a-b;let A=p3(a)*p2(f),B=p3(b)*p2(e);return A>B?1:A<B?-1:0}
function update(y,a,e,m){let b=best.get(y);if(!b||cmp(a,e,b.a,b.e)>0)best.set(y,{a,e,m})}
update(1,0,0,1);update(4,1,0,1);update(2,1,1,1);
for(let n=3;n<=N;n+=2){let y=n,a=0,e=0,t=0,hasStrict=false,hasTie=false,hit=null,arr=[];
while(y>=n){if(!Number.isSafeInteger(y))throw Error("unsafe");arr.push([y,a,e]);let b=best.get(y);if(b){let c=cmp(b.a,b.e,a,e);if(c>0)hasStrict=true;if(c===0){hasTie=true;hit??={m:b.m,n,y,a,e,t};}}if(y%2){y=3*y+1;a++}else{y/=2;e++}t++;steps++;if(t>100000)throw Error("no finite descent");}
for(let [x,b,c]of arr)update(x,b,c,n);
if(hasStrict)strict++;else if(hasTie){tieOnly++;if(witness.length<20)witness.push(hit)}else blind++;if(hasTie)ties++;maxT=Math.max(maxT,t);
}
return {N,strict,tieOnly,blind,ties,witness,maxT,steps,vertices:best.size}}

for(let [N,s,b,t,v] of [[100000,34852,15147,470911,200546],[1000000,348641,151358,4726260,2001945]]){let r=census(N);if(r.strict!==s||r.blind!==b||r.tieOnly||r.ties||r.steps!==t||r.vertices!==v)throw Error("census");console.log(r)}
```

Open: prove this maximal-slope equality redundancy in general or find an actual tie-only source. This differs from asymptotic residue/Haar bounds and is not a Collatz convergence theorem.
