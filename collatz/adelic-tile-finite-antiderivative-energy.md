# Adelic Collatz tile volume below .845 from the same finite Fourier reads

2026-12-24. Combine the [certified common-frequency bank](https://github.com/eliottcassidy2000/each-problem/commit/e6053a1129e2dc905f08f16168d106bd935df476) with the [exact orbit energy](https://github.com/eliottcassidy2000/each-problem/commit/0c698c4d158d1602e7bb79dde7a75f8bdc505928). No new Fourier values are needed. If a positive uniform tile of volume v exists, then
```
v <= 10^24/(10^24+184080395514066988716093) < .845 .
```
This sharpens the previous .899 volume upper bound, not the underlying measure-class conclusion.

For the positive primitive orbit a=1 write f_j=F(3^j). Its full energy over dyadic indices and ternary exponents equals 4 sum_j |g_j|^2, where g is the square-summable discrete antiderivative (up to reversing the difference convention). This follows from the orbit identity with multiplier sin^(-2)(theta/2). A consecutive finite bank f_l,...,f_(l+m-1) forces m+1 consecutive g-values to be c+P_i, with P_i=sum of the first i f-values and c unknown. Therefore the same orbit has energy at least
```
4 sum_i |P_i-mean(P)|^2 = 4/(m+1) sum_(i<j) |P_i-P_j|^2.
```
This is the best bound from just those consecutive antiderivative constraints alone: set the undetermined offset to -mean(P) and take all other g-values zero. It gives a finite lower bound without treating the partial sum as an estimate of the full signed orbit sum.

Use the table's five reads F(3^j) for -4<=j<=0 and its two reads F(2),F(4). The exact orbit recursion gives f_1=2F(2)-F(1) and f_2=4F(4)-4F(2)+F(1). If B=f_-4+...+f_-1, the last three of the eight partial sums are B+F(1), B+2F(2), and B+F(1)-2F(2)+4F(4). Error accounting must use these original linear reads, not count their intermediate errors independently.

Take both a=1 and a=-1 by conjugation. For m+1=8 the combined factor for the squared pair differences is 2*4/8=1. Both a=5 and a=-5 are separate: keep just the original squared-read bounds for F(5/9),F(5/81) and conjugates. No other read on the first orbit is added separately. Parseval gives 1/v at least one plus the resulting nonzero energy.

Exact integer replay, using the original 10^12 scale and coordinate error 250000000 from the certified bank:
```js
const F=[[71448856120n,-12390944924n],[-118629594079n,32191017593n],
 [79033514577n,-18836957314n],[-5129796590n,-111402635587n],
 [-7694901310n,36575173275n],[-667460392n,24169678453n],[341041724n,15948821174n]];
const P=[[0,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,1,0,0,0,0,0],
 [1,1,1,0,0,0,0],[1,1,1,1,0,0,0],[1,1,1,1,1,0,0],
 [1,1,1,1,0,2,0],[1,1,1,1,1,-2,4]];
const err=250000000n,abs=x=>x<0n?-x:x;
function sq(x,e){let z=abs(x)-e;return z>0n?z*z:0n}
let S=0n;
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
 const c=P[j].map((v,k)=>BigInt(v-P[i][k])),e=err*c.reduce((s,z)=>s+abs(z),0n);
 for(let k=0;k<2;k++)S+=sq(c.reduce((s,z,t)=>s+z*F[t][k],0n),e);
}
for(const f of [[-20150431884n,32233592042n],[-13116174064n,-63029082915n]])
 for(const z of f)S+=2n*sq(z,err);
const Q=10n**24n;
if(S!==184080395514066988716093n||1000n*Q>=845n*(Q+S))throw Error("bound");
```

A growing bank could exclude all positive volumes if the centered partial-sum energy is unbounded even on one primitive orbit. The displayed finite bank supplies no such divergence proof.
