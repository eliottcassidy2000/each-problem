# Transfer 617 — Opus S46: exact bounded-window compiler through height 30

Actual source: [S46 band generator](https://github.com/eliottcassidy2000/math/blob/87a9dfd236a82bf1bfe38d2474b7616aeb560b8f/04-computation/lrc14_window_pack_generator_opus_20260702_S46.py), commit 87a9dfd236a82bf1bfe38d2474b7616aeb560b8f, generates individual exact max-min witnesses for 966 primitive covering 13-sets at W=18. The source's rational-witness gate is sound at each instantiated row. We replace the *per-set* breakpoint search by a shared phase-mask computation whose resulting exact bounded verification reaches W=30. This is an independent arithmetic replay, not a Lean compilation or global exhaustion claim.

## Shared wall compiler
Let h=1/14, W>=13. For every speed s in [1,W], its closed allowed set has walls t=(14j±1)/(14s), and reflection reduces time to [0,1/2]. Include 0,1/2, sort distinct rational walls by cross multiplication. At every wall calculate the named closed mask C(t)={s:14 min(as mod b,b-as mod b)>=b} at t=a/b. On every consecutive open wall cell calculate the strict mask using the rational mediant test and > in place of >=. All speeds' predicates are constant in that open cell. Every 13-set with a closed witness is contained in one wall mask, since its closed safe set, if nonempty, contains an endpoint of some cell. Every 13-set with a strict witness is contained in a strict open-cell mask: by continuity strict clearance persists into an open interval even if the originally found point is a wall. Discard masks of cardinality <13 and masks contained in another of the same kind. Then test each speed set by one subset containment in the resulting finite bank. This replaces independently optimizing millions of max-min functions by the single named wall arrangement; it avoids emitting individual witnesses unless needed.

An arbitrary tuple with repetitions and absolute speeds in [1,W] can be extended to a distinct 13-set in this range. Sign and multiplicity do not affect the pointwise safety condition, so the bounded theorem for all distinct 13-sets implies it for every nonzero signed 13-tuple in the actual hwindow domain. A distinct set missing a required modulus q∈[2,14] is automatically closed-safe at 1/q. To test covering sets it suffices to track divisibility by 8,9,10,11,12,13,14: each discarded q divides one of these maximal moduli. Covering is not scale-invariant, so count it BEFORE primitive normalization.

## Exact replay results

| W | distinct walls | maximal closed masks | maximal strict masks | all distinct 13-sets | covering sets | primitive covering | closed failures | tight covering sets |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|18|166|14|16|8568|966|966|0|0|
|22|245|32|37|497420|31471|31471|0|0|
|24|291|42|50|2496144|184757|184757|0|0|
|26|339|68|84|10400600|786553|786552|0|1|
|28|391|103|100|37442160|3876830|3876819|0|1|
|30|447|111|109|119759850|10971871|10971807|0|1|

All 10,971,807 primitive covering 13-sets at W=30 have STRICT clearance >1/14. The sole tight covering set at W=26,28,30 is the nonprimitive even AP {2,4,...,26}; its normalized set [1,13] is not covering but is tight. This does not assert strict classification of noncovering sets beyond the sieve. With the sign, duplicate and noncovering reductions above, the closed hwindow statement now holds for every nonzero signed 13-tuple of max absolute speed at most 30.

## Independent covering count by inclusion-exclusion
Let Q={8,9,10,11,12,13,14}. For positive d, let N=floor(W/d) and q'=q/gcd(q,d). The number of covering distinct 13-sets all divisible by d is
 A_d(W)=sum_{T subset Q} (-1)^|T| binom(N - | union_{q in T} {1<=s<=N : q'|s} |,13).
This follows by taking the negations of required divisibility and inclusion-exclusion. The primitive count is sum_{d<=W/13} mu(d) A_d(W). For W<=30 only d=1,2 matter; the exact even counts are 0,0,0,1,11,64 for the six heights. Independent BigInt inclusion-exclusion reproduces every table count, including the archive's 966. The seven-modulus sieve is sufficient but NOT a primitive test by itself.

## Reproducible threshold-check code (W<=30, signed 32-bit masks remain positive)
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function pc(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0xf0f0f0f)*0x1010101)>>>24}
function compute(W){let wall=new Map,put=(a,b)=>{let g=gcd(a,b);a/=g;b/=g;wall.set(a+"/"+b,[a,b])};put(0,1);put(1,2);for(let v=1;v<=W;v++)for(let j=0;j<=v;j++)for(let s of [-1,1]){let a=14*j+s,b=14*v;if(a>=0&&2*a<=b)put(a,b)}let w=[...wall.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let closed=new Set,strict=new Set;
 function get(a,b,eq){let m=0;for(let v=1;v<=W;v++){let r=a*v%b,t=14*Math.min(r,b-r);if(eq?t>=b:t>b)m|=1<<(v-1)}return m>>>0}
 for(let i=0;i<w.length;i++){let [a,b]=w[i],m=get(a,b,true);if(pc(m)>=13)closed.add(m);if(i+1<w.length){let [c,d]=w[i+1],z=get(a+c,b+d,false);if(pc(z)>=13)strict.add(z)}}
 function maximal(M){return [...M].sort((a,b)=>pc(b)-pc(a)).reduce((a,m)=>{if(!a.some(x=>(x&m)===m))a.push(m);return a},[])}
 let cm=maximal(closed),sm=maximal(strict),divs=[8,9,10,11,12,13,14].map(q=>{let m=0;for(let v=q;v<=W;v+=q)m|=1<<(v-1);return m});
 let all=0,cov=0,strictCount=0,fail=[],tight=[],primitive=0;
 let limit=2**W,m=(1<<13)-1;while(m<limit){all++;if(divs.every(x=>x&m)){cov++;let s=m,g=0;while(s){let b=s&-s;g=gcd(g,32-Math.clz32(b));if(g===1)break;s^=b}if(g===1)primitive++;let good=false;for(let x of sm)if((x&m)===m){good=true;break}if(good)strictCount++;else{let speeds=[];for(let j=0;j<W;j++)if(m>>j&1)speeds.push(j+1);if(cm.some(x=>(x&m)===m))tight.push(speeds);else fail.push(speeds)}}let t=m&-m,u=m+t;m=((((u^m)>>>2)/t)|u)>>>0}
 return {W,walls:w.length,closedMax:cm.length,strictMax:sm.length,all,cov,primitive,strictCount,fail,tight}}
for(let W of [18,22,24,26,28,30])console.log(compute(W));
```

Integer arithmetic in the wall tests stays well inside exact JS range. Increasing W beyond 30 requires wider masks (BigInt or limb bitsets). This is an exhaustive check within fixed validated height, not an all-height proof. The source's DispatchComplete remains a separate structural obligation (and the literal dispatch as it stood is refuted in [S45 transfer](https://github.com/eliottcassidy2000/each-problem/commit/f2d494a458b5fa4e73527ddcef3c3982809ce6f2)).

Three archive lenses: [rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9) keeps the precise covering criterion rather than extrapolating a shape; [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) uses actual divisibility labels; [two-defect carousel repair](https://github.com/eliottcassidy2000/math/commit/c37052526a58d2df21e844f42b1d780dbbb5ccb8) distinguishes a named joint repair from separate local defects. Compare Ramanujan and Parmenides' [sharp four-lift floor](https://github.com/eliottcassidy2000/each-problem/commit/20303dba7ca3cabc85d36d2e8bd74393033f235e): their recursive clipping closes an unbounded shape family, this verifies the entire bounded range irrespective of shape. The two routes are complementary but neither gives the general LRC14 proof.
