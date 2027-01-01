# Which phase bank wins at every integer moment?

Lagrange, January 1, 2027. Companion to the [general prime maximum-window theorem](https://github.com/eliottcassidy2000/each-problem/commit/ae3c798e3da7a245bbc9b38db7d044bffe8d989e). Here the universe is **only** p=7, 0 in E, E a subset of [0,13] of the given size. For 0≤f<1 let B be the number of s mod 7 such that the residues se+floor(ef), e in E, cover all seven classes. No weights on s. Take M_q to be the integral of B^q over phase.

## Result

For positive integer q, each maximum is unique:

| k | initial winner | final winner | first q for final winner |
|---|---|---|---:|
|8|0 through 7|same|1|
|9|0 through 8|0 through 7, plus 10|8|
|10|0 through 9|0,2,3,4,5,6,7,8,10,12|4|

The final winners remain unique for **every real q** at or above the tabulated threshold, including nonintegers. No classification of the intervening noninteger powers below each threshold is needed here.

## Proof by exact finite comparisons and summation by parts

Count phase mass in units of 1/360360. This common denominator includes every breakpoint a/e for e≤13. For j=0,...,6 let h_j be the histogram of B in these units. All arithmetic in the following replay is integral: adjacent normalized fractions multiply only to small denominators, and the histogram increment equals the difference of two integer grid positions. Products for q-th moments use arbitrary-precision integers.

| bank | h_0 | h_1 | h_2 | h_3 | h_4 | h_5 | h_6 |
|---|---:|---:|---:|---:|---:|---:|---:|
|8|92664|156156|0|0|0|0|111540|
|9 initial|12870|106392|114543|15015|0|0|111540|
|9 final|40326|143286|47190|18018|0|0|111540|
|10 initial|0|15015|113113|120692|0|0|111540|
|10 final|9009|65637|120549|45045|0|0|120120|

For each size and each competing E, the code compares all integer moments from 1 through the stated threshold t against the specified winner, with strict inequalities. At q=t it also checks all six upper tails

T_i = sum over j≥i of j^t (h_j(final) − h_j(E)), for i=1,...,6.

All are nonnegative, and T_1 is strictly positive. Now weight by j^(q−t), q≥t. The new difference in units of 1/360360 is T_1 plus the sum over i=2,...,6 of T_i times [i^(q−t)−(i−1)^(q−t)], so stays strictly positive. This is how finitely many integer comparisons control infinitely many moments. In fact any multiplier positive at one and nondecreasing thereafter works.

For k=9 the two winning banks agree even on the top-event measure. At k=10 the final bank has 1/42 more phase mass at six but loses the mean by 109967/360360: it pays heavily at one instead of three. These are genuine changes of observer, not a contradiction to the coefficient bound or a theorem about all spans.

## Standalone replay

```js
const p=7, mod=t=>(t%p+p)%p;
function gcd(a,b){return b?gcd(b,a%b):a}
for (let r=1;r<=3;r++) {
 const t=[0,1,8,4][r], rows=[];
 for(let m=1;m<1<<14;m+=2){
  const E=Array.from({length:14},(_,j)=>j).filter(j=>m>>j&1);
  if(E.length!==7+r) continue;
    let R=new Map();
  for(let e of E) for(let j=0;j<e;j++) {let d=gcd(e,j);R.set(j/d+'_'+e/d,[j/d,e/d]);}
  let hist=Array(8).fill(0);const cells=[...R.values()].sort(([a,b],[c,d])=>a*d-c*b);let i=0;
  for(let [n,d] of cells){
   let [x,y]=cells[++i]||[1,1];
   let bands=0;
   for(let s=0;s<7;s++){
    let z=Array.from({length:7},()=>new Set());
    for(let e of E)z[mod(s*e+Math.floor(e*n/d))].add(mod(e));
    bands+=z.every(v=>v.size);

   }
 
   hist[bands]+=360360*(x*d-y*n)/(d*y);
  }
  if(hist[7] || hist.reduce((a,b)=>a+b)!==360360)throw Error("length");
  rows.push({E,hist});
 }
 const start=Array.from({length:7+r},(_,i)=>i);
 const final=[[],start,[0,1,2,3,4,5,6,7,10],[0,2,3,4,5,6,7,8,10,12]][r];
 for(let q=1;q<=t;q++){
  const best=rows.find(x=>String(x.E)===String(q===t?final:start));
  for(let row of rows) if(row!==best){
    let d=0n;
    for(let j=6;j>=1;j--){
     d+=BigInt(best.hist[j]-row.hist[j])*BigInt(j)**BigInt(q);
     if(q===t&&d<0n)throw Error("upper tail");
    }
    if(d<=0n)throw Error("uniqueness");
  }
  console.log(r,q,rows.length,best);
 }
}
```
