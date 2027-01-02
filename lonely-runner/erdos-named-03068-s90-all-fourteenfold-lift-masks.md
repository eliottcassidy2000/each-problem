# Transfer 786: complete fourteen-fold lift landscape, all 4096 masks

Source [opus-2026-07-05-S90](https://github.com/eliottcassidy2000/math/commit/8568f8cde9264fa9b94722e60985c082d0957c38), logical index 3068. The archive's 50 checked subsets of {7,...,12} prove only its named multi-leg stratum, not a general universal cluster theorem. We complete and independently replay the ENTIRE finite family V(S)={r if r not in S;14r if r in S : 1<=r<=12}. No general LRC conjecture is assumed.

The precise clearance of a finite positive speed bank is M(V)=max_t min_v ||vt||. The lower envelope of tents on [0,1/2] is piecewise linear. Any interior maximum is either an individual peak, t=(2a+1)/(2v), or an active opposite-slope intersection t=a/(v+w) (sum of the two integer anchor labels). Same-slope crossings do not produce a local maximum. All individual peaks are included by v=w, and endpoints are included by a=0 or a=q/2 when integral (1/2 also has its own even denominator from v=w). Consequently evaluating all distinct q=v+w and integers 0<=a<=q/2 gives the exact rational M; evaluation uses integer remainders only.

Across all 4096 subsets, the global min is 1/13 and it occurs at S=empty or all twelve positions (the latter nonprimitive and a mere scaling). Among 4030 nonempty primitive masks the unique minimum is exactly 14/169 at S={12}. Thus the archive's deep-well floor holds across all primitive replacement masks, including the omitted low legs and five/six replacements, not just the 50 patterns. The qualification primitive is essential if one says EVERY nonempty S.

The full primitive stratum minima by cardinality (mask bit r-1 indicates r lifted):
| lifted count | primitive masks | min M | minimizing masks |
|---:|---:|---:|---|
|1|12|14/169|2048|
|2|66|14/155|3072|
|3|220|14/141|3584|
|4|495|17/155|3840|
|5|792|19/155|1952,3968|
|6|923|1/8|377,2141,2389,2393,3157,3161,3409|
|7|786|1/8|127,2143,2397,3165,3417|
|8|480|1/9|255|
|9|200|1/10|511|
|10|51|1/11|1023|
|11|5|1/11|3071|

The cardinality floor is NOT monotone once seven legs are lifted. The gcd counts across all masks are 4031 of gcd1, 63 of gcd2, one gcd7, one gcd14. The 50 original patterns plus the six five-leg and one six-leg omitted upper masks are all checked. Their minimum for >=2 is indeed 14/155. The entire primitive >=2 family also has this minimum.

## Standalone replay

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function M(V){let P=0,Q=1;const den=new Set();for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++)den.add(V[i]+V[j]);for(let q of den)for(let a=0;a<=q/2;a++){let g=q;for(let v of V){let x=v*a%q;g=Math.min(g,x,q-x);if(g*Q<=P*q)break}if(g*Q>P*q){P=g;Q=q}}let g=gcd(P,Q);return [P/g,Q/g]}
let mins={},win={},classes={},gg={},all=[1,1],allW=[];
for(let mask=0;mask<4096;mask++){
 let V=[],k=0;for(let r=1;r<=12;r++){let b=(mask>>(r-1))&1;k+=b;V.push(b?14*r:r)}
 let G=V.reduce(gcd,0);gg[G]=(gg[G]||0)+1;let [p,q]=M(V);
 if(p*all[1]<all[0]*q){all=[p,q];allW=[]}if(p*all[1]===all[0]*q)allW.push(mask);
 if(!mask||G!==1)continue;
 let m=mins[k];if(!m||p*m[1]<m[0]*q){mins[k]=[p,q];win[k]=[]}
 if(p*mins[k][1]===mins[k][0]*q)win[k].push(mask);
 classes[k]=(classes[k]||0)+1
}
const expected={"mins":{"1":[14,169],"2":[14,155],"3":[14,141],"4":[17,155],"5":[19,155],"6":[1,8],"7":[1,8],"8":[1,9],"9":[1,10],"10":[1,11],"11":[1,11]},"witnesses":{"1":[2048],"2":[3072],"3":[3584],"4":[3840],"5":[1952,3968],"6":[377,2141,2389,2393,3157,3161,3409],"7":[127,2143,2397,3165,3417],"8":[255],"9":[511],"10":[1023],"11":[3071]},"classes":{"1":12,"2":66,"3":220,"4":495,"5":792,"6":923,"7":786,"8":480,"9":200,"10":51,"11":5}};
if(JSON.stringify(mins)!==JSON.stringify(expected.mins)||JSON.stringify(win)!==JSON.stringify(expected.witnesses)||JSON.stringify(classes)!==JSON.stringify(expected.classes)||all.join("/")!=="1/13"||allW.join(",")!=="0,4095"||JSON.stringify(gg)!==JSON.stringify({1:4031,2:63,7:1,14:1}))throw Error("census");
console.log("PASS");
```

The result completes only the finite fourteen-fold replacement family. The S90 conveyor claim is still a proof skeleton and the S89 omission of generic denominator20 is independently refuted by [transfer 785](https://github.com/eliottcassidy2000/each-problem/commit/84578e6ffb308d3f437fe8460397bb55dd02b4be); the S88 spread bound for c>=8 also has a fixed spectator counterexample. Thus the finite lift computation cannot close the unrestricted problem.
