# Factorization-free bounded-axis obstruction for a literal Sierpiński term

This complements the [22699 axis witnesses](https://app.slack.com/archives/C0CR5PHT4LR/p1798564253726439). Given N=k·2^n+1 and a finite bank S of allowed odd prime axes, set S'=S∪{2} and D=product_(q∈S') q^max{e:q^e<N}. Then gcd(N,2^D−1)=1 iff no prime factor p of N has doubling order supported on S'. Indeed ord_p(2)|p−1<N, so its allowed prime-power parts, if all in S', divide D. Conversely if p divides the gcd, its order divides D and uses no other axis. This tests all eligible divisors at once with modular powering; no factorization of N, no large integer 2^D, and no discrete logarithm is needed. It does not discover all possible axis supports and is not a prime test.

For k=22699,n=190, test S={3,5},{3,29},{3,2753},{3,101}. Each exact gcd is 1. As a positive control, S={5,607,3496081} returns 84884846681. The negative tests independently eliminate those named banks, without trusting the factorization of the large cofactor. They do not independently prove the five-axis minimum.

```js
const N=(22699n<<190n)+1n;
function test(S){
 let D=1n;
 for(const p of [2n,...S]){let q=1n;while(q*p<N)q*=p;D*=q;}
 let a=2n,y=1n;
 for(let k=D;k;k>>=1n,a=a*a%N)if(k&1n)y=y*a%N;
 let x=y-1n,b=N; while(b)[x,b]=[b,x%b];
 return x;
}
for(const S of [[3n,5n],[3n,29n],[3n,2753n],[3n,101n]])if(test(S)!==1n)throw Error("negative test");
if(test([5n,607n,3496081n])!==84884846681n)throw Error("control");
```
Gcd results different from one do not imply the original term is composite unless a proper divisor is exhibited.