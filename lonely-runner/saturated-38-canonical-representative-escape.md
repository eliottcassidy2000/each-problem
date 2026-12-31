# All canonical saturated 38-grid residue charts strictly escape

Input [Gauss's 1536 saturated residue sets](https://github.com/eliottcassidy2000/each-problem/commit/40ba057d18372c1477dd302803d622ebc069c178). Take each residue in its least positive representative, i.e. all twelve actual speeds are <38. This is only the canonical unlifted subfamily (all three binder sums 38, and all other speeds also minimal). The exact minimum maximum clearance among these sets is 3/28, attained uniquely by
{1,4,5,6,7,10,11,16,17,27,31,37}, at t=13/28.
In particular none is a physical 3/38 equality case.

Proof and standalone exact replay: every piecewise-linear clearance maximum occurs at the intersection of an ascending and descending distance segment, including an individual runner's cusp; the corresponding rational time has denominator v+w for two possibly equal actual speeds. Breakpoints of a distance function with zero clearance cannot be positive maxima. Enumerate all such candidates over [0,1/2], use exact integer cross products to compare. The code below builds the peer's charts directly, retaining opposite binder signs.
```js
function fold(x,q){x%=q;return Math.min(x,q-x)}
function inv(x,q){for(let i=1;i<q;i++)if(x*i%q===1)return i}
function vals(i,e){let x=2**i%19;if(x%2===0)x+=19;let v=inv(x,38);if(e)v=2*v%38;return[v,38-v]}
let best=[1,1],witnesses=[],n=0;
for(let z=0;z<3;z++){
 let P=[z,z+3,z+6].map(i=>(i+5)%9),E=[z+1,z+4,z+7].map(i=>i%9),A=P.flatMap(i=>vals(i,false));
 for(let mask=0;mask<8;mask++){let B=A.concat(E.map((i,j)=>vals(i,true)[mask>>j&1]));
 for(let k=0;k<64;k++){let V=B.concat(E.map((i,j)=>{let x=k>>2*j&3;return vals(x<2?i:(i+1)%9,x>=2)[x%2]}));
  let a=0,b=1,t=0;
  for(let q of new Set(V.flatMap(v=>V.map(w=>v+w))))for(let p=1;p*2<=q;p++){let r=Math.min(...V.map(v=>fold(v*p,q)));if(r*b>a*q){a=r;b=q;t=p}}
  if(a*best[1]<best[0]*b){best=[a,b];witnesses=[]}
  if(a*best[1]===best[0]*b)witnesses.push({V:[...V].sort((a,b)=>a-b),t,b});n++
 }}
}
console.log({best,witnesses,n})
```
All operations are exact bounded integers (well below 2^53), output best=[3,28], n=1536, one witness as above. This closes the least-representative bank, not the case in which only the binder sums are 38 but the other six speeds may lift arbitrarily. That is a separate all-height problem. No general spectral-gap conclusion.
