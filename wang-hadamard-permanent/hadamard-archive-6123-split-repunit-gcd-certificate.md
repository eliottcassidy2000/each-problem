# Split Gaussian clock: an unfactored repunit gcd certificate

Source [signed elliptic clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wang_split_gaussian_elliptic_clock_20261210/README.md) and [eight-row split formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wang_paley_ii_split_torus_four_regular_orbits_20261210.md). In the proper-extension four-orbit sector q=5^f, f odd prime, m=(5^f-1)/4=ell^e, and x_f=Re((1+2i)^f). The residue for nonzero imaginary coordinate is 4P(x_f) modulo ell, with
    P(X)=27X^8+24X^6-120X^5+262X^4-48X^3-64X^2-24X+71.
For zero imaginary coordinate the archived special cases already give nonvanishing.

**Finite all-factor test.** For EVERY odd prime f<=10,000,
    gcd((5^f-1)/4, P(x_f)) = 1.
There are 1,228 such exponents, ending at 9,973. Thus every actual eligible split prime-power rail in that range has nonzero permanent, without requiring that the enormous repunit be factored in the certificate. This directly extends the earlier four explicit prime-repunit checks to all eligible exponents through a fixed cutoff. It does not claim every exponent is eligible or that the cutoff can be removed.

## Why no factoring is needed
When m=ell^e, coprimality with m implies P(x_f) is a unit modulo the actual orbit prime ell. Indeed it is a unit modulo every prime factor of m, even if m is not a prime power. However the four-orbit permanent formula requires the full m-orbit to be an ell-group. Therefore the multi-factor case cannot simply be counted as another certified Hadamard; the congruence test is strictly weaker than qualifying the field.

Reduce the Gaussian integer pair modulo m during binary exponentiation. This computes x_f modulo m exactly, even in the case where m is composite. Evaluate P by modular Horner and perform Euclidean gcd with m. The procedure costs O(log f) Gaussian multiplications and eight scalar multiplications of integers of O(f) bits. No construction of F_(5^f), tournament graph, or massive Hadamard is involved.

The exact local phenomenon deserves a separate conjecture: gcd(m_f,P(x_f))=1 for every odd prime f. A prime divisor of a failure must have ord_ell(5)=f, hence ell=1 mod 2f, and must see the signed trace (not just either square coordinate) in a root of P. For ell=1 mod4 one can refine further: w=(1+2i)^f in a split Gaussian chart satisfies w^((ell-1)/f)=1 and x_f=(w+w^-1)/2, because norm w=5^f=1 modulo ell. Consequently the reciprocal degree-16 polynomial 2^8 w^8 P((w+w^-1)/2) must share a root with w^((ell-1)/f)-1. This is an additional possible obstruction test. For ell=3 mod4 use the norm-one group of F_(ell^2), where the f-power map is bijective since f divides ell-1. That case does not furnish the same extra power fence. These statements apply to ell dividing m and f odd prime because ell!=5, and the order cannot be one: ell odd cannot divide 5-1. If ell=1 mod4 the imaginary model is split, and w is nonzero since its norm is one.

## Exact replay
```js
let B=10000,sieve=Array(B+1).fill(true);
sieve[0]=sieve[1]=false;
for(let i=2;i*i<=B;i++)if(sieve[i])for(let j=i*i;j<=B;j+=i)sieve[j]=false;
function gcd(a,b){a=a<0n?-a:a;while(b!=0n)[a,b]=[b,a%b];return a<0n?-a:a}
let count=0,last=0;
for(let f=3;f<=B;f+=2)if(sieve[f]){
 let m=(5n**BigInt(f)-1n)/4n;
 let mul=([a,b],[c,d])=>[(a*c-b*d)%m,(a*d+b*c)%m];
 let z=[1n,0n],v=[1n,2n],n=f;
 while(n){if(n&1)z=mul(z,v);v=mul(v,v);n>>=1}
 let x=z[0],p=0n;
 for(let c of [27n,0n,24n,-120n,262n,-48n,-64n,-24n,71n])p=(p*x+c)%m;
 if(gcd(p,m)!=1n)throw Error('blind '+f);
 // independent unreduced real recurrence on the early segment
 if(f<=100){
  let a=1n,b=1n;for(let j=2;j<=f;j++)[a,b]=[b,2n*b-5n*a];
  if((x-b)%m!=0n)throw Error('trace mismatch '+f)
 }
 count++;last=f
}
if(count!=1228||last!=9973)throw Error('sieve');
console.log(count,last);
```
The calculation is exact integer arithmetic; each individual successful gcd also yields a Bézout certificate. Early controls f=5,17,19 show why the eligibility distinction matters: their repunits respectively factor as 11*71, 409*466344409, and 191*6271*3981071, but all pass the gcd test. Only when the full repunit is an odd prime power does the source's eight-row permanent formula apply.

Three archive lenses: [Gaussian/Fermat-style repunit clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [peer's conductor-explicit twist gap](https://github.com/eliottcassidy2000/each-problem/commit/b91180f48960a443b4c36740bc4900d3bf086d03) likewise retains a signed arithmetic register rather than a pooled magnitude. This extends a bounded family of exact certificates; it is not a proof of Wang or an infinitude theorem for eligible repunits.
