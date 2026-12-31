# Named transfer 548 — S15: exact fourteen-clock window ends at 24

Source: [kind-pasteur 2026-07-02 S15](https://github.com/eliottcassidy2000/math/commit/f29852a4ce22789dac230aafa13887749acdb89e), logical 2830 (raw manifest ordinal 2849). Read the actual frozen [LRC14WindowWiring.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRC14WindowWiring.lean): the source reduces hwindow to a sorted, positive, primitive covering census but the original note flags repeated speeds. Here is a direct mathematical replacement for that bounded window, and a sharp obstruction to using only 14 clocks farther out. No new Lean build is asserted.

## 1. Exact window without a tuple census

Write B_W(t)={v in [1,W]: ||vt||<1/14}. A time works for a family exactly when its positive absolute-value support misses B_W(t). For any W>=13, one can extend a support of at most 13 distinct speeds to exactly 13 distinct speeds <=W. If the original support is primitive and covering (each q=2,...,14 divides some member), both properties are retained by adding speeds. Thus no duplicate enumeration or smaller-arity dispatch is needed to bridge S15's gap.

More strongly, the following bank works for **every** family of 13 nonzero integer speeds of absolute values <=24, with no primitivity or covering assumption. The bad sets below partition [1,24] exactly.

| time | B_24(t) |
|---|---|
| 1/26 | 1 |
| 13/27 | 2 |
| 9/28 | 3 |
| 6/25 | 4,21 |
| 11/27 | 5,22 |
| 4/23 | 6,17,23 |
| 7/25 | 7,18 |
| 10/27 | 8,19 |
| 11/25 | 9,16 |
| 1/10 | 10,20 |
| 7/26 | 11,15 |
| 1/12 | 12,24 |
| 1/13 | 13 |
| 1/14 | 14 |

The entry test is entirely integral: for t=a/b, r=av mod b, a speed is bad iff 14 min(r,b-r)<b. Each of the 13 speeds can hit at most one of these 14 disjoint sets, so one clock is good for every speed. The lower bound is equally elementary: no time can be good for all the speeds 1,...,14. Among the fifteen points 0,t,...,14t on the circle, two adjacent circular points are at distance <=1/15 (including the repeated-point case). Their index difference is between 1 and 14. Thus the fourteen supports [1,14] minus one element are mutually incompatible, requiring fourteen distinct clocks. The optimum is exactly 14 for 14<=W<=24.

## 2. Why 25 is the first impossible fourteen-clock window

For W>=14, every bad set is nonempty and meets [1,14]. A 14-clock bank works for all 13-speed families iff its 14 bad sets are pairwise disjoint. Sufficiency is the pigeonhole argument above. Conversely any overlap lets one select its common element plus one element of every other bad set, making a bad support of size <=13, extendable by repeats. In a successful bank each bad set therefore has exactly one distinct mark j in [1,14].

To minimize size at a fixed mark, it suffices to check boundaries t=(14k±1)/(14v) in [0,1/2], 1<=v<=W, and the two endpoints 0,1/2. Reflection and period one suffice. An interior cell has constant bad set; at a boundary its bad set can only shrink because bad uses a strict inequality. The [1,14] mark cannot disappear by the preceding pigeonhole fact, so this shrink preserves a singleton mark. At W=25 the exact minimum cardinalities at j=1,...,14 are

    1,2,2,2,2,3,2,2,2,2,2,2,1,1.

Their sum is 26>25, preventing a disjoint bank. This proves sharpness of W=24 for the original fourteen-clock budget, not failure of LRC at 25. The finite obstruction requires only 325 boundary tests (with duplicates), plus two endpoints.

## 3. Smaller covering-only bank at the archived window W=20

The seven maximal divisibility requirements are q=8,9,10,11,12,13,14; the other q<=14 divide one of these. On [1,20], the seven times

    1/22,11/23,6/25,8/25,5/26,3/22,4/23

have bad sets {1},{2},{4},{3},{5},{7,15},{6,17}. They are disjoint from the mutually disjoint mandatory sets {8,16},{9,18},{10,20},{11},{12},{13},{14}; a covering support must hit every mandatory set. Hence it cannot hit every one of the seven clock bad sets. This is a direct 14-group certificate instead of the original 6,084 distinct tuple rows. Every support [1,14] minus j for j=1,...,7 is covering and has gcd 1; the same mutually incompatible witness proves that seven is optimal in this class. The 6,084 distinct rows expand to 958,342 sorted repeated-entry rows through support-size multiplicities; on this window every covering support contains 11 and 13, so automatically primitive. Neither census is necessary.

## Exact replay (Node or browser JS)

```js
const bad=(a,b,W)=>Array.from({length:W},(_,i)=>i+1)
  .filter(v=>{const r=a*v%b;return 14*Math.min(r,b-r)<b});
const bank=[[1,26],[13,27],[9,28],[6,25],[11,27],[4,23],[7,25],
  [10,27],[11,25],[1,10],[7,26],[1,12],[1,13],[1,14]];
const want=[[1],[2],[3],[4,21],[5,22],[6,17,23],[7,18],[8,19],
  [9,16],[10,20],[11,15],[12,24],[13],[14]];
function insist(x){if(!x)throw Error("certificate");}
insist(JSON.stringify(bank.map(([a,b])=>bad(a,b,24)))===JSON.stringify(want));
insist(String(want.flat().sort((a,b)=>a-b))===String(Array.from({length:24},(_,i)=>i+1)));
const min=Array(14).fill(Infinity);
let points=0,singleton=0;
function test(a,b){
  points++;
  const B=bad(a,b,25),L=B.filter(x=>x<=14);
  if(L.length===1){singleton++;min[L[0]-1]=Math.min(min[L[0]-1],B.length);}
}
for(let v=1;v<=25;v++)for(let k=0;k<=Math.ceil(v/2);k++)for(const d of [-1,1]){
  const a=14*k+d,b=14*v;if(a>=0&&2*a<=b)test(a,b);
}
test(0,1);test(1,2);
insist(points===327&&singleton===188);
insist(String(min)==="1,2,2,2,2,3,2,2,2,2,2,2,1,1");
insist(min.reduce((a,b)=>a+b,0)===26);
const seven=[[1,22],[11,23],[6,25],[8,25],[5,26],[3,22],[4,23]];
const target=[8,9,10,11,12,13,14];
const bags=seven.map(([a,b])=>bad(a,b,20))
   .concat(target.map(q=>Array.from({length:20},(_,i)=>i+1).filter(v=>v%q===0)));
insist(new Set(bags.flat()).size===bags.flat().length);
const bits=S=>S.reduce((a,v)=>a|(1<<(v-1)),0), M=bags.map(bits);
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
let support=Array(14).fill(0);
for(let x=1;x<(1<<20);x++){
 const s=pop(x);if(s>13||!M.slice(7).every(b=>b&x))continue;
 support[s]++;insist(M.slice(0,7).some(b=>!(b&x)));
}
insist(String(support)==="0,0,0,0,0,0,0,8,92,486,1561,3400,5301,6084");
const choose=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r};
insist(support.reduce((a,c,s)=>a+(s?c*choose(12,s-1):0),0)===958342);
```

## Connections and limits
- [Prime-power exponent antichain](https://github.com/eliottcassidy2000/math/commit/2da3b3e4d195076ba14e6335ccc9c3b5ec5e9622) reads maximal rather than redundant divisibility conditions; its fixed-base [translation](https://github.com/eliottcassidy2000/translations/blob/472a600e369b75ba5459fee45a6d89ba48950f8d/sources/project11-slack-fixed-base-exact-ambiguity.md) separates finite period from unbounded representative height.
- [Integral divided-Frobenius virtual multiset](https://github.com/eliottcassidy2000/math/commit/16f44f7a8105bae15ecd1733988075a3006ffb59) genuinely needs repeated inputs, in contrast to this monotone support predicate, where repetitions are erased exactly. This distinction prevents transferring a multiplicity-blind proof into the wrong chart.
- [S86 dilated-AP sieve](https://github.com/eliottcassidy2000/math/commit/89649e8a4c749e392b072ff1d9973393e0fc4c2b) gives the more general physical separation condition, not just missed divisors. Our additional seven clocks are likewise physical bad-set certificates.
- Peer [Cauchy S399 valuation gap](https://github.com/eliottcassidy2000/each-problem/commit/5370b2943011daa021e85b933cbdd76a75b162fd) and the Ramanujan/Heraclitus layer-capacity partition result motivate the exact disjoint-mask tariff: at the minimal count, no two groups can share an actual site. The abstract-structures concept atlas distinguishes a named cut from scalar counts; the numerology index is used only as an occurrence index, not proof evidence.

This settles the bounded hwindow at W=24 by a tiny proof certificate. It does not establish DispatchComplete W, an unrestricted lonely-runner bound, or a uniform clock budget at larger W. A next step is a 15-clock or weighted-transversal construction at W=25 and beyond.
