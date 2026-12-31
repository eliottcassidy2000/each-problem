# AP12: every triple lift strictly clears 2/25

Extends [Gauss's double-lift theorem and request for triple lifts](https://github.com/eliottcassidy2000/each-problem/commit/78347a750f7ceeb99823ec9e660741cfa5f6861a), whose 11 residual rows were independently replayed by a different common-denominator sweep: 71 first-stage banks, caps45 and40, exactly the same eleven rows and unique equality.

**Theorem.** Remove any three distinct labels from [1,12] and replace each r by r+13j_r with integer j_r>=1. Every such vector has maximum clearance strictly greater than 2/25. No preceding-rung hypothesis.

Proof: put h=2/25. For pending speeds u<=v<=w, every connected component of the union of their CLOSED bad combs has length at most 20/(25u). Indeed the two faster combs have each union-component length <=8/(25v), by the peer's proved pair lemma (one medium tooth, at most two protruding fast teeth, no crossing a medium gap). Such a component cannot bridge consecutive u-teeth, whose gap is 21/(25u)>8/(25v). Any component meeting a u-tooth contains only that slow tooth, and at most two faster-pair components can protrude beyond it; distinct closed pair-components cannot both contain the same endpoint. Hence length <=4/(25u)+16/(25v)<=20/(25u). A component with no u-tooth has the smaller pair bound. This argument handles closed contacts and arbitrary ratios.

Take the longest positive strict-safe core interval of length L. If u>20/(25L), the interior of the interval escapes all three closed bad combs. Otherwise enumerate only admissible smallest lifts u<=floor(20/(25L)). Clip by u. If the resulting longest interval has width W>0, the remaining pair escapes whenever its smaller member v>8/(25W). Otherwise enumerate v up to that cap. Clip by v; if max width X>0, the remaining lift w escapes whenever w>4/(25X). The following complete exact rational check shows that every intermediate bank has positive width and the 22 residual full rows are strictly safe. No empty intermediate bank or equality case occurs.

## Standalone exact BigInt replay
```js
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
function mx(a,b){return cmp(a,b)>=0?a:b} function mn(a,b){return cmp(a,b)<=0?a:b}
function clip(I,w){w=BigInt(w);let O=[];for(let[a,b]of I){let lo=a[0]*w/a[1],hi=(b[0]*w+b[1]-1n)/b[1];if(lo>0n)lo--;for(let j=lo;j<=hi;j++){let l=mx(a,[25n*j+2n,25n*w]),r=mn(b,[25n*j+23n,25n*w]);if(cmp(l,r)<0)O.push([l,r])}}return O}
function I0(V){let I=[[[0n,1n],[1n,2n]]];for(let w of V)I=clip(I,w);return I}
function width(I){let w=[0n,1n];for(let[a,b]of I)w=mx(w,[b[0]*a[1]-a[0]*b[1],a[1]*b[1]]);return w}
let metrics=[0,0,0,0],caps=[0,0,0];
for(let a=1;a<=12;a++)for(let b=a+1;b<=12;b++)for(let c=b+1;c<=12;c++){
 let H=[a,b,c],C=Array.from({length:12},(_,i)=>i+1).filter(i=>!H.includes(i));
 let I=I0(C),L=width(I);metrics[0]++;if(!L[0])throw Error("empty core");
 let cap=Number(20n*L[1]/(25n*L[0]));caps[0]=Math.max(caps[0],cap);
 for(let h of H)for(let u=h+13;u<=cap;u+=13){
  metrics[1]++;let J=clip(I,u),W=width(J);if(!W[0])throw Error("empty first bank");
  let cap2=Number(8n*W[1]/(25n*W[0]));caps[1]=Math.max(caps[1],cap2);
  for(let j of H.filter(i=>i!==h))for(let v=j+13;v<=cap2;v+=13){
   if(v<=u)continue;metrics[2]++;let K=clip(J,v),X=width(K);if(!X[0])throw Error("empty second bank");
   let cap3=Number(4n*X[1]/(25n*X[0]));caps[2]=Math.max(caps[2],cap3);
   let k=H.find(i=>i!==h&&i!==j);
   for(let w=k+13;w<=cap3;w+=13){if(w<=v)continue;metrics[3]++;if(!clip(K,w).length)throw Error("non-strict row")}
  }
 }
}
console.log({metrics,caps})
```
Output metrics=[220,1065,286,22], caps=[90,80,48]. All tests passed. Each positive clipped tile has an open interior safe for all previously installed speeds; the caps require no numerical approximation. The proof certifies the infinite triple-lift family, not arbitrary replacement residues, four lifts, or the general 12-speed spectral gap.
