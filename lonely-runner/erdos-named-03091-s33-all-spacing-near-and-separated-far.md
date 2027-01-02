# Transfer 809: near/far outlier bank on every dilated initial progression

Named source kind-pasteur 2026-07-06 S33, logical 3091, [actual receipt](https://github.com/eliottcassidy2000/math/commit/c97438565626f54dc64feb0930039f01234330c9). Read its Python and three outputs and [correction handoff](https://github.com/eliottcassidy2000/math/blob/c97438565626f54dc64feb0930039f01234330c9/agents/broadcast/MSG-1794-from-kind-pasteur-2026-07-06-kps-2026-07-06-s33-correction.md). The first narrow census missed the literal seven-runner gaps {1,2,3,4,5,7,18} and {1,3,4,5,7,13,18}, M=3/23. The broader census has 40,919 initial-AP+outlier and 335,673 dilated-AP+outlier cases, but remains finite. The following is a different all-height theorem on its near and separated-far subfamilies, not a claim about every generalized AP.

## Near additions, all spacings

Take L=8,9,10,11 and d≥1. Keep each speed in B={1+id:0≤i<L}; append 12−L distinct positive speeds not already in B, each of the form 1+id+δ with δ∈{-2,-1,1,2}, 0≤i<L. Then either the resulting set is {1,...,12}, or M>2/25.

The ideal two-clock phases for B are x+iy, and for extras are cx+iy with c∈{-1,0,2,3}. For i=0 retain only c>0. The following finite menus in units 1/120 cover all extra masks:
- L8, threshold 13/120, 19 pairs.
- L9, threshold 15/120, 16 pairs.
- L10, threshold 18/120, 13 pairs.
- L11, threshold 18/120, 6 pairs.

The exact tables below are deliberately small and do not assume the entire 120² grid is needed. Their coverage sizes are 27405,5984,703,42. For every physical bank choose one legal representation per extra (distinct physical values imply distinct code pairs); one menu point covers all twelve phases. For d≥1 round r to dx−y, then t=(r+y)/d gives clearance ≥threshold−3/(2d), since |c|≤3. This is strictly >2/25 beyond cutoffs 52,33,21,21, respectively. For smaller d, exact rational witness enumeration gives the following counts, with repeated designs at different L counted as separate rows:

| L | last finite d | valid rows | strict witnesses | AP |
|--:|--:|--:|--:|--:|
|8|52|1326241|1326241|0|
|9|33|177072|177072|0|
|10|21|12603|12602|1|
|11|21|782|781|1|

All 1,516,698 rows are resolved. For AP the exact M=1/13 is classical by the thirteen-point pigeonhole argument. No independent upper bound on M was needed for the other rows.

## Separated far additions

Let β=2/25. The bad-indicator of an integer clock w has mean 2β on a period and its zero-mean primitive oscillates over an interval of width 2β(1−2β)/w. Hence in any interval J of length ℓ, its bad measure is at most 2βℓ+2β(1−2β)/w. For s≤4 added clocks, a common strict-safe point follows from
(1−2sβ)ℓ > 2β(1−2β) Σ 1/w.

If d≥2, the base has a witness t=r/d nearest 1/2; every phase is r/d with clearance≥1/4. With H=max B its strict-safe interval has length ≥17/(50H). If ALL s outliers are ≥5H, then the displayed inequality holds even for s=4: (9/25)(17/50)> 4·(4/25)(21/25)/5. Thus arbitrary large outliers on that separated scale are covered, without fixing their offsets or assuming independence.

More generally allow any mixture of the near additions and far additions. For d≥106, supplement the near-code subset to a full ideal near bank of 12−L extra codes (actual far speeds need not be on the menu). Its witness survives rounding with clearance at least 13/120−3/(2·106)>β+1/75. Let H=1+(L−1)d+2; every actual base/near speed is ≤H. There is then a strict-safe interval of length 2/(75H). Any remaining arbitrary outliers ≥60H satisfy the same inequality, since 4·(4/25)(21/25)/60 <(9/25)·2/75. This proves M>2/25 on a mixed near/far family at all d≥106. Medium outliers and unrestricted base starting points are not covered. The method distinguishes the simultaneous clock witness from the exact one-clock incomplete-period tariff.

## Replay

Only integer comparisons are used. The finite physical scan uses each menu first, then if needed adds all rational points a/q with q≤2max(B+extras bank), a≤q/2. Direct safe-mask checking is a proof of the strict witness assertion regardless of whether that denominator bound captures the true maxima.

```js
const Q=120,menus={
8:[13,52,[[13,40],[13,60],[13,63],[13,13],[13,9],[15,30],[13,80],[13,64],[14,13],[15,90],[18,40],[23,5],[20,7],[15,64],[19,6],[22,9],[18,64],[37,56],[32,37]]],
9:[15,33,[[15,30],[15,6],[15,8],[15,10],[15,60],[16,64],[15,62],[19,40],[15,90],[15,63],[19,80],[19,62],[25,5],[23,4],[21,63],[16,11]]],
10:[18,21,[[18,0],[18,60],[18,9],[18,6],[18,5],[20,40],[22,4],[42,57],[24,3],[20,80],[19,9],[27,3],[18,8]]],
11:[18,21,[[18,0],[18,60],[20,40],[18,6],[18,5],[18,4]]]
};
const dist=(x,q)=>{x=(x%q+q)%q;return Math.min(x,q-x)};
function comb(N,s,fn){function rec(i,n,m,idx){if(!n){fn(m,idx);return}for(let j=i;j<=N-n;j++)rec(j+1,n-1,m|(1n<<BigInt(j)),[...idx,j])}rec(0,s,0n,[])}
const has=(ms,m)=>ms.some(z=>(z&m)===m);
let vals=[];
for(let L=8;L<=11;L++){
 const [T,cap,W]=menus[L],s=12-L,E=[];
 for(let i=0;i<L;i++)for(let c of [-1,0,2,3])if(i||c>0)E.push([i,c]);
 let ideal=W.map(([x,y])=>{
  for(let i=0;i<L;i++)if(dist(x+i*y,Q)<T)throw Error("base");
  let m=0n;E.forEach(([i,c],j)=>{if(dist(c*x+i*y,Q)>=T)m|=1n<<BigInt(j)});return m;
 });
 let n=0;comb(E.length,s,m=>{n++;if(!has(ideal,m))throw Error("ideal hole")});
 if(n!==[27405,5984,703,42][L-8])throw Error("ideal count");
 let total=0,strict=0,ap=0;
 for(let d=1;d<=cap;d++){
  let B=Array.from({length:L},(_,i)=>1+i*d),A=[...new Set(E.map(([i,c])=>i*d+c))].filter(v=>v>0&&!B.includes(v)).sort((a,b)=>a-b);
  if(A.length<s)continue;
  let H=Math.max(...B,...A),ms=new Set;
  function add(a,q){if(B.some(v=>25*dist(v*a,q)<=2*q))return;let m=0n;A.forEach((v,i)=>{if(25*dist(v*a,q)>2*q)m|=1n<<BigInt(i)});ms.add(m)}
  for(let [x,y] of W)add(Q*Math.round((d*x-y)/Q)+y,Q*d);
  let good=[...ms],left=[];
  comb(A.length,s,(m,idx)=>{total++;if(has(good,m))strict++;else left.push([m,idx])});
  if(left.length){
   for(let q=2;q<=2*H;q++)for(let a=1;a<=q/2;a++)add(a,q);
   good=[...ms];let maximal=good.filter((a,i)=>!good.some((b,j)=>i!==j&&(a&b)===a));
   for(let [m,idx] of left){
    if(has(maximal,m)){strict++;continue}
    let v=[...B,...idx.map(i=>A[i])].sort((a,b)=>a-b);
    if(v.some((w,i)=>w!==i+1))throw Error("unresolved");ap++;
   }
  }
 }
 vals.push([total,strict,ap]);
}
if(JSON.stringify(vals)!=="[[1326241,1326241,0],[177072,177072,0],[12603,12602,1],[782,781,1]]")throw Error("total");
```

Archive lenses: [same-frame Kummer–Newton height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) motivates the shared actual height denominator; [constrained-lift sieve](https://github.com/eliottcassidy2000/math/commit/abc366678e7755a8943aa940afa50494fa5239b4) retains the marked phase when selecting admissible lifts; [single-far periodicity source](https://github.com/eliottcassidy2000/math/commit/325b88374071362a4d76d40521f58f85c0f9a2e0) and the recent incomplete-cell tariff distinguish partial cycles from whole period cancellation. The earlier two-perturbation and peer three-perturbation theorems concern replacement (not keeping a full base). This result uses additions and up to four outliers, without claiming the unrestricted 12-speed gap.
