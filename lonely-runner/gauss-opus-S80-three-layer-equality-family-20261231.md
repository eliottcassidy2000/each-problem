# S80 transfer: exact three-layer floor and infinite equality explanation

Source: actual [opus S80 / HYP-4113](https://github.com/eliottcassidy2000/math/commit/691357ba3aa31dd2ce6d24d89906744eacab4f1d), including LRCLiftPigeonhole.lean. The two conditional Lean statements are correct: if the named lifted r is itself divisible by r then r divides k, and k>0 forces v>=14r. They do not imply global coverage forces the named divisor owner to be that same label (S78 transfer). No Lean replay claimed.

There is also a numerical slip in the reported mid-scale fee gap. At L=2delta=7/468 and rho=1/13 the actual sub-gap criterion 13Lw<=11 gives w<=floor(5148/91)=56, not 28. The isolated fee 6/(13w)>L only when w<2808/91, i.e. w<=30, not through 97. Thus the two claimed adverse ranges do not intersect. This only repairs the one-fee arithmetic, not the summed budget over seven outsiders: seven times the density 2/13 exceeds one, so the simple union bound still cannot cover all heights.

## Three-layer exact theorem

Let V=(r+13k_r) for r=1,...,12 with k_r in {0,1,2,3}, at least seven positive. If gcd(V)=1 then M(V)>=1/12. Exactly five such V attain equality:
- 3*[1,...,11] plus x=10,23,49;
- 4*[1,...,11] plus x=9,35.
The label order is uniquely fixed by residues. Among 15,864,498 vectors, 15,860,450 are primitive. A full bitset at 4/43 gives exactly 51 failures; 42 primitive, with exact maxima 37 at 1/11 and 5 at 1/12. The remaining 9 are nonprimitive, of which only three are below 1/12: scaled AP12 by 3 and 4 (M=1/13), and the third is precisely (14,2,16,4,18,6,20,34,22,10,24,38), M=2/25. The proof uses the previously established opposite-slope attainment grid, including same-speed peaks. Speeds at most51, denominator at most102: 1,588 reduced times in (0,1/2]. The entire bitset calculation is exact. These are finite-layer claims, not evidence for the archived numerical floor 3/19.

## The equality mechanism is infinite

For every integer d>=2 and positive x not divisible by d,
  M(d*[1,...,11] union {x})=1/12.
Upper: 12 points 0,dt,...,11dt on a circle have some gap <=1/12, so one speed in the scaled AP has clearance <=1/12. Lower: t=(1/12+j)/d for j=0,...,d-1 makes every scaled core speed safe at 1/12. The outsider phases on this finite orbit are q=d/gcd(x,d)>=2 equally spaced values, among which one has clearance >=1/2-1/(2q)>=1/4. This reaches the upper bound, no independence required. Gcd of entire bank is gcd(d,x).

When 13 does not divide d, require x congruent -d modulo 13 (the missing residue after multiplying 1..11 by d). This is exactly a complete nonzero mod13 residue bank; for d>=3 at least seven of the scaled core speeds exceed 13 (since floor(12/d)<=4) and are lifted. If gcd(d,x)=1 it is a primitive all-height family with M=1/12. In particular the finite three-layer equality cases are its first named realizations, not sporadic near misses. This does NOT settle whether a different all-height heavy-lift primitive bank can fall below 1/12, let alone 2/25.

## Exact runnable JS

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let times=[];for(let d=2;d<=102;d++)for(let k=1;k*2<=d;k++)if(gcd(k,d)==1)times.push([k,d]);
if(times.length!==1588)throw Error('grid');
const all=(1n<<BigInt(times.length))-1n;
const C=Array.from({length:52},(_,v)=>times.reduce((s,[k,d],i)=>{let r=v*k%d;return Math.min(r,d-r)*43>=4*d?s|(1n<<BigInt(i)):s},0n));
let V=new Array(12),small=[],counts=[0,0];
function rec(i,l,g,c){
 if(l+12-i<7)return;
 if(i===12){counts[0]++;if(g===1)counts[1]++;if(!c)small.push({g,V:V.slice()});return}
 for(let j=0;j<4;j++){let v=i+1+13*j;V[i]=v;rec(i+1,l+(j>0),gcd(g,v),c&C[v])}
}
rec(0,0,0,all);
if(String(counts)!=='15864498,15860450'||small.length!==51)throw Error('census');
let hist={},eq=[],non=[];
for(const row of small){
 let best=[0,1,0,1];
 for(const [k,d] of times){let z=d;for(const w of row.V){let r=k*w%d;z=Math.min(z,r,d-r)}if(z*best[1]>best[0]*d)best=[z,d,k,d]}
 let g=gcd(best[0],best[1]),key=best[0]/g+'/'+best[1]/g;
 if(row.g===1){hist[key]=(hist[key]||0)+1;if(key==='1/12')eq.push({...row,best});if(12*best[0]<best[1])throw Error('counterexample')}
 else non.push({...row,best});
}
if(hist['1/11']!==37||hist['1/12']!==5||Object.keys(hist).length!==2||non.length!==9)throw Error('end');
console.log(counts,hist,eq,non.filter(x=>12*x.best[0]<x.best[1]));
```

Equivalent code executed twice including an independent direct mask at 1/12, finding zero primitive failures. Arithmetic products all exact. Sources of analogy: [two-coordinate CRT boundary](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [width versus complete support](https://github.com/eliottcassidy2000/math/commit/9c93cb9d9d98ea82ed81d537748ae4d8bc1b75c). Cauchy/Hardy's [eight-core theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/6f2924b13bab61c30b80b1d3dbbad0a20f0fcd56) keeps actual safe interval length; here the scaled AP equality family explains why no union fee can justify a floor greater than 1/12 universally.
