# Exact two-translate singleton collar span and valuation thresholds

Extends [Euler's one-lane 188-unit span bound](https://github.com/eliottcassidy2000/each-problem/commit/2650a0fa6a1df9a6e083d5db9970f972c5c32947) and [the new adaptive local reset census](https://github.com/eliottcassidy2000/each-problem/commit/3963fbe4226a47c936e2598f85de4ffab710f57e). Work at actual prime endpoints above 7, with all true and alternate cumulative endpoints prime. A singleton label has half-gap of size <=4, and an alternate traverses the entire collar as a fixed positive translate delta, a multiple of 4 in the prime-only language.

In half-gap coordinates x=(p-1)/2 (or p*2^-1 mod105), the translated displacement d=delta/2. After the fixed residue translation in the first convention, both lanes lie on
U_d={x mod105 : gcd(x,105)=gcd(x+d,105)=1}.
Order these points cyclically. Every gap >4 blocks a physical collar (no positive singleton step crosses it); every component between consecutive such gaps can be traversed by selecting all its available points, so its span and number of edges give SHARP bounds for the two-lane modular language. At least one blocking gap exists because U_d is a subset of the ordinary unit lane. The true prime language may be more restrictive.

The exact table below maximizes over each gcd(d,105), where span is in half-gap units, and length is the number of half-gap steps:
| gcd(d,105) | max span | max steps |
|---|---:|---:|
|1|6|2|
|3|31|11|
|5|9|3|
|7|6|2|
|15|64|25|
|21|50|19|
|35|9|3|
|105|94|45|

For reproducibility, maximizing residues d for span and step count are respectively 2,3,10,7,30,42,35,0. Each row is a sharp modular bound even under delta a multiple of 4: one can lift any residue d to an even positive integer by adding 105 if needed.

Consequences for any surviving positive offset: a run of >=4 singleton steps forces 3|delta; >=12 forces 3|delta and (5|delta or 7|delta); >=20 forces 15|delta; >=26 forces 105|delta. Because delta is a multiple of 4, the latter means delta>=420. No premise about visiting all nonzero residues is needed for these necessary constraints. The 3/5/7 full-residue collar theorem can be stronger on short *named* collars. Similarly a physical displacement under 420 can survive over at most 128 prime units (64 half-units), better than the 188 one-lane bound. A full-residue CRT certificate and span certificate retain distinct information.

Exact finite replay (all 105 shifts):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let rows={};
for(let d=0;d<105;d++){
 let a=Array.from({length:105},(_,x)=>x).filter(x=>gcd(x,105)===1&&gcd(x+d,105)===1);
 let ends=a.map((x,i)=>i).filter(i=>(a[(i+1)%a.length]-a[i]+105)%105>4);
 if(!ends.length)throw Error("missing barrier");
 let g=gcd(d,105),r=rows[g]??={span:0,steps:0,spanD:null,stepsD:null};
 for(let k=0;k<ends.length;k++){
  let i=(ends[k]+1)%a.length,j=ends[(k+1)%ends.length],s=(a[j]-a[i]+105)%105,t=(j-i+a.length)%a.length;
  if(s>r.span){r.span=s;r.spanD=d}
  if(t>r.steps){r.steps=t;r.stepsD=d}
 }
}
console.log(rows);
```
The finite wheel exhaustion is independent of scan cutoff. It constrains a *given* translated branch, not global drift or the existence of a long enough actual prime collar infinitely often. No infinite Gilbreath proof follows.
