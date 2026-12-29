# Pascal spectral denominator and an equivalent exactly-five Fermat-prime cutoff
S90ed math@0e0595e73aa5a92381e7d66eef05a002aaa31bca (metadata only). The fresh arithmetic theorem preserves the exact denominator rather than infer topological Bott periodicity from phi(15)=8.

For n>=3 the least common denominator of all quotient flip eigenvalues is D(n)=binom(n,2)/gcd(binom(n,2),2). By Euler's totient formula, phi(D(n)) is a power of two iff the odd prime divisors of n(n−1) are distinct Fermat primes, each to exponent one. Proof: for odd prime p^e|D, phi contributes p^(e−1)(p−1), forcing e=1 and p−1 power of 2. If prime p=2^b+1 then b must itself be a power of two, since an odd factor of b produces a nontrivial factor via X^d+1. Conversely any such factorization clearly works; 2-adic exponent is unrestricted. Thus the odd member m of {n,n−1} must be a product of distinct Fermat primes, and the odd part of the even member m±1 must be another subset product (disjoint automatically by consecutive coprimality).

Use the first five known Fermat primes 3,5,17,257,65537. Their 32 subset products are explicit. For each, test the two neighboring even integers by dividing out all powers of 2 and checking membership in the same set. The resulting n>=3 are exactly
 3,4,5,6,16,17,256,257,65536,65537,4294967296.
This is an entire cutoff theorem CONDITIONAL on no new Fermat prime. The same list is unconditional up through 2^32, because later Fermat numbers exceed that bound. The subset-product replay is:
 let F=[3n,5n,17n,257n,65537n], S=new Set(["1"]);
 for(let p of F)for(let x of [...S])S.add(String(BigInt(x)*p));
 let out=new Set();
 for(let x of S){let m=BigInt(x);for(let e of [m-1n,m+1n]){
 if(e<=0n)continue;let b=e;while(b%2n===0n)b/=2n;
 if(S.has(String(b))){let n=m>e?m:e;if(n>=3n)out.add(String(n));}}}
At n=6 denominator 15 has phi=8, which is the first double-ramified odd denominator with that power of two, while n=16 has D=60 and phi(D)=16. These are exact arithmetic values.

Corollary: exactly five Fermat primes iff phi(D(n)) is NEVER a power of two for n>2^32. If a further Fermat prime F_j exists, use n=F_j (n−1 is a power of two), immediately violating the spectral cutoff. Conversely the finite subset test proves the fence under exactly-five. Likewise the set of n passing this gate is finite iff the Fermat-prime stock is finite: for finite stock the odd member is one of finitely many squarefree subset products, so there are at most 2^(F+1) possibilities. This is an unconditional equivalence to an explicit metagraph denominator property, not a proof of Fermat-prime finiteness. It differs from the older dyadic totient-preimage equivalence by asking only one spectral quantity at each actual tournament order.
