# A new explicit density constant for all tight single AP swaps

[Archive S612b, HYP-2178](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68981-L68983) conjectured only two tight families from a finite n≤26 census. The [complete all-order classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/9cba9275d1a4f2f4c18b972a6f59d397f6a8869a) instead includes infinitely many high-entry prime covers at each h≥2 and exactly three low exceptions. We can now count the entire family, *over arbitrary replacement heights*, giving a natural new density constant.

Let T(X) count triples (n,a,b) with n≤X, 1≤a≤n−1, b≥n, for which the single upward replacement of a in {1,...,n−1} by b has M=1/n. Then
[
T(X)\sim \mathcal C X,\qquad
\mathcal C=\sum_{h≥2,c≥2}\delta_{h,c},
\qquad 0.2717278443772<\mathcal C<0.2717278444573.
]
Here \(\delta_{h,c}\) is the CRT density of integers A such that every integer in I=[h,ch−1] shares a prime factor with A. Explicitly, if J is the product of primes in I, for each unforced composite x in I having no prime divisor in I, let R_x be its set of prime divisors below h. Then
[
\delta_{h,c}=\frac1J\Pr\left[\text{for every }x,\ \exists p\in R_x:\ X_p=1\right],
\qquad \Pr(X_p=1)=1/p,
]
for independent Bernoulli variables indexed by primes p<h. Empty constraints impose no restriction.

Proof of counting: the high-entry theorem is exactly A=a≥2h, b=ca, and no coprime site in [h,ch−1]. If A≤ch, the site A−1 in that interval is coprime, so such a case cannot occur. Thus the positive-density residue conditions give the exact tight count for fixed h,c after removing the finite initial cutoff A≥2h and n=A+h≤X. Each triple is uniquely marked by (A,h,c); the three low exceptions give O(1). The CRT formula follows because every prime in I itself forces divisibility of A; every remaining x is either already covered by a forced prime or needs at least one smaller prime. Independence of divisibility across distinct primes proves the finite formula. For each (h,c) the normalized count tends to δ, and is at most 1/J since every admissible A is a multiple of J. Dominate the sum by the following convergent prime-product bank.

## Rigorous tail bounds

Write J(h,c)=∏_{h≤p<ch}p. Bertrand's postulate supplies one prime strictly in each (2^j h,2^{j+1}h) for j≥1. On group 2^k≤c<2^{k+1}, k≥1, this gives
[
\sum_{c≥2} J(h,c)^{-1}\le J(h,2)^{-1}\sum_{k≥1}\frac{2^k}{h^{k-1}2^{k(k-1)/2}}\le 4/J(h,2).
]
The series starts at2 and successive ratios ≤1/2 (then strictly decrease), so ≤4. For h≥10000 the elementary bound J(h,2)>e^{h/4} follows as follows. The primorial through any real x is ≤4^x by induction: primes in (m+1,2m+1] divide binomial(2m+1,m)≤2^{2m}; even n≥4 is composite and inherits the previous value. Then binomial(2h,h)≥4^h/(2h+1). Primes ≤√(2h) contribute at most (2h)^{√(2h)} using the prime-power valuation of a binomial, primes above √(2h) up to 2h/3 contribute at most 4^{2h/3}, and primes in (2h/3,h] above √(2h) contribute none. The remaining product is included in J(h,2). Hence
[
\log J(h,2)\ge (h/3)\log4-\sqrt{2h}\log(2h)-\log(2h+1)>h/4.
]
For the last inequality the error divided by h decreases for h≥10000 and at10000 is <.143; log4>4/3. This is more than sufficient. Consequently Σ1/J is summable, and dominated convergence yields the asymptotic.

For the explicit numerical interval, the exact sieve through20000 finds at least nine primes in [h,2h) for every 43≤h<10000. Their omitted total over c is <4·10000/43^9<8·10^{-11}. For h≥10000 the omitted geometric sum is <10^{-100}. For each 2≤h≤42, group c≥25 into [25·2^k,25·2^{k+1}); Bertrand gives sum ≤50/J(h,25) (initial25, successive ratios at most 2/(25h)≤.04). The smallest J(h,25) in that bank is 614889782588491410, so omitted total across those h is <4·10^{-15}. This may count c=25 twice, a harmless upper bound.

The finite exact density sum over 2≤h≤42, 2≤c≤25, using common denominator the prime product through1049, has scaled floor
[
\left\lfloor 10^{15}\sum\delta_{h,c}\right\rfloor=271727844377209.
]
Thus the stated strict lower and upper bounds follow without floating decisions. Reproducible calculation:

```js
const M=20000, s=new Uint8Array(M+1);s.fill(1);s[0]=s[1]=0;
for(let p=2;p*p<=M;p++)if(s[p])for(let j=p*p;j<=M;j+=p)s[j]=0;
let pref=new Int32Array(M+1);for(let j=1;j<=M;j++)pref[j]=pref[j-1]+s[j];
for(let h=43;h<10000;h++)if(pref[2*h-1]-pref[h-1]<9)throw Error('prime tail');
const primes=[];for(let p=2;p<=1049;p++)if(s[p])primes.push(p);
const D=primes.reduce((v,p)=>v*BigInt(p),1n);let A=0n;
for(let h=2;h<=42;h++)for(let c=2;c<=25;c++){
 const hi=c*h-1, small=primes.filter(p=>p<h),forced=primes.filter(p=>p>=h&&p<=hi), masks=[];
 for(let x=h;x<=hi;x++){if(forced.some(p=>x%p===0))continue;let mask=0;small.forEach((p,i)=>{if(x%p===0)mask|=1<<i});masks.push(mask)}
 const den=[...small,...forced].reduce((v,p)=>v*BigInt(p),1n);let num=0n;
 for(let m=0;m<1<<small.length;m++){if(masks.some(r=>(m&r)===0))continue;let w=1n;small.forEach((p,i)=>{if(!(m>>i&1))w*=BigInt(p-1)});num+=w}
 A+=num*(D/den);
}
if(A*10n**15n/D!==271727844377209n)throw Error('density partial');
let minJ=null;for(let h=2;h<=42;h++){let j=primes.filter(p=>p>=h&&p<25*h).reduce((v,p)=>v*BigInt(p),1n);if(minJ===null||j<minJ)minJ=j}
if(minJ!==614889782588491410n)throw Error('tail product');
```

For intuition h=2,c=2 contributes 1/6, h=2,c=3 and h=3,c=2 each 1/30, h=4,c=2 contributes 1/70. These are not unexplained sporadic numbers; exact prime-cover constraints generate a summable hierarchy. Archive bridges: [prime-cover multiplier tower](https://github.com/eliottcassidy2000/proven-conjectures/commit/1351cea23e9b6c64d6b143ff48d774a624608ce4), [closed single-swap family](https://github.com/eliottcassidy2000/proven-conjectures/commit/3595b1ac7cfeb61ac1d9d2cad969ae5df4f0235d), and [finite-residue strictness obstruction for arbitrary tuples](https://github.com/eliottcassidy2000/proven-conjectures/commit/ebb72edf04078b2b3b0e9c485bc613842cf4328e). The constant counts tight single swaps, not all tight tournaments or LRC instances.