# One degree-eleven root-count observer for the joint Fermat splitting histogram

Corpus pass 55, chunk 18. A product of Jacobi signs cannot distinguish whether the two negative splitting characters of a Fermat number occur together on one prime or separately on multiple factors. We give a single explicit, optimally low-degree observer in a natural linear/quadratic CRT architecture. It counts roots without needing a factor list as an input, but no efficient way to count roots on these huge moduli is asserted.

Let M=F_j, j≥2. Each prime p|M is ≡1 mod8 (the order of 2 modulo p is 2^(j+1), divisible by 8). The two variable characters are A=(-3/p), B=(5/p); the Gaussian sign is always +. Define

P(X)=X(X−1)(X−2)(X−3)(X−4)(X²−5)(X²+15)((X−1)²+15).

The five linear factors and three quadratic factors have no collisions or repeated roots modulo any p|M. Indeed prime divisors of all pairwise resultants and individual discriminants belong to {2,3,5,11,19,31,61,421}, none ≡1 mod8. For a pair of shifted quadratics (X−u)²−d and (X−v)²−e, the resultant is ((v−u)²+d−e)²−4(v−u)²d; linear/quadratic resultants are direct evaluations. All factors are monic. Thus the exact number of roots mod p^e is the number mod p (each simple root lifts uniquely), equal to

5+2·1[B=+]+4·1[AB=+].

The four local root counts for (A,B)=(+,+),(+,−),(−,+),(−,−) are respectively 11,5,7,9. If n_{++},n_{+-},n_{-+},n_{--} count distinct prime factors in the corresponding joint classes, CRT gives

**R(M)=# roots of P mod M=11^(n_{++}) 5^(n_{+-}) 7^(n_{-+}) 9^(n_{--}).**

The four counts are recovered exactly by valuations of R at 11,5,7,3 (divide the 3-valuation by two). This does not factor M, and avoids the earlier logical loss of measuring product-level characters alone. It does not recover the exponents e of individual factors (ordinary simple-root counts cannot do that).

**Minimality in architecture.** Allow any product of distinct fixed monic linear factors and shifted quadratics with these three characters (A,B,AB), with pairwise disjoint simple roots at all relevant primes. A single root count is a multiplicative encoding of the four nonnegative histogram entries. Four independent multiplicative local integers are needed to recover every formal histogram: an integer dependence would give two distinct nonnegative exponent vectors with identical product. For degree ≤10, the four local counts have the same parity, are bounded by the degree, and must be positive. If even, they have only primes 2,3,5 available; if odd, only primes 3,5,7 are available. Zero and one do not provide independent multiplicative directions. Thus rank at most three, so degree at least eleven is necessary for a universally injective formal histogram encoder in this architecture. P attains eleven using local counts 5,7,9,11. This is no claimed minimum for arbitrary polynomials or for Fermat-realizable histograms only.

**Primality criterion.** For j≥2, F_j≡2 mod3 and mod5; if prime its two characters are both −1, hence R=9. It cannot be a nontrivial prime power: factoring A^d−1 for any odd d>1 gives a nontrivial odd factor of a power of two, and if the exponent is even then (A−1)(A+1) a power of two forces A=3 (F_j=9, impossible). Thus if composite there are at least two distinct factors, and R≥25. In fact composite R≥35: with exactly two distinct factors, both multiplicities must be odd for their possibly different characters to combine to (−,−), or one factor with odd exponent itself has (−,−). In the first case the minimal product among pairs with sign product (−,−) is 5·7=35; in the second case the root-count product is at least 9·5=45. With ≥3 distinct factors one has R≥125. Consequently **F_j prime iff R(F_j)=9, composite implies R≥35**. The known F_5=641·6700417 attains 35 (split types −,+ and +,−), whereas F_2,F_3,F_4 have R=9. There are no repeated-factor assumptions in the CRT encoding.

A new proof of exactly five Fermat primes could now target R(F_j)≥35 for every j≥5, but that is equivalent to the original question; counting this polynomial's roots by an algorithm that already detects splitting at each prime would merely reintroduce the factoring problem. This is a finite observer, not a uniform exclusion.

## Connections
[Golden Dickson two-clock prime wheel](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-golden-dickson-quintic-two-clock-prime-wheel.md) motivates separating multiplicative clocks; [split/ramified/inert classes](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1) keeps factor classes; [Fermat dihedral norm sheets](https://github.com/eliottcassidy2000/each-problem/commit/8ae0b2ea5c42c9cb41b2c20a22fd390a1bc24822) separates actual CRT sheets. The peer's Gaussian-area valuation test similarly detects *joint* primitive information; this polynomial uses instead the multiplicative independence of 5,7,9,11. The coincidence of 35=5·7 with earlier conductor/Chan–Pak arithmetic is not an implication.

## Exact replay, 31,505 evaluation checks on 49 primes ≡1 mod8 below 1300

```js
function modpow(a,k,p){let r=1n;a=(a%p+p)%p;while(k){if(k&1n)r=r*a%p;a=a*a%p;k>>=1n}return r}
function P(x,m){return x*(x-1n)*(x-2n)*(x-3n)*(x-4n)*(x*x-5n)*(x*x+15n)*((x-1n)*(x-1n)+15n)%m}
let checks=0,primes=0;
for(let p0=17;p0<=1300;p0+=8){
 let prime=true;for(let d=2;d*d<=p0;d++)if(p0%d===0){prime=false;break}
 if(!prime)continue;primes++;
 let p=BigInt(p0),a=modpow(-3n,(p-1n)/2n,p)===1n,b=modpow(5n,(p-1n)/2n,p)===1n;
 let expected=5+(b?2:0)+(a===b?4:0),got=0;
 for(let x=0n;x<p;x++){if(P(x,p)===0n)got++;checks++}
 if(got!==expected)throw Error('root count');
}
console.log(checks,primes); //31505 49
```
