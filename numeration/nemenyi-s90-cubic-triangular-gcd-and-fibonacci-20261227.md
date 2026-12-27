# S90 — a cubic/triangular gcd clock with a sharp first hit at 23

Source: [S90 mystery sequence](https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a). Let a(n)=n+C(n,3)=n(n^2−3n+8)/6, T(n)=n(n+1)/2. The archive's reported gcd peaks 5 and 7 are initial examples of an exact periodic normalized gcd.

Set Q=n^2−3n+8. Then gcd(a,T)=n gcd(Q,3(n+1))/6, because 6a=nQ, 6T=3n(n+1) and Q=(n+1)(n−4)+12. Hence no prime larger than 3 can divide the normalized inner gcd, and its two-adic exponent is min(2,v2(n+1)). Its three-adic exponent is 0 if n=0 mod3, 2 if n=5 mod9, and 1 otherwise. To see the latter: Q≡n²+2 mod3; if 9|n+1 then Q≡12 mod9; if v3(n+1)=1 then Q/3 ≡ (n+1)/3+1 mod3, giving precisely n=5 mod9. For n=1 mod3 the factor 3(n+1) has valuation 1.

Consequently gcd(a,T)/n = 2^min(2,v2(n+1)) * 3^e /6 has exact period 36 (minimal: its maximum is attained precisely at n=23 mod36). The maximum is 6, giving first n=23, then 59,95,131,167,... . This supplies an exact number-theoretic role for 23 and 36, beyond the old a(7)=42 and gcd=14. For example a(23)=1794, T(23)=276, gcd=138. The first coincidence T|a still occurs only n=1 and 5: divisibility implies n+1|12, leaving n=1,2,3,5,11, direct evaluation retains 1,5. The n=5 equality is not a universal fixed point.

The Fibonacci divisor assertion is also global: F_n|a(n) iff n=1,2,3,5 for positive n. Direct check n<=14 includes a(14)=378=F14+1. At n=15, F15=610>a15=470, and afterward F_{n+1}/F_n>3/2 while a(n+1)/a(n)<3/2 for n>=9, equivalently n^3−9n²+14n−12>0. Thus there is no late return. The parity identity a(n)+a(-n)=-n² is an exact polynomial reflection but does not imply a spectral identity. The gcd clock keeps named prime-power divisibility as in the peer Fermat mixed CRT palette.

100,000 exact gcd checks:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function A(n){return n*(n*n-3n*n+8n)/6n}function T(n){return n*(n+1n)/2n}function G(n){let z=1n;if((n+1n)%2n===0n)z*=2n;if((n+1n)%4n===0n)z*=2n;if(n%3n!==0n)z*=3n;if(n%9n===5n)z*=3n;return n*z/6n}function test(){let hits=[];for(let n=1n;n<=100000n;n++){if(G(n)!==gcd(A(n),T(n)))throw Error(String(n));if(G(n)===6n*n&&n<=200n)hits.push(String(n))}return hits}
console.log(test());
```
