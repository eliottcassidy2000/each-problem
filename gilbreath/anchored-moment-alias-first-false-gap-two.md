# The first false gap can be exactly two

In the [cooling construction with a genuine prime prefix](https://github.com/eliottcassidy2000/each-problem/commit/716f5b1cb57a656a7d80127c988206bf68db252b), the rightmost row-two entry is the last fixed gap. It need not be a genuine twin gap: make the first extension label composite and exactly 2 above the last genuine prime. This handles the entry-gap cost separately from [the subsequent ramp pulse](https://github.com/eliottcassidy2000/math/blob/1555c93367c7b0572e8f5f659a2dff5115c2d084/research/gilbreath_moment_alias_after_arbitrary_true_prime_prefix_20261215.md).

Given a desired genuine prefix, choose a larger actual prime q≡−1 modulo the product of the named odd wheel primes and of the odd primes ≤2m+3. Also require q≡−2 modulo a new odd prime ℓ outside that product, and q>ℓ. The CRT class is reduced, so Dirichlet supplies arbitrarily large q. Preserve the whole genuine prefix through q and append the synthetic q+2. This is composite by construction but a unit at each named wheel prime. Then append the standard even arithmetic ramp with scale divisible by the wheel and by the modulus M. Apply the same final binomial edit. The original prefix-strip proof applies verbatim with fixed final gap d=2: one apex is 1 at all sufficiently large dyadic depths and the other can be separated by choosing the scale large. The two suffix tapes retain joint admissibility, by the same quadratic-image argument. The first false label is deliberately composite and the *second* synthetic gap may still be large; this is not a uniform short-gap construction.

Exact witness: preserve all primes through 89; the very first false label 91=7·13 passes the fixed unit wheel 2,3,5. At depth 1024 with matching total gap sum and gap residues mod16, the apices are 1 and 211.

```js

const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89], s=P.length-1;
const n=1024,C=240,m=1,M=16;
const a=Array.from({length:n+1},(_,i)=>i<s?P[i+1]-P[i]:i===s?2:C*(i-s));
const b=a.slice();b[n-1]-=C;b[n]+=C;
function fold(x){x=x.slice();for(let j=x.length-1;j>0;j--)for(let i=0;i<j;i++)x[i]=Math.abs(x[i+1]-x[i]);return x[0];}
const labels=x=>{let A=[2];for(const y of x)A.push(A.at(-1)+y);return A;};
const A=labels(a),D=labels(b);
const info=[A[s],A[s+1],fold(a),fold(b)];

if(String(info)!=="89,91,1,211"||91!==7*13)throw Error("witness");
if(a.some((x,i)=>x<=0||b[i]<=0||(b[i]-x)%M)||a.reduce((x,y)=>x+y)!==b.reduce((x,y)=>x+y))throw Error("gap observations");
const A0=A.slice(s+1),D0=D.slice(s+1);
for(const p of [2,3,5])if([...A0,...D0].some(x=>x%p===0))throw Error("unit wheel");
const sieve=new Uint8Array(A0.length+D0.length+1);
for(let p=2;p<sieve.length;p++)if(!sieve[p]){
 for(let k=2*p;k<sieve.length;k+=p)sieve[k]=1;
 if(new Set([...A0,...D0].map(x=>x%p)).size===p)throw Error("admissibility "+p);
}

```
