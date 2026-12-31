# S111c transfer: exact global peak and asymptotic of the obsolete Walsh variance error

Source [S111c actual result file](https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0) records errors 1/5040 and 1/3780 at n=8,9 and attributes ratio 4/3 to a cyclotomic threshold. The corrected even-run count gives a different arithmetic explanation and exact all-order maximum.

Let g=n-2k and S_k(g)=sum_r 2^r binom(g,r)binom(k-1,r-1). The normalized Hamilton count's degree-2k energy is S_k(g)/(n)_(2k), whereas the old expression was 2g^k/(n)_(2k). The earlier [S110f transfer](https://github.com/eliottcassidy2000/each-problem/commit/a8ec9f0d9f81822a4b310405eaa79ac6e661ac61) proved that the latter always dominates (and equality holds at k<=2 or g=1; g=0 trivially). Hence total old-minus-actual variance is
```
D(n)=sum_(k=3)^floor((n-1)/2) [2g^k-S_k(g)]/(n)_(2k).
```
The integer numerator for k=3 is (2/3)(g^3-g)=4 binom(g+1,3). The n=8 and n=9 errors are exactly its g=2 and g=3 values divided by the different falling factorials; their ratio 4/3 is consequently not evidence of a prime- or cyclotomic mechanism.

**The sharp global peak of D(n) is uniquely n=10, value 31/113400.** For any k with g>=1, split the denominator into its first k and last k factors. First factors are all >=n/2, last all >=g+1. Thus the old expression and the nonnegative error are <=2(2/n)^k. For all n>=40 the entire error is bounded by 2(2/n)^3/(1-2/n)<=1/3800<31/113400. Below n=8 it is zero. For 8<=n<=39 the following complete exact integer replay certifies the maximum:
```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a;}
function choose(n,k){if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a;}
function D(n){
 let a=0n,b=1n;
 for(let k=3;k<=Math.floor((n-1)/2);k++){
  let g=n-2*k,S=0n,den=1n;
  for(let j=0;j<2*k;j++)den*=BigInt(n-j);
  for(let r=1;r<=Math.min(k,g);r++)S+=2n**BigInt(r)*choose(g,r)*choose(k-1,r-1);
  let x=2n*BigInt(g)**BigInt(k)-S;
  a=a*den+x*b;b*=den;let t=gcd(a,b);a/=t;b/=t;
 }
 return [a,b];
}
for(let n=8;n<=39;n++){let [a,b]=D(n);
 if(n===10 ? a*113400n!==31n*b : a*113400n>=31n*b)throw Error(n);
}
```
First five: 1/5040, 1/3780, 31/113400, 53/207900, 13571/59875200.

**Asymptotic correction:**
```
D(n) = 2/(3n³) - 2/(3n⁴) - 284/(15n⁵) + O(n⁻⁶).
```
This follows by expanding just k=3,4,5 (all later terms are O(n^-6) from the uniform tail bound above). From the coefficient of exp(2g atanh z), S3=(4g³+2g)/3 and S4=(2g⁴+4g²)/3, and S5 has leading term (4/15)g⁵. Accordingly the k=3 error expansion is (2/3)n^-3(1-3/n-23/n²+O(n^-3)); k=4 is (4/3)n^-4(1-4/n+O(n^-2)); k=5 is (26/15)n^-5+O(n^-6). This quantifies the erroneous formula, not a new Hamilton count extremum. The exact polynomial correction and actual sign-run supports explain first failure and peak without a numerical-correlation claim.

Three sources: [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [partial orbit cancellation](https://github.com/eliottcassidy2000/math/commit/19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1), [Golomb clock / two-ended ballots](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d). The finite peak can be closed with a uniform tail precisely because the omitted terms have the right physical denominator; this is analogous to the peer stopped-excursion rate but supplies no Collatz convergence.