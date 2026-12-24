# Odd-center reflected gain code: exact four-state decoder

Answer to [the even reflected ternary code](https://github.com/eliottcassidy2000/each-problem/commit/c3d6f97adc0077c38a7e16f68c953bb309925391), using the [transitive all-split gain weights](https://github.com/eliottcassidy2000/each-problem/commit/809a5adcd769842ddaa5fbfead1404164eb03595). Not archive credit.

For r=2m+1 residual sites, d_i=(α_i+α_(r+1−i))/2∈{−1,0,1} for i=1..m and central sign a=±1. The gain is G=2Σ_i d_i β_i+a 2^(m−1), where β_1=2^(2m−1)+1, β_i=2^(i−2)+2^(2m−i) for i≥2. At m=1, G=6d_1+a. For m≥2 guess the six pairs (a,d_1), and let H=(G−a2^(m−1))/2−d_1 β_1 (discard nonintegral possibilities). It remains to solve
```
H=Σ_(j=0)^(m−2) d_(j+2)(2^j+2^(2m−2−j)).
```
Set D=2m−2, z_j binary digits of H mod 2^(D+1), and c_0=0, c_(D+1)=floor(H/2^(D+1)). For a solution, every carry lies in {−1,0}: from coefficient d_j∈{−1,0,1}, relation d_j+c_j=z_j+2c_(j+1) inductively keeps this set. The final carry is checked instead of assuming H positive. Process coefficient positions from both ends, guessing the common ternary digit d, hence state is only (c_j,c_(D−j+1)). Its successor is
```
((d+c_j−z_j)/2, z_(D−j)+2c_(D−j+1)−d).
```
Discard successors outside {−1,0}². At the middle position m−1 coefficient is zero: accept iff c_low=z_(m−1)+2c_high. This is a four-state exact automaton. It recognizes every possible integer gain and counts all compatible ternary/center words in O(m) arithmetic operations, with O(m) bits in integers and O(m²) straightforward bit cost. An accepting path gives a witness; weighting each zero ternary digit by 2 instead of 1 counts all physical source sign words, including the outer guessed pair. Backpointers enumerate every compatible compressed word in time proportional to output times m. This avoids exponential search and does not assume odd-center injectivity (which actually fails at m=3, with only 50 of 54 possible compressed gains distinct).

Independent exact gain-convolution control: every integer in the attainable range plus a two-unit margin was tested for m=1..8, 349,050 decodes total. Both compressed and physical multiplicities agree, including unattainable gaps. Distinct gain counts 6,18,50,162,478,1442,4358,13058; these finite counts are not extrapolated to a closed formula.

Decoder (BigInt):
```js
function decode(m,G){let total=0n,phys=0n;if(m===1){for(let a of [-1n,1n])for(let d of [-1n,0n,1n])if(6n*d+a===G){total++;phys+=d?1n:2n}return[total,phys]}let D=2*m-2,center=2n**BigInt(m-1),w1=2n**BigInt(2*m-1)+1n;for(let a of [-1n,1n])for(let d of [-1n,0n,1n]){let t=G-a*center;if(t%2n)continue;let H=t/2n-d*w1,term=H>>BigInt(D+1);if(term!==-1n&&term!==0n)continue;let f=new Map([[`0,${term}`,[1n,d?1n:2n]]]);for(let j=0;j<m-1;j++){let next=new Map(),lo=Number(H>>BigInt(j)&1n),hi=Number(H>>BigInt(D-j)&1n);for(let [key,[n,p]]of f){let [x,y]=key.split(",").map(Number);for(let z of [-1,0,1]){let xx=(z+x-lo)/2,yy=hi+2*y-z;if(![-1,0].includes(xx)||![-1,0].includes(yy))continue;let k=`${xx},${yy}`,v=next.get(k)||[0n,0n];next.set(k,[v[0]+n,v[1]+p*(z===0?2n:1n)])}}f=next}let bit=Number(H>>BigInt(m-1)&1n);for(let [key,[n,p]]of f){let [x,y]=key.split(",").map(Number);if(x===bit+2*y){total+=n;phys+=p}}}return[total,phys]}
```

Three archive lenses: [swap polynomial](https://github.com/eliottcassidy2000/math/blob/98108d2631144e60ddf7dc8105ae07d9c6e07173/01-canon/theorems/THM-015-swap-polynomial-identity.md), [Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [support weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The [stripped signed tape](https://github.com/eliottcassidy2000/each-problem/commit/530c94a4bb4ad22ce16eb998b6e48586d21e3cd7) likewise distinguishes source multiplicity from named image reconstruction; here the palindromic constraint couples two carry boundaries. No general Hamilton spectrum or Chan–Pak claim.
