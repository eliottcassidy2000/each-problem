# S557o transfer: exact primitive density of the divisor-sieve residual

The [actual source](https://github.com/eliottcassidy2000/math/commit/8cb46ad3158ea8d1a8174745d52e6fdec40a23b5) defines q* as the smallest 2<=q<=n dividing no speed in a list of m=n-1 movers. Its numerical sample of forty sets is not a density estimate. The source also accidentally labels AP {1,...,n-1} sieve-covered; in fact q*=n. The AP remains floor-tight, but it is certified by the sieve.

## Exact limiting density

Set L=lcm(1,...,n), A={floor(n/2)+1,...,n}, P=primes <=n. Coverage of all q<=n is equivalent to coverage of A by divisibility, since every q has a multiple in A. In the limit of uniform height H->infinity, unordered distinct primitive lists have the same residue-distribution probabilities as independent ordered lists conditioned primitive, because equal coordinates have negligible mass and all relevant predicates are symmetric.

For a subset J of P let d_J be its product, and for B subset A define
 C(d,B)=sum_{T subset B}(-1)^|T| L/lcm(d,T)
where lcm(d,empty)=d. This counts residue classes divisible by d and by none of B. Inclusion-exclusion on absent coverage and on common prime factors dividing L gives the exact limiting primitive residual probability

    R_n = [sum_{J subset P, B subset A} (-1)^(|J|+|B|) C(d_J,B)^m]
          / [sum_{J subset P} (-1)^|J| (L/d_J)^m].

Primes outside L contribute the same positive factor prod_{p>n}(1-p^-m) to numerator and denominator: CRT for every finite prime bank, and the omitted-prime tail tends to zero by a union bound sum_{d>D} O(d^-m), m>=2. Thus the ratio is exact. For n=14 the probability is about 0.11201370837, not a measure-zero subset at fixed dimension. Exact values:

|n|limiting density|
|---|---:|
|4|0.370879120879|
|6|0.322745240620|
|8|0.239360539403|
|10|0.197144439929|
|12|0.152706990374|
|14|0.112013708371|
|16|0.093606917754|
|18|0.071171702330|

At n=14 the reduced rational value is 311133778515634929687698940319754020957453629931062257967233646875/2777640192790298369166387076718166340143063850255036213226071130112.

## An asymptotic upper bound as dimension grows
Under the primitive limiting law the local residue panels at distinct primes are independent, each conditioned not to be all divisible by that prime. For p in (n/2,n], the probability of coverage is exactly [1-(1-1/p)^m-p^-m]/[1-p^-m]. Since m=n-1 and p>n/2, the missing probability is bounded below by a positive absolute constant (e.g. exp(-4)). Every such prime must be covered, hence R_n <=(1-exp(-4))^(pi(n)-pi(n/2))=exp(-Omega(n/log n)) by the prime number theorem. The fixed-dimensional height limit comes first; this is not a uniform two-parameter bound. Positivity at every fixed n also follows by requiring one speed to be a multiple of L and another coprime to L.

## Exact replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a/gcd(a,b)*b}
function prime(p){for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true}
for(let n of [4,6,8,10,12,14,16,18]){
 let m=n-1,L=1;for(let q=2;q<=n;q++)L=lcm(L,q);
 let P=Array.from({length:n-1},(_,i)=>i+2).filter(prime),A=Array.from({length:n-1},(_,i)=>i+2).filter(q=>2*q>n);
 let num=0n,den=0n;
 for(let p=0;p<1<<P.length;p++){
  let d=1,sg=1n;for(let i=0;i<P.length;i++)if(p>>i&1){d*=P[i];sg=-sg}
  den+=sg*BigInt(L/d)**BigInt(m);
  for(let b=0;b<1<<A.length;b++){
   let F=A.filter((_,i)=>b>>i&1),x=0,ss=sg;
   for(let i=0;i<F.length;i++)ss=-ss;
   for(let k=0;k<1<<F.length;k++){
    let e=d,t=1;for(let i=0;i<F.length;i++)if(k>>i&1){e=lcm(e,F[i]);t=-t}
    x+=t*L/e;
   }num+=ss*BigInt(x)**BigInt(m);
  }
 }
 let a=num,b=den;while(b)[a,b]=[b,a%b];
 console.log(n,String(num/a),String(den/a),Number(num)/Number(den));
}
```
This derives a probability for the precise divisor sieve, not for failure of LRC or proximity to an extremizer. Compare [rank-deficient dispatcher counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/f2d494a458b5fa4e73527ddcef3c3982809ce6f2) and the [local phase transport chart](https://github.com/eliottcassidy2000/each-problem/commit/efd7affa6d479f7900835cd1fa63725d4993b572).
