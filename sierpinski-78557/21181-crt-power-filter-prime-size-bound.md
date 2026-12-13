# A power-residue filter for the large primes needed to cover 21,181

**Restricted result.** If 21,181 has a finite covering set of prime divisors of 21181·2^n+1, that set contains at least **93,423,112,563,824,951,812** distinct primes congruent to 1 modulo 2·9,587,737³. Its largest prime is therefore at least **164,676,893,403,660,496,364,375,001,524,097,553,280,073** (over 1.64×10^41) from spacing alone, and **over 1.58×10^42** after the final small-prime sieve. This neither forbids finite covers of every size nor eliminates 21,181. It refines the [depth-three product argument](https://github.com/eliottcassidy2000/math/commit/b3209eab7109f99c41ec290c130129d1a22519e8) by keeping a power condition in the fixed exponent coordinates. It also strengthens the [first-digit size sieve](https://github.com/eliottcassidy2000/math/commit/579691da2a72380244a897e318653e9a87490904) as a separate calculation.

## Fixing the other digits imposes a power condition

Let k=21181=59·359, ℓ=9,587,737 and P=k+2^28=268,456,637. Trial division verifies P and ℓ prime. At signed exponent −28 the only possible covering prime is P. Since P−1=28ℓ and 2^28≠1 (mod P), the order of 2 modulo P has ℓ-adic depth one. Its exact order is P−1: the modular powers for prime divisors 2,7,ℓ are all nontrivial.

If L is the common period of a finite cover, let D be its prime-to-ℓ part. Restrict exponents to n≡−28 mod D, keeping the whole ℓ-adic coordinate free. In particular **28 divides n**. Every prime q that can cover one of these exponents has −k=(2^(−n/28))^28 modulo q, hence (−k/q)=1. This applies whether 2 itself is a square mod q or not. More generally, freezing n mod D₀ forces −k·2^n₀ to be a D₀-th power when n≡n₀ mod D₀; the other CRT digits should not be dropped when counting the primes available to service one digit.

A prime of ℓ-adic order depth zero cannot hit the progression, since it would then hit the private exponent −28. A prime q at depth a≥1 occupies exactly one residue modulo ℓ^a in the free coordinate if it hits it. It is 1 mod 2ℓ^a and divides F_a=k^(ℓ^a)+2^(28ℓ^a), by raising the divisibility equation to ℓ^a. In particular F_a<2^(28ℓ^a+1).

## Smaller shallow budgets

For a=1,2 write q=2ℓ^a t+1. Any eligible prime avoids 3,5,7 and has (−k/q)=1. By reciprocity, (−k/q)=(−1/q)(q/59)(q/359). On t this joint filter has period W=4,448,010, with exactly 996,672 passing residues. The replay checks the full period for each a: the maximum positive prefix deviation from (996672/W)t is below 300. Thus by periodicity the i-th passing t is at least (i−300)/δ for i>300, where δ=996672/W<9/40.

If there were K_a distinct eligible shallow primes, their product would exceed (80ℓ^a/9)^m m!, with m=K_a−300, by using just the last m slots. The integral bound on the factorial and e<11/4 make this greater than (320·ℓ^a·m/99)^m. With K₁=5,675,941 and K₂=27,761,259,635,914, the two exact comparisons in the replay place these products above F₁,F₂. It follows that the first two depths use fewer than K₁,K₂ rows, covering less than (K₁−1)/ℓ+(K₂−1)/ℓ² of this progression. All remaining rows have density at most 1/ℓ³. Counting their distinct prime slots gives the asserted number and size.

As a separate direct check at the first digit, applying the same quadratic cut to the sieve by primes through 2^24 makes its ℓ-th survivor occur at t=303,226,127, or q=5,814,504,714,409,199. That bound uses no primality assertion about the survivors. The much larger depth-three bound above supersedes it as a bound on the maximum prime in a cover.

## Exact replay of the depth-three bound

```js
const ell=9587737n,k=21181n,P=k+(1n<<28n);
function prime(n){for(let p=2n;p*p<=n;p++)if(n%p===0n)return false;return n>1n;}
function pow(a,e,p){let x=1n;for(;e;e>>=1n,a=a*a%p)if(e&1n)x=x*a%p;return x;}
if(!prime(P)||!prime(ell)||P-1n!==28n*ell||[2n,7n,ell].some(d=>pow(2n,(P-1n)/d,P)===1n))throw Error('seed');
function leg(p){const z=new Int8Array(p).fill(-1);z[0]=0;for(let a=1;a<p;a++)z[a*a%p]=1;return z;}
const A=leg(59),B=leg(359),W=4448010,R=996672;
if(40*R>=9*W)throw Error('density bound');
const K=[5675941n,27761259635914n], b=[12113n,23740n];
for(let j=0;j<2;j++){
 const U=ell**BigInt(j+1), step=Number(2n*U%BigInt(2*W));
 let q=1,count=0,max=0;
 for(let t=1;t<=W;t++){
  q=(q+step)%(2*W);
  if(q%3&&q%5&&q%7&&(q%4===1?1:-1)*A[q%59]*B[q%359]===1)count++;
  max=Math.max(max,count*W-R*t);
 }
 if(count!==R||max>=300*W)throw Error('period');
 const m=K[j]-300n;
 if((320n*U*m)**256n<=99n**256n*(1n<<b[j])||m*b[j]<=256n*(28n*U+1n))throw Error('product');
}
const C=ell**3n-(K[0]-1n)*ell**2n-(K[1]-1n)*ell;
const low=2n*ell**3n*C+1n;
if(C!==93423112563824951812n||low!==164676893403660496364375001524097553280073n)throw Error('result');
console.log([C.toString(),low.toString()]);
```

[The Filaseta–Finch–Kozek variant of Erdős #1113](https://conjectures.io/problems/erdos1113-erdos-1113-variants-filaseta-finch-kozek) is the separate step about the *existence* of finite covers for non-perfect-power Sierpiński numbers outside the specified exceptional progressions. The quantitative obstruction above would be relevant to that variant only with a way to exclude arbitrarily deep orders, not merely shallow budgets.

## Size refinement at depth three and above

All C counted deep primes are again subject to the quadratic cut and can be written q=2ℓ³t+1. The quadratic cut is periodic in t modulo W₀=42,362, with exactly R₀=20,764 accepted classes by CRT; the map t↦q is bijective onto the odd residues modulo 84,724. Add trial division by the 45 odd primes up to 211 other than 59. These moduli are coprime to W₀ and to 2ℓ³. For each accepted class and each subset of these primes, the corresponding divisibility conditions select one CRT class with modulus W₀ times the product of that subset. In a finite initial interval the error of counting one CRT class from its density is less than one. Inclusion–exclusion therefore gives the upper bound

    ρT + R₀·2^45, where ρ=(R₀/W₀)·product (1−1/p).

Every actual covering prime must pass this filter, since the smallest candidate q already exceeds 211. Exact rational arithmetic gives at most C−1 available slots up to T=898,930,771,507,973,746,898. Consequently some covering prime must be at least **1,584,545,010,055,786,504,418,372,141,018,555,749,422,295 (>1.58×10^42)**. This improves even the [concurrent depth-three interval-sieve bound](https://github.com/eliottcassidy2000/math/commit/b3209eab7109f99c41ec290c130129d1a22519e8) of about 1.06×10^42, by combining the larger mandatory population with its power-residue filter. It makes no assertion that the last survivor or any particular slot is prime.

```js
const ell=9587737n,C=93423112563824951812n;
function prime(p){for(let j=2n;j*j<=p;j++)if(p%j===0n)return false;return p>1n;}
const Q=[];for(let p=3n;p<=211n;p+=2n)if(p!==59n&&prime(p))Q.push(p);
if(Q.length!==45)throw Error('wheel');
let a=20764n,b=42362n;
for(const p of Q){a*=p-1n;b*=p;}
const err=20764n*(1n<<45n);
const T=(C-err-1n)*b/a;
const low=(T+1n)*2n*ell**3n+1n;
if(T!==898930771507973746898n||low!==1584545010055786504418372141018555749422295n)throw Error('size');
console.log(low.toString());
```
