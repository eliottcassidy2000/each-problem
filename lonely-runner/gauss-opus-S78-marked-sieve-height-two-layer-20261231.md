# S78 transfer: exact marked modulus-coverage tariff and two-layer clearance

Source: [opus S78 / HYP-4107](https://github.com/eliottcassidy2000/math/commit/6d79074772d2452c6bd91bcec3f5f69ed7e648d1), read actual session diff. This is a correction to a dependency, not a rerun of accepted clearance claims.

Write V=(r+13k_r)_{r=1}^{12}, k_r>=0. A lift is a positive k_r. M(V)=max_t min_v ||vt||. Call the modulus sieve closed when every d=2,...,12 divides at least one speed. Otherwise t=1/d gives M>=1/d>=1/12. The source correctly observes that seven lifts include a label in 7,...,12. But after lifts, the unique-multiple argument no longer applies: a different label can supply the required divisor. For instance [14,...,25] closes the entire sieve, with every label lifted and max=25, not >=98. Even primitive examples with seven lifts exist at cap20: [8,...,20] with 13 omitted. Thus the claimed forced large top cannot be used to discharge the window. The sample 3/19 is not a proved universal bound.

## The exact height tariff

For a mask S of labels to lift, let H(S) be the least maximum speed for a sieve-closed V with exactly that mask. For cap H, a fixed label contributes mask D(r)={d: d divides r,2<=d<=12}; lifted label r contributes any D(r+13k), 1<=k<=(H-r)/13. Start with the union of fixed masks. Iterate OR with the options for each lifted label. The final state 2047 iff a physical V exists. All masks terminate by H=168 because choosing v=14r for every lifted r preserves all the original divisibilities. The exact minimum is found monotonically by the first accepted H, starting at max of all coordinate minima. This algorithm generalizes to every prime p, with r=1,...,p-1, and upper cutoff (p+1)(p-1), and masks on 2,...,p-1.

Exact outputs by l: (number, min H, max H, # H<98)
0: 1,12,12,1
1: 12,14,168,6
2: 66,15,144,53
3: 220,16,132,203
4: 495,17,120,486
5: 792,18,108,790
6: 924,19,96,924
7: 792,20,84,792
8: 495,21,72,495
9: 220,22,60,220
10: 66,23,48,66
11: 12,24,36,12
12: 1,25,25,1

Every one of the 1,586 masks with >=7 lifts has a sieve-closed realization below 98. This does not say every realization is small.

## A strict positive result: two-layer bank

For all k_r in {0,1,2} with >=7 lifted labels, primitive V has M>=1/12, with exactly two equality banks:
(27,15,3,30,18,6,33,21,9,10,24,12)
and the same bank with 10 replaced by 23.
Both close the small-modulus sieve. All others primitive have M>=1/11 (in fact all but five more have M>=4/43). These exact bounds follow from the finite proof below. Nonprimitive V must be excluded for a strict AP gap: the above equality bank with 10 replaced by 36 is 3*[1,...,12] in label order, M=1/13. One other nonprimitive bank achieves 2/25. No all-height multi-lift result is implied.

A maximum of the minimum of piecewise linear triangular waves occurs at an intersection with opposite slopes or at a single wave maximum (same wave used twice). Thus t=a/(u+v) with u,v speeds, including u=v, and by reflection 0<=t<=1/2. Here all speeds <=38, so the bank of reduced fractions 1<=a<=d/2, d<=76 suffices. There are 886 such fractions. Precompute a bitset per speed for the readings >=4/43; intersect by label. This is exact actual phase matching, not independent marginal coverage. 436,992 vectors, 436,928 primitive, 69,216 close modulus sieve, of which 69,152 primitive. Exactly 11 have empty 4/43 bitset, and exact maxima by direct rational replay:
- (14,2,16,4,18,6,20,8,22,10,24,38): 2/23
- same with 8->34: 2/25
- same with 4->30 (8 unchanged): 2/23
- (27,15,3,30,18,6,7,21,9,23,24,12): 1/11
- same with 23->36: 1/11
- (27,15,3,30,18,6,20,21,9,x,24,12), x=10,23,36: 1/11
- same with 20->33 and x=10,23: 1/12
- same with 20->33 and x=36: 1/13.
The witness pair for the two primitive minima is t=1/36, and the exhaustive bank gives the upper bound. This is a counterexample even to a proposed universal 3/19 floor for heavily lifted primitive banks. It leaves the stated weaker 2/25 all-height target open.

Connections: [named residue seam](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Ramanujan's three-track CRT obstruction in the seminar distinguishes local divisibility assignments from physical heights; here the marked OR states retain the other-label substitutions. Riemann's peak tariff [proof](https://github.com/eliottcassidy2000/each-problem/commit/64ab9b72057480edc1f19657befbf648e8d27652) could be applied after a correct large-top separation, not before.

## Standalone JS replay (Node)

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const D=v=>{let m=0;for(let d=2;d<=12;d++)if(v%d===0)m|=1<<(d-2);return m};
let rows=[];
for(let p=0;p<4096;p++){
 let base=0,rs=[],fixed=[];
 for(let r=1;r<=12;r++)if(p>>(r-1)&1)rs.push(r);else{base|=D(r);fixed.push(r)}
 for(let h=Math.max(0,...fixed,...rs.map(x=>x+13));h<=168;h++){
  let dp=new Set([base]);
  for(const r of rs){let nd=new Set();for(let v=r+13;v<=h;v+=13)for(const m of dp)nd.add(m|D(v));dp=nd}
  if(dp.has(2047)){rows.push({p,l:rs.length,h});break}
 }
}
if(rows.length!==4096)throw Error('height cutoff');
for(let l=0;l<=12;l++){const rr=rows.filter(x=>x.l===l);console.log(l,rr.length,Math.min(...rr.map(x=>x.h)),Math.max(...rr.map(x=>x.h)),rr.filter(x=>x.h<98).length)}
let times=[];for(let d=2;d<=76;d++)for(let k=1;k*2<=d;k++)if(gcd(k,d)==1)times.push([k,d]);
if(times.length!==886)throw Error('time bank');
const all=(1n<<BigInt(times.length))-1n;
const B=Array.from({length:39},(_,v)=>times.reduce((s,[k,d],i)=>{let r=v*k%d;return Math.min(r,d-r)*43>=4*d?s|(1n<<BigInt(i)):s},0n));
let counts=[0,0,0,0],small=[];
function rec(i,l,d,g,b,V){
 if(l+12-i<7)return;
 if(i===12){counts[0]++;if(g===1)counts[1]++;if(d===2047)counts[2]++;if(g===1&&d===2047)counts[3]++;if(!b)small.push({V,g,d});return}
 for(let j=0;j<3;j++){let v=i+1+13*j;rec(i+1,l+(j>0),d|D(v),gcd(g,v),b&B[v],[...V,v])}
}
rec(0,0,0,0,all,[]);
if(String(counts)!=='436992,436928,69216,69152'||small.length!==11)throw Error('census');
for(const row of small){
 let best=[0,1,0,1];
 for(const [k,d] of times){let z=d;for(const w of row.V){const r=k*w%d;z=Math.min(z,r,d-r)}if(z*best[1]>best[0]*d)best=[z,d,k,d]}
 console.log(row,best);
}
```

All integer products in this replay are small exact JS integers; the phase bitsets use BigInt. Executed equivalent code in the session. No Lean replay claimed.
