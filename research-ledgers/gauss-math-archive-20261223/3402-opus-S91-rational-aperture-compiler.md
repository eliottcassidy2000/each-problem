# S91: unconditional rational-aperture close-cluster compiler, all small-base strata

Transfer 3402, [opus:2026-07-05:S91 / HYP-4196](https://github.com/eliottcassidy2000/math/commit/af32825912730b63d758e5bc9b5faeeae0c6c210). The archived zone subtraction assumes an unproved universal resonance localization, and the swap-starvation argument still needs a valid global charging rule. Instead, the following finite rational witness bank works for arbitrary offset patterns at explicit ratio thresholds; it does not use a desert-zone catalogue at all.

## General aperture theorem

Let the target clearance be h=1/H, a base B of positive integers, and c distinct integer offsets 0=d0<...<d_(c-1)=D giving speeds W+d_i, with V=W+D/2. Fix a reduced t0=p/q. All frozen offset phases d_i*p/q are on the q-grid. Regardless of their labels, the largest circular gap G is at least ceil(q/c)/q: there are at most c occupied sites, and their circular distances in units of 1/q sum to q.

Subtracting the common phase Dt0/2 leaves the same gap among e_i*t0 with e_i=d_i-D/2. If G>2/H and V>D/[2(G-2/H)], then during the full reference interval |t-t0|<=1/(2V) every offset phase moves by at most D/(4V). The center theta of that frozen gap stays farther than 1/H from all e_i*t, since G/2-D/(4V)>1/H. The phase -Vt traverses the circle in that same interval and attains theta at some actual t. This is a strict common tail witness. It is simultaneously base-safe if every v in B has margin ||vp/q||-1/H>v/(2V).

Define the rational number

    A_H,c(B;p,q) =
       max( Hq/[2(H ceil(q/c)-2q)],
            max_{v in B} Hqv/[2(c-1)(H dist_q(vp)-q)] ).

Use only rows with positive denominators. Since D>=c-1, V>A*D implies both conditions. Nothing here assumes that the frozen configuration remains a net, or that a physical coverage component localizes at a small denominator. This is an existence proof of an actual time from one marked rational phase and its available aperture.

## All base banks, h=1/13

For each c=7,...,11 choose every B subset of [1,12] of size 12-c. Enumerate q<=100 and reduced 0<p/q<=1/2, retaining only H ceil(q/c)>2q. The exact maximum over B of the minimum A is:
| tail c | base size | base count | rational rows | sufficient V/D (strictly greater) | worst base and one row |
|--:|--:|--:|--:|--:|--|
|7|5|792|304|65/4|1,8,9,10,11 at 7/15|
|8|4|495|48|221/10|4,9,10,11 at 1/17|
|9|3|220|24|247/2|10,11,12 at 1/19|
|10|2|66|13|143/8|5,12 at 3/11|
|11|1|12|8|65/6|12 at 1/5|

For c=9 every base OTHER than {10,11,12} is already covered with V/D>143/8. For c=7 this significantly improves the earlier general V>39D bound in [S89](https://github.com/eliottcassidy2000/each-problem/commit/2efe37b13c7abfdf6668e9f12dab768d6b53ba4f). For c>=8 the new theorem avoids the false universal full-bank span bound found in [S88](https://github.com/eliottcassidy2000/each-problem/commit/ee1d87faed732c85b799d9491e4162b9fce20944). It closes every listed fixed-base stratum **in the explicit near-equal ratio regime**, including all gcd types. Wider clusters remain separate; this is not a full bounded-box reduction.

## Same compiler at h=1/14

For B subset of [1,13], size 13-c, the analogous exact finite bank gives:
| c | B size | base count | rows | V/D threshold | example worst base / phase |
|--:|--:|--:|--:|--:|--|
|7|6|1716|1324|161/10|1,8,9,10,11,13 / 8/23|
|8|5|1287|111|119/8|5,7,8,9,10 / 1/17|
|9|4|715|34|133/4|1,10,11,12 / 3/19|
|10|3|286|19|91/2|5,11,12 / 2/13|
|11|2|78|14|91/2|5,12 / 2/13|
|12|1|13|12|35/4|12 / 1/5|

In the c=7 row at H=14 the admissible q-bank can be infinite; this finite search is just a sufficient cut. No sharpness of these ratios for actual runner families is claimed. All ratios here are exact for the specified truncated rational certificate bank. A complete base with zero labels may use q=2 immediately, or be handled by the ordinary common rotation.

## Exact replay in integer arithmetic (run for both tables)

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function red(n,d){let g=gcd(n,d);return [n/g,d/g]}
const gt=(a,b)=>a[0]*b[1]>b[0]*a[1],max=(a,b)=>gt(a,b)?a:b;
function census(H,c){
 let N=H-1,b=N-c,bank=[],rows=[];
 for(let q=2;q<=100;q++){
  let g=Math.ceil(q/c),u=H*g-2*q;if(u<=0)continue;
  for(let p=1;2*p<=q;p++)if(gcd(p,q)===1)bank.push({p,q,ratio:red(H*q,2*u)});
 }
 for(let mask=0;mask<(1<<N);mask++){
  let B=Array.from({length:N},(_,i)=>i+1).filter(v=>mask>>(v-1)&1);
  if(B.length!==b)continue;let best=null;
  for(let {p,q,ratio} of bank){
   let A=ratio,valid=true;
   for(let v of B){
    let x=p*v%q,s=H*Math.min(x,q-x)-q;
    if(s<=0){valid=false;break}
    A=max(A,red(H*q*v,2*s*(c-1)));
   }
   if(valid&&(!best||gt(best.A,A)))best={p,q,A};
  }
  if(!best)throw Error(B);rows.push({B,best});
 }
 rows.sort((a,b)=>b.best.A[0]*a.best.A[1]-a.best.A[0]*b.best.A[1]);
 return {c,count:rows.length,bank:bank.length,worst:rows.slice(0,5)};
}
for(let H of [13,14])for(let c=7;c<=H-2;c++)console.log(H,c,census(H,c));
```

Connections: [Erdos's harmonic-mean far peel](https://github.com/eliottcassidy2000/each-problem/commit/e7d545af4c692ff43bca7fc0db331b122ce72ef9) uses actual margin on a named base, complementing this midpoint-cluster method; the rational aperture loses no independent tooth fee. [Euclid's cyclic capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/0d044ee44485cdd5a87a7a34090ab7b794845bbc) concerns full orbit occupancy, whereas this argument needs just one grid gap. Three archive lenses: [mixed-precision gluing tariff](https://github.com/eliottcassidy2000/math/commit/e3fd78a3acfd4429ca74063e3b59eb87911c3b5a), [weighted collar meetings](https://github.com/eliottcassidy2000/math/commit/30e48623201a497d2fb68f2fd14a7c380f7788e6), [proper Fourier projection veto](https://github.com/eliottcassidy2000/math/commit/77dffff5a6f8beab455bf5b8d1c4ff9b6e3e2fc1).
