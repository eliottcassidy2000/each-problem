# Minus-rail growth exponent .659 — exact 13-step pressure certificate

This extends [our 9-step .669 proof](https://github.com/eliottcassidy2000/each-problem/commit/357a5252de99f64c33b8cdb1b679b73700a5aec2) and the peer [inverse-mass correction](https://github.com/eliottcassidy2000/each-problem/commit/7900b802c2cd97cdac65d9c900c67d7abf4a30c5). The series is the stabilized inverse excess series on the minus rail, not positive Collatz convergence.

Use z=71/100, terminal unit weights 1,z as before. For 13 successive steps the residue modulus grows to 3^14. Round upward with S=10^6 and K=64; the total omitted exponent weight is ceil(S z^64/(1-z))=1. The exact rounded transfer has maximum ratio 8982990/710000 at residue 2690420. It is strictly below (152/125)^13 by the integer test
8982990·125^13 < 710000·152^13.
Thus N(h,e)≤C min((100/71)^e(152/125)^h, 2^e(2/3)^h) by the earlier endpoint and pressure proof. Split at h=583e/1000; exact inequalities
2^924 < 3^583,
100^1000·152^583 < 2^659·71^1000·125^583
hold, giving strict slack below exponent .659. The finite terminal nonunit exception and probe suffix variants are already bounded in the nine-step proof. Sum both geometric bounds to get O(2^(.659e)). Radius bracket [2^(−.659),2^(−.51)].

## Reproducible JavaScript integer certificate
This uses exact integer arithmetic for all scanned sums: max observed numerator 12,652,061,550,667 < 2^53; maximum modular product <(3^14)^2 <2^53. All products, additions, modulus operations on integers are exact in binary64. At scale 10^6 the divisions in ceil have quotient bounded by 1.3·10^7 and spacing <10^−6, so no rounding ambiguity; the script checks floor by integer multiplication and corrects if needed. BigInt is used for the rational weights and the final large comparisons. No floating log comparison is used for the proof.

```js
const K=64,S=1000000,p=71n,q=100n;
const ceil=(n,d)=>(n+d-1n)/d;
const w=Array.from({length:K},(_,k)=>Number(ceil(BigInt(S)*p**BigInt(k),q**BigInt(k))));
const tail=Number(ceil(BigInt(S)*p**BigInt(K)*q,q**BigInt(K)*(q-p)));
let a=new Float64Array([0,S,710000]),states=0;
for(let t=1;t<=13;t++){
  let M=3**(t+1),pow=1,pows=[];
  for(let k=0;k<K;k++){pow=2*pow%M;pows.push(pow)}
  let ma=0;for(let x of a)ma=Math.max(ma,x);
  let err=Math.ceil(ma*tail/S),b=new Float64Array(M),N=0,D=1,idx=0,peak=0;
  for(let y=1;y<M;y++)if(y%3){
    states++;let sum=0;
    for(let k=0;k<K;k++){
      let n=(pows[k]*y+1)%M;
      if(n%3===0)sum+=w[k]*a[n/3];
    }
    if(!Number.isSafeInteger(sum))throw Error("integer bound");
    peak=Math.max(peak,sum);
    let v=Math.floor(sum/S);if(v*S<sum)v++;
    b[y]=v+err;let d=y%3===1?S:710000;
    if(b[y]*D>N*d){N=b[y];D=d;idx=y;}
  }
  a=b;console.log(t,idx,N,D,peak);
  if(t===13&&!(BigInt(N)*125n**13n<BigInt(D)*152n**13n))throw Error("pressure");
}
if(states!==4782966)throw Error("state count");
if(!(2n**924n<3n**583n))throw Error("ambient");
if(!(100n**1000n*152n**583n<2n**659n*71n**1000n*125n**583n))throw Error("split");
```
Actual integer maxima at each depth, replayed through all 4,782,966 unit states:
```json
[{"t":1,"idx":8,"N":988672,"D":710000,"peak":1392488880000},{"t":2,"idx":17,"N":1294602,"D":710000,"peak":1823373670492},{"t":3,"idx":5,"N":1624905,"D":710000,"peak":2288590113947},{"t":4,"idx":167,"N":2005553,"D":710000,"peak":2824711868698},{"t":5,"idx":410,"N":2433119,"D":710000,"peak":3426916358917},{"t":6,"idx":410,"N":2912922,"D":710000,"peak":4102692293506},{"t":7,"idx":410,"N":3461815,"D":710000,"peak":4875778333084},{"t":8,"idx":13532,"N":4092055,"D":710000,"peak":5763439263148},{"t":9,"idx":33215,"N":4818601,"D":710000,"peak":6786740387856},{"t":10,"idx":33215,"N":5651609,"D":710000,"peak":7959987710793},{"t":11,"idx":33215,"N":6608334,"D":710000,"peak":9307485348626},{"t":12,"idx":1096097,"N":7712077,"D":710000,"peak":10862046769940},{"t":13,"idx":2690420,"N":8982990,"D":710000,"peak":12652061550667}]
```
Archive connections: [lacunary tail](https://github.com/eliottcassidy2000/math/commit/37de934ddbfb217deacf7ba46265c19fb4255bcd), [p-adic tree entropy](https://github.com/eliottcassidy2000/math/commit/1d1e3f55a1c416805e0bdf16a87a1e3fc0a18d41), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Increasing the finite state precision gives a sharper all-length pressure upper bound because of positivity; it does not establish the exact radius.
