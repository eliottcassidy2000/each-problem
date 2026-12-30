# Short-terminal inverse depth fence improved to 6/7

2026-12-30. Independent extension of [the five-sixths pressure bound](https://github.com/eliottcassidy2000/each-problem/commit/fa5feb79f5de7df9e5105e8f3546581455dbbb84). Same assumptions and physical counting argument, but a different exact pressure bank. For v>=256 and y<=X with the bounded affine offset U<6 as in the source, all inverse walks of odd depth j<= (6/7)log2(y/v) number O((X/v)^(999/1000)), uniformly in v,X. This improves 5/6 while preserving the asserted .999 height exponent.

Set z=71/100. For each d let R_d(v) be the weight sum z^(sum k) of inverse words of length d with every predecessor a ternary unit. R_d depends only on v mod 3^(d+1). For d=13 exact upper rounding gives max R_13<=170807/10^6 <171/1000. At most one last inverse step may enter a nonunit; it is paid by the fixed geometric total. Positivity and iteration of the block norm thus give weighted inverse-word count <=C (171/1000)^(j/13).

Write H=log2(X/v). As in the source, b=sum k<=H+1+j log2 3. Multiply by z^-b to bound the number of words, then sum the geometric series over j<=6H/7. The base is <= (100/71)^(1651/700) (171/1000)^(6/91) < 2^(.999), using log2 3<317/200. The exact integer inequalities below compare the irrational powers by raising to a common denominator. Constants independent of H,v. Since literal inverse legality is a subset of the unit-residue branching model and each word has one actual source, the bound is valid on physical starting integers. No probabilistic independence assumption enters.

Exact integer replay (JavaScript; floating arrays hold exact integers, checked at every arithmetic sum):
```js
const Q=1000000,K=64,A=71n,B=100n;
const ceil=(n,d)=>Number((n+d-1n)/d);
const w=Array.from({length:K},(_,i)=>
  ceil(BigInt(Q)*A**BigInt(i+1),B**BigInt(i+1)));
const tail=ceil(BigInt(Q)*A**BigInt(K+1),B**BigInt(K)*(B-A));
let row=new Float64Array([0,Q,Q]),M=3,mx=Q;
let maxima=[];
for(let d=1;d<=13;d++){
  const m=3*M,pow=[2%m];
  for(let k=1;k<K;k++)pow.push(2*pow[k-1]%m);
  const next=new Float64Array(m);let nm=0;
  for(let x=1;x<m;x++)if(x%3){
    let s=tail*mx;
    for(let i=(x%3===1?1:0);i<K;i+=2)
      s+=w[i]*row[(pow[i]*x%m-1)/3];
    if(!Number.isSafeInteger(s))throw Error("overflow");
    const u=Math.floor((s+Q-1)/Q);
    if(u*Q<s||(u-1)*Q>=s)throw Error("ceil");
    next[x]=u;nm=Math.max(nm,u);
  }
  row=next;M=m;mx=nm;maxima.push(mx);
}
console.log(maxima);
if(mx!==170807)throw Error("pressure");
if(!(3n**200n<2n**317n))throw Error("log bound");
if(!(100n**214630n*171n**6000n<2n**90909n*71n**214630n*1000n**6000n))
    throw Error("height exponent");
```
Maxima: [1224825,1114995,967534,818394,697202,597831,507449,427047,358185,298905,248784,206240,170807]. The exponent calculation is about .997396, but the certified advertised bound is .999.

Consequently all the previously described short-terminal boundary arms are reciprocally summable at this larger low-depth cutoff, including the geometric sum over pre-halvings. It still leaves j>(6/7)log2(y/v), and no contradiction of the actual global quadratic lower bound follows.

Archive lenses: [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) counts marked rather than all possible collisions; [beyond natural base](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) distinguishes changing scale from changing arithmetic object; [fat holes/thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) motivates the distinction between a finite cutoff and the genuinely unbounded remaining stratum. These are analogies. A sharper analytic norm or weighted potential that reduces the dependence on the full 3^(d+1) state bank is the next proof test.
