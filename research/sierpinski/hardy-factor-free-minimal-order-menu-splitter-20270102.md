# Factor-free smallest-hit order extraction for a finite covering ray

Given an odd modulus N, an invertible x modulo N (in the Sierpiński application x=2^m), and a cutoff L>=1, we want the full divisibility-minimal antichain of positive j<=L satisfying gcd(N,x^j-1)>1. This is stronger than merely deciding whether a hit exists, and does not require factoring N.

Use the exact prefix-product gcd G_N(l)=gcd(N,product_(j=1)^l(1-x^j)), as in [Cauchy's geometric chirp product](https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc); for nonunit q-binomial denominators use the division-free coefficient recurrence F_(2h)(z)=F_h(z)F_h(x^h z), appending a last factor for odd degree. The predicate G_N(l)>1 is monotone. If G_N(L)=1, stop. Otherwise binary-search the first hitting index t. Compute g=gcd(N,x^t-1). Every prime p dividing g has ord_p(x)=t exactly: its order divides t, and a smaller order would contradict the first hit. Remove its entire primary support from N by repeatedly dividing by gcd(N,g) until that gcd is 1. Record t, and repeat on the reduced modulus. Each successful iteration removes at least one prime and all its powers.

The recorded list is exactly the set of distinct relative orders <=L of prime factors of the original N. Delete any value divisible by an earlier recorded value to obtain the divisibility-minimal antichain. Indeed an index j hits iff it is a multiple of at least one of those relative orders. For a period ray m, replace m by the antichain of m*t. The modulus reduction changes no undetected prime's relative order. Thus this is an exact factor-free splitter, including composite moduli and prime powers.

With a softly O(sqrt(L)) prefix-product evaluator, at most log2(N) successful passes are required, and at most O(log L) evaluations per pass. A direct linear product can instead be used for small L. This avoids enumerating every multiple of a small order, even if most indices hit.

## Small independent exact replay

The direct-prefix implementation below was tested on all odd N from 3 through 399, m=1..12, L=60: 2388 modulus/clock tests, 143280 individual hit decisions with no differences. The use of a chirp evaluator changes only the implementation of pref, not the proof.

```js
function gcd(a,b){a=a<0n?-a:a;while(b)[a,b]=[b,a%b];return a}
function pow(a,e,n){let r=1n;while(e){if(e&1n)r=r*a%n;a=a*a%n;e>>=1n}return r}
function pref(N,m,L){let x=pow(2n,m,N),y=1n,z=1n;for(let j=1;j<=L;j++){y=y*x%N;z=z*(1n-y)%N}return gcd(z,N)}
function splitter(N,m,L){
 let orders=[];
 while(N>1n&&pref(N,m,L)>1n){
  let lo=0,hi=L;
  while(hi-lo>1){let mid=Math.floor((hi+lo)/2);if(pref(N,m,mid)>1n)hi=mid;else lo=mid}
  let g=gcd(pow(2n,m*BigInt(hi),N)-1n,N);if(g===1n)throw Error("hit");
  orders.push(hi);
  while(true){let d=gcd(N,g);if(d===1n)break;N/=d}
 }
 return orders.filter((t,i)=>!orders.slice(0,i).some(a=>t%a===0));
}
let checks=0;
for(let N=3n;N<=399n;N+=2n)for(let m=1n;m<=12n;m++){
 let L=60,mini=splitter(N,m,L);
 for(let j=1;j<=L;j++)if(mini.some(a=>j%a===0)!==(gcd(pow(2n,m*BigInt(j),N)-1n,N)>1n))throw Error("mismatch");
 checks++;
}
console.log(checks);
```

This extends the report on the [finite conditional 24737 period bound](https://github.com/eliottcassidy2000/each-problem/commit/8b0b022c6d07750d26a8f92678e47833b8a4c105) into a reusable order-menu extraction method. It supplies no upper bound on arbitrary finite-cover periods and does not itself produce a prime term.
