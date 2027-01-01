# Transfer 700, S45: sharp compressed three-replacement covering minimum

Source logical 2982 mac-mini:2026-07-04:S45 [receipt](https://github.com/eliottcassidy2000/math/commit/1d0f86fb3416d2dfd92e33173a051ba76ca56c34). Read both actual scripts [compressed scout](https://github.com/eliottcassidy2000/math/blob/1d0f86fb3416d2dfd92e33173a051ba76ca56c34/04-computation/compressed_covering_min_macmini_20260704.py) and [classification](https://github.com/eliottcassidy2000/math/blob/1d0f86fb3416d2dfd92e33173a051ba76ca56c34/04-computation/covmin_classification_macmini_20260704.py). They use random floating-grid samples, local replacement descent, and selective exact checks; neither proves the global compressed floor by sampling. In the first script the randomly chosen hi is not used by rng.sample(RANGE,13). The source's assertion compressed forbids a single {13,14} killer is false: replace 4,6,13 by 17,19,182 in the consecutive core, for example. That very board is one of the exact extremizers below.

## Theorem

Write B={1,...,13}. Take three deleted core speeds D subset B, three new distinct integers 14<=a<b<c, and require every modulus 2..14 divide at least one retained or new speed (covering). Impose the source's compressed predicate c<=13b. Then
```
M((B minus D) union {a,b,c}) >= 2/25.
```
Equality occurs for exactly these three boards, given as (deleted triple; new triple):
```
(4,6,13;17,19,182)
(8,10,12;16,20,84)
(8,10,12;16,30,84).
```
On the first board the unique optimizer in [0,1/2] is 6/25. On the other two boards it has precisely the two points 3/25 and 13/100. All boards are primitive since ten distinct members of 1..13 cannot share a nontrivial common divisor. The value 2/25 exceeds 7/89 and 14/183 strictly. This is an all-height proof of the three-replacement compressed slice, not the entire compressed conjecture.

## Exact finite compiler with height discharged

At target h=P/Q=2/25, I(V) is the exact closed safe-time set {t in [0,1/2]: ||vt||>=h for every v in V}. Intersect its intervals with the bands [(kQ+P)/(vQ),((k+1)Q-P)/(vQ)] using rational endpoints. Write W(V) for maximum component length (zero also for empty sets).

For a given physical interval J of width W>0 the open v-bad set has measure at most 2hW+2h/v: split a length-vW interval into full periods and one partial period, whose bad measure is at most the full bad-period measure 2h. Hence if r new speeds are all at least
```
T_r(W)=floor(2rh / ((1-2rh) W))+1
```
their combined bad measure is STRICTLY less than W. The surviving set has positive measure, and since equality walls of a finite speed bank are finite, M>h. For the final single speed, the simpler connected-interval cutoff is floor(2h/W)+1, since an open bad component has width 2h/v. If W is strictly positive and c exceeds this cutoff, the surviving set has positive width.

For each of the 286 ten-speed cores, use T_3(W) to bound a; for each smaller a use T_2(W) to bound b; after b, if W>0 only c less than the connected-interval cutoff needs checking. All omitted tails have strict clearance. For the one zero-width lane, compress c directly by c<=13b. In every finite lane require c to be a multiple of the lcm of all still uncovered moduli. This enforces the original covering condition without any guessed role carriers. The unique zero-width lane is D={4,6,13}, a=17,b=19, for which I is the singleton 6/25, and the missing divisors are 13,14 (lcm 182). Only c=182 is compressed and admissible; it passes. Outside compression, c=182j fails to preserve this threshold point for j≡0,3,22 mod25, illustrating why that rule is genuinely necessary for this sharp threshold, not just bookkeeping. On the other 286-base lanes every residual point-only case is checked, not deleted.

## Standalone exact replay

All intermediate integer products checked by this implementation are <=429778250, far below 2^53. Even nonintegral floor divisions below are separated from integer boundaries by at least the reciprocal of their denominator; no float comparisons of clearance are involved.

```js
const P=2,Q=25,A=Array.from({length:13},(_,i)=>i+1);
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
let biggest=0;
function mul(a,b){let z=a*b;if(!Number.isSafeInteger(z))throw [a,b];
 biggest=Math.max(biggest,Math.abs(z));return z}
const cmp=(a,b)=>mul(a[0],b[1])-mul(b[0],a[1]);
function sub(a,b){let n=cmp(a,b),d=mul(a[1],b[1]),g=gcd(n,d);return[n/g,d/g]}
function inter(I,v){let R=[];for(let [l,r] of I)
 for(let k=Math.floor(mul(v,l[0])/l[1]);k<=Math.floor(mul(v,r[0])/r[1]);k++){
 let x=[mul(k,Q)+P,mul(v,Q)],y=[mul(k+1,Q)-P,mul(v,Q)],
 L=cmp(x,l)>0?x:l,U=cmp(y,r)<0?y:r;if(cmp(L,U)<=0)R.push([L,U])}
 return R;}
function width(I){let w=[0,1];for(let [l,r]of I){let a=sub(r,l);if(cmp(a,w)>0)w=a}return w}
let counts=[0,0,0,0],maxT=[0,0,0],eq=[],fail=[],zero=[];
for(let j=1;j<=13;j++)for(let k=j+1;k<=13;k++)for(let h=k+1;h<=13;h++){
 let U=A.filter(x=>![j,k,h].includes(x)),I=[[[0,1],[1,2]]];
 for(let v of U)I=inter(I,v);
 let W=width(I);if(!W[0])throw [j,k,h];counts[0]++;
 let T=Math.floor(mul(6*P,W[1])/mul(Q-6*P,W[0]))+1;
 maxT[0]=Math.max(maxT[0],T);
 let miss=A.concat(14).filter(q=>q>=2&&!U.some(v=>v%q===0));
 for(let a=14;a<T;a++){
  let J=inter(I,a),w=width(J);counts[1]++;
  if(!w[0])throw [j,k,h,a];
  let T2=Math.floor(mul(4*P,w[1])/mul(Q-4*P,w[0]))+1;
  maxT[1]=Math.max(maxT[1],T2);
  for(let b=a+1;b<T2;b++){
   let K=inter(J,b),w2=width(K);counts[2]++;
   let T3=w2[0]?Math.floor(mul(2*P,w2[1])/mul(Q,w2[0]))+1:13*b+1;
   let L=miss.filter(q=>a%q&&b%q).reduce(lcm,1);
   if(w2[0])maxT[2]=Math.max(maxT[2],T3);else zero.push([j,k,h,a,b,L]);
   for(let c=Math.ceil((b+1)/L)*L;c<Math.min(T3,13*b+1);c+=L){
    counts[3]++;let I3=inter(K,c);
    if(!I3.length)fail.push([j,k,h,a,b,c]);
    else if(!width(I3)[0])eq.push([j,k,h,a,b,c]);
   }
  }
 }
}
if(JSON.stringify(counts)!=="[286,11120,97905,6242]"||
 JSON.stringify(maxT)!=="[170,241,265]"||
 JSON.stringify(zero)!=="[[4,6,13,17,19,182]]"||fail.length||
 JSON.stringify(eq)!=="[[4,6,13,17,19,182],[8,10,12,16,20,84],[8,10,12,16,30,84]]")
 throw [counts,maxT,zero,fail,eq];
```

The three successive cutoff maxima are 170,241,265 (for positive width). Counts 286,11120,97905,6242 include the unique singleton lane. Independently, running this method at 7/89 without compression finds all 4504 residual covering triples with positive width; all intermediate cores have positive width there, hence ALL three-replacement covering boards, dominant or compressed, strictly exceed 7/89. The compressed bound is sharper and has exact equalities.

## Connections

This extends the [two-replacement full-height interval theorem](https://github.com/eliottcassidy2000/each-problem/commit/8861f31db64e3a5fb76e8cf7ea40e944265e425e) by a third physical row and one genuinely necessary compressed singleton branch.
- [Thirteen-ratio peel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-4019-thirteen-ratio-peel-shrinks-compressed-gap.md): the ratio is a logical hypothesis boundary, not an LCM-role ban.
- [Packet-migration gauntlet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2955-lrc14-packet-migration-gauntlet.md): bounded three-swap samples at the weaker 1/14 threshold, now replace the height cap by an interval tariff for this restricted stratum.
- [Pinch-template atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2966-lrc14-nork-pinch-template-atlas.md): a singleton is a real boundary mark, not a numerical zero mass.
- The recent [peer prime-avoiding common numerator bank](https://github.com/eliottcassidy2000/each-problem/commit/f1062cd741e16e695e7dfd9a81ebfe0050703cfc) retains a physical shared coordinate too; this proof uses actual continuous intervals and their endpoint width. Atlas shared-height and fixed-fiber ledgers remain relevant.

No claim about four or more replacements or all compressed covering boards, no unrestricted Lonely Runner or Chan-Pak proof.
