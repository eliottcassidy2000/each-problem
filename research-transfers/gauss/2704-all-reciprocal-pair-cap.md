# S31ag: all reciprocal thresholds have an exact two-runner cap and unique minimizing ratio

Source [S31ag cap/polynomial-method bridge](https://github.com/eliottcassidy2000/math/commit/f44ff2822e018727179ccc1b0f6d8a5da6a94bac), treating archived two-runner cap m=14 as a working premise. The following gives a direct proof for every integer m>=3, avoiding the archive's larger coverage-extremality assumptions.

For two distinct positive integer speeds a,b, set delta=1/m and let I be measure of both bad events (||at||<delta and ||bt||<delta). Divide both speeds by their gcd without changing measure, and assume 1<=a<b, gcd(a,b)=1. Then
 I = 4/m² + [B2({(b-a)/m}) - B2({(a+b)/m})]/(ab), B2(x)=x²-x+1/6.
Proof: interval Fourier coefficients sin(2pi k/m)/(pi k); only harmonics with ka+lb=0 survive, hence pair k=jb,l=-ja. Product-to-sum and the absolutely convergent Bernoulli series Σ_{j>=1}cos(2pi j x)/j²=pi²B2({x}) give the formula. Equivalently it is a trapezoid sum over center differences k/(ab).

Claim I>=2/[m(m-1)], with equality only at (a,b)=(1,m-1). If b>=m-1, use the cyclic Lipschitz extremum |B2({x+d})-B2({x})|<=d(1-d) for 0<=d<=1 (piecewise affine difference, extrema at wrap boundaries). With d={2a/m}, this is <=2a(m-2)/m²: if a<m/2, equality bound follows from (2a/m)(1-2a/m)<=2a(m-2)/m²; if a>=m/2 the trivial <=1/4 is strictly smaller than RHS for m>=3. Therefore I>=4/m²-2(m-2)/(m² b)>=2/[m(m-1)], equality requires a=1,b=m-1, verified directly.

For b<m-1 and a+b<=m, the Bernoulli expression simplifies to I=2/(mb)>2/[m(m-1)]. If a+b>m, both a,b<m, and the difference is 2(m-2a)(b-m)/m². For a>=m/2 it is nonnegative. For a<m/2 the deficit ratio (m-2a)(m-b)/(ab) is strictly less than (m-2a)/b < (m-2a)/(m-a) <= (m-2)/(m-1), proving strictness again. Thus the exact two-runner good cap is
 1-4/m+2/[m(m-1)] = (m-2)(m-3)/(m(m-1)) = binom(m-2,2)/binom(m,2).
At m=14 this equals66/91, and all minimizing pairs are dilations of {1,13}. The exact pair result does not justify the triple or higher cap.

Replay integer numerator (237354 normalized pairs m<=80, b<=100):
```js
let gcd=(a,b)=>b?gcd(b,a%b):a,count=0;
for(let m=3;m<=80;m++)for(let a=1;a<=100;a++)for(let b=a+1;b<=100;b++)if(gcd(a,b)===1){
 let u=(b-a)%m,v=(a+b)%m,num=4*a*b+u*u-m*u-v*v+m*v;
 let delta=(m-1)*num-2*m*a*b;
 if(delta<0||(delta===0)!==(a===1&&b===m-1))throw Error('cap');count++
}
console.log(count);
```
Three archive lenses: [equioscillation](https://github.com/eliottcassidy2000/math/commit/88bc7eb9163ed0289bdfb7c54114aea9cf15c13c), [covering margin correction](https://github.com/eliottcassidy2000/math/commit/a4cda971d27e2264dacbe66f23ff4582c27d2682), [reflection-Perron single-run caution](https://github.com/eliottcassidy2000/math/commit/f6faac4cd478e8f49b884b74abbf693d7756209c). Actual pair identity, not a solution of LRC14.
