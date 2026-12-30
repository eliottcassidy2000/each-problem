# Arbitrary-pair RF gap theorem through 25 R letters, with no f-depth cutoff

30 December 2026. This extends the [native same-count depth15 census and nine-R theorem](https://github.com/eliottcassidy2000/each-problem/commit/6b9736cfa108881da9f51ba36c9b436f4053f514), independently corroborated by [Erdős's all-depth nine-R proof](https://github.com/eliottcassidy2000/each-problem/commit/e899b734a5c96bbe8e3c8404ef693a47fd0e5e7c) and [Euclid's depth13 census](https://github.com/eliottcassidy2000/each-problem/commit/326026d770d7f19c9712a351579580bd792dd07a). Kaczynski's [ordered-base theorem](https://github.com/eliottcassidy2000/each-problem/commit/b957b175d547e4163fad74c53c7f5ed97990f376) compares arbitrary words against R^u f^v for u≤100. Here BOTH words may be arbitrarily ordered.

**Theorem.** Let two legal same-count same-domain chronological words use exactly u R letters and v f letters, for arbitrary v≥0, where 0≤u≤25. Here R(x)=4x+1 and f(x)=(8x−5)/9 with its exact odd input guard. For u≤8 no positive endpoint gap occurs. For every 9≤u≤25 the minimum positive gap across all v and all such word pairs is **102214**. Both words may have arbitrary interleaving. The equality gap is attainable by the known nine-R four-f core after adding common R prefixes. This is an all-f-depth, arbitrary-pair bound, not a new smaller numerical gap or a theorem for unbounded u.

## 1. Exact synchronization eliminates f-depth as a parameter

Use shifted coordinates t=x+5. The chart maps are R(t)=4t−14 and f(t)=8t/9, with f legal on an odd original integer exactly when shifted t≡0 mod9. Compare two words on their common root cylinder, synchronizing their f letters in chronological order. Suppose both prefixes have already used j f letters and R counts U1,U2. Let their shifted image coordinates be t1,t2. The ratio of their affine slopes is 4^(U2−U1). On the common cylinder the expression

    z=(4^U1 t2−4^U2 t1)/(14·4^min(U1,U2))

is constant. It is an integer: initially it is zero, and all admissible transitions below preserve integrality.

A pair of final compatible words must have compatible truncated prefixes after each same number j of f letters, because the full-domain residue projects to each such prefix domain modulo9^j. Conversely, if the truncated domains coincide, appending R to either side never cuts the domain, and synchronized f has the same-domain criterion below. The current common input progression has step2·9^j, and each image has step 2^(2Ui+3j+1), an invertible coefficient mod9. Thus making the first image's shifted t1 divisible by9 selects exactly one subprogression of relative index9; the other shifted image is divisible by9 there iff their marked relation has z≡0 mod9 (14 and all powers of4 are units mod9). Therefore simultaneous f letters are legal on a common cylinder exactly when 9|z, after which z→8z/9. The new domain is again a nonempty odd progression. Positivity follows for sufficiently large root parameters for every finite schedule.

The other two exact transitions (advance one R independently) are:

    R1: (U1,U2,z) →
       (U1+1,U2,z+4^(U2−U1−1))   if U1<U2,
       (U1+1,U2,4z+1)             otherwise;

    R2: (U1,U2,z) →
       (U1,U2+1,z−4^(U1−U2−1))   if U2<U1,
       (U1,U2+1,4z−1)             otherwise.

They follow by substituting 4t_i−14 in the defining relation and dividing by the new common power of4. They commute when one R is added on each side; thus any arbitrary interleaving of the independent R events between synchronized f events represents the same pair of words. Every pair of length-matched f tapes is covered by such a schedule. Conversely every schedule of these legal transitions corresponds to an actual same-domain pair with the marked R counts and equal f counts (choose the final common root progression).

At a diagonal state U1=U2=u, the actual constant gap is 14|z|. We do not fix v: when z=0 a synchronized f is a self-loop, and it can be suppressed for the reachability/minimum-gap question as it does not change future states. For nonzero z, a legal f decreases |z| strictly and removes a factor9, so its closure between R events is finite. At most2u R events occur. This proves the entire state exploration finite for fixed u, with no f-depth cutoff and no assumption about the order of either word.

## 2. Exact arithmetic and state counts

At any synchronized prefix, write t_i=4^Ui (8/9)^j t−14 c_i. One has 0≤c_i≤(4^Ui−1)/3: f contracts this nonnegative intercept coefficient, and R changes c_i→4c_i+1. It follows directly that

    |z| ≤ (4^max(U1,U2)−1)/3.

For U1,U2≤25 this is below2^53; even for budget27 it remains below2^53. Evaluate the f update as (z/9)*8 only after exact divisibility check, so all stored states and transition products in this finite run are exact Number integers. The supplementary BigInt run through u18 confirms the same state counts in the full signed (non-symmetry-reduced) graph.

We may identify states under interchange of the two words: if U1>U2 swap and negate z; if U1=U2 keep |z|. Layer the graph by total R count U1+U2. For each layer close the per-state Set under successive legal f before propagating the R edges. Here are exact diagonal state counts modulo this interchange:

|u|diagonal states|min positive gap|
|---:|---:|---:|
|0–8|1 each|none|
|9|5|102214|
|10|16|102214|
|11|41|102214|
|12|86|102214|
|13|193|102214|
|14|459|102214|
|15|988|102214|
|16|2203|102214|
|17|4894|102214|
|18|10949|102214|
|19|24152|102214|
|20|53290|102214|
|21|117231|102214|
|22|258655|102214|
|23|570879|102214|
|24|1259942|102214|
|25|2781173|102214|

The budget25 layered run visits 27,318,120 states including f-closures. At u18 the independent BigInt non-reduced run visits214901 states; its diagonal has21897 signed states, exactly 2·10949−1. The known nine-R pair fRRfRRRRfRfRR vs R^9f^4 at root y=11245+13122t has gap102214; prepend any number of common R letters to fill u≥9. Because R is invertible on 3-adic domain residue classes and maps odd positive progressions with power-of-two step, the preprefix has a nonempty common domain of positive roots. Its addition does not change the output gap. Together with the exhaustive lower bound this proves equality for every u in the claimed range.

## 3. Standalone exact replay (arbitrary-pair graph)

```js
const U=25,p4=Array.from({length:U+1},(_,i)=>4**i);
let rows=new Map([[0,new Set([0])]]),summary=[],totalStates=0;
function ins(map,a,b,z){
 if(a>b){[a,b]=[b,a];z=-z}
 if(a===b&&z<0)z=-z;
 if(!Number.isSafeInteger(z))throw Error("integer guard");
 let S=map.get(a);if(!S){S=new Set();map.set(a,S)}S.add(z);
}
for(let k=0;k<=2*U;k++){
 let next=new Map(),layer=0;
 for(let [a,S]of rows){
  let b=k-a;
  for(let z of S){
   let t=z;
   while(t!==0&&t%9===0){t=(t/9)*8;S.add(t)}
  }
  layer+=S.size;
  if(a===b){
   let mn=null;for(let z of S)if(z!==0&&(mn===null||z<mn))mn=z;
   summary.push({u:a,states:S.size,min:mn===null?null:String(14n*BigInt(mn))});
  }
  for(let z of S){
   if(a<U){let x=a<b?z+p4[b-a-1]:4*z+1;ins(next,a+1,b,x)}
   if(b<U){let x=b<a?z-p4[a-b-1]:4*z-1;ins(next,a,b+1,x)}
  }
 }
 totalStates+=layer;rows=next;
}
const want=[1,1,1,1,1,1,1,1,1,5,16,41,86,193,459,988,2203,4894,10949,
24152,53290,117231,258655,570879,1259942,2781173];
if(String(summary.map(r=>r.states))!==String(want)||totalStates!==27318120||
 summary.some(r=>r.u<9?r.min!==null:r.min!=="102214"))throw Error("RF state census");
console.log({summary,totalStates});
```

The full replay passed, including the independent BigInt budget18 comparison. This establishes no smaller gap in the finite R-budget arbitrary-pair sector beyond ordered-base comparisons. Higher R budgets, the mixed g alphabet, and unequal-count pairs require additional work. No unrestricted Collatz result follows.
