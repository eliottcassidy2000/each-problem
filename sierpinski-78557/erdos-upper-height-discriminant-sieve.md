# An exact discriminant sieve of the upper Proth-factor-height collar

This uses the actual growing-index [corrected Cassini proof](https://github.com/eliottcassidy2000/each-problem/commit/d8ab4fc8b5702b08efd15061897f46f6daee4b79) and [explicit quarter checkpoint](https://github.com/eliottcassidy2000/each-problem/commit/128b6beedf80a34c013b03d4bddd369a6e520bdb) to produce a finite **factor-location** test rather than only a bound or a base bank.

For fixed odd noncube k, n>=10000 L, L=ceil(log2(2k)), consider a proper divisor p of N=k2^n+1 of height h=v2(p-1), r=4h-n>40L, d=n-3h>=r, t=2^r, U=2^d, P=2^h. The actual prior chart gives the smaller factor 1+Px with x positive odd, x<=2kU, and odd positive c,z satisfying
    x²=z+Pc, xz=kU+c, cz²<4k²U/t.
Use J=floor((r-4)/(2L)); the corrected positivity induction gives 1<=u_J<=2U [4k²/(t z²)]^J. Hence there is an exact bound
    z^(2J) <= floor(2 U (4k²)^J/t^J).
Let B be the integer (2J)-th root of the right side (zero allowed).

## New literal discriminant register

Substituting c=xz-kU into the first equation gives
    x²-Pzx+PkU-z=0.
Thus the integer D=(Pz/2)²-PkU+z MUST be a perfect square; x=Pz/2 ± sqrt(D). This gives a complete enumeration of candidate factors at every such h: enumerate z<=B, test D, compute the two integer roots, and verify 1+Px divides N. No factor can be omitted by the necessary test. A returned divisor is always checked explicitly.

Moreover z≡1 mod8, as x odd and h>=3. **z cannot be a square.** If z=s², then 0<s<x and (x-s)(x+s)=Pc. Both x,s are odd, so exactly one factor has 2-adic valuation 1 and the other has valuation h-1. Yet both are positive and x+s<4kU<P/2 when t>8k, contradiction. Consequently z>=17 and only nonsquares congruent to 1 mod8 need testing. In particular B<17 excludes the height before any modular computation. For surviving z, D mod any small odd prime is a cheap quadratic test, using only modular powers of 2; it never needs the full enormous N.

The same joint B bound gives log2 B <= (d+1)/(2J)-r/2+log2(2k). If r>=epsilon sqrt(n) for a fixed epsilon>0, J>>_k r, so B<=2^O_(k,epsilon)(sqrt(n)). Thus all factors in that high collar can be enumerated subexponentially in bit length n, with exact integer square roots and divisibility checks. This is not a complete factorization algorithm: lower-height divisors are outside this collar, and no prime occurrence is deduced.

## Exact finite checks

Let r0 be the largest r congruent to -n mod4, >40L and <=n/7, passing the weaker monotone integer ceiling E=d+1-J(r-2L)>=0. This follows from 4k²<=2^(2L). The four highest possible heights correspond to r0,r0-4,r0-8,r0-12. All higher heights are already excluded by E<0 (with the chart entry hypotheses above), and the table excludes these four additional levels. The grid uses n=10^6 and 10^7 for all five unresolved multipliers. B below is taken from the exact non-rounded (4k²)^J formula, not the weaker ceiling. The 61,562 admissible nonsquare z are all rejected by odd-prime square masks through prime 73; no large discriminant square root was required.

| k | n | highest h in coarse bank | B at four consecutive heights | z checked | largest used prime |
|---|---:|---:|---|---:|---:|
| 21181 | 1000000 | 250712 | 0, 3, 13, 53 | 3 | 3 |
| 21181 | 10000000 | 2502240 | 12, 49, 197, 793 | 107 | 41 |
| 22699 | 1000000 | 250712 | 0, 3, 14, 57 | 4 | 3 |
| 22699 | 10000000 | 2502240 | 13, 52, 211, 850 | 115 | 19 |
| 24737 | 1000000 | 250712 | 0, 3, 15, 62 | 4 | 29 |
| 24737 | 10000000 | 2502240 | 14, 57, 230, 926 | 126 | 23 |
| 55459 | 1000000 | 250731 | 5607, 22707, 91948, 372322 | 61006 | 73 |
| 55459 | 10000000 | 2502308 | 1, 5, 23, 93 | 8 | 7 |
| 67607 | 1000000 | 250755 | 0, 2, 11, 44 | 3 | 7 |
| 67607 | 10000000 | 2502376 | 20, 81, 328, 1318 | 186 | 23 |

Reproduction (exact integer arithmetic; JavaScript Number only for small indices, residues, and the bounded z list; all integer-root bounds are BigInt):

```js
function root(N,m) {
  if(N<=1n)return N;
  let lo=0n,hi=1n<<BigInt(Math.ceil(N.toString(2).length/m)+1);
  while(hi-lo>1n){let mid=(lo+hi)>>1n;
    if(mid**BigInt(m)<=N)lo=mid;else hi=mid;}
  return lo;
}
function pow(a,e,p){let u=1;
  while(e){if(e%2)u=u*a%p;a=a*a%p;e=Math.floor(e/2)}
  return u;
}
let primes=[];for(let p=3;p<=997;p+=2)
  if(primes.every(q=>q*q>p||p%q))primes.push(p);
let total=0;
for(let k of [21181,22699,24737,55459,67607])
for(let n of [1000000,10000000]){
  let L=Math.ceil(Math.log2(2*k)),r0=0;
  for(let r=0;r<=n/7;r+=4){
    if(r<=40*L)continue;
    let J=Math.floor((r-4)/(2*L)),d=(n-3*r)/4;
    if(d+1-J*(r-2*L)>=0)r0=r;else break;
  }
  for(let r=r0;r>=r0-12;r-=4){
    let h=(n+r)/4,d=n-3*h,J=Math.floor((r-4)/(2*L));
    let num=BigInt(4*k*k)**BigInt(J),shift=d+1-r*J;
    if(shift>=0)num<<=BigInt(shift);else num>>=BigInt(-shift);
    let B=Number(root(num,2*J)),bank=[];
    for(let z=17;z<=B;z+=8){
      let s=Math.floor(Math.sqrt(z));if(s*s!==z)bank.push(z);
    }
    total+=bank.length;
    for(let p of primes){
      if(!bank.length)break;
      let H=pow(2,h,p),U=pow(2,d,p),half=pow(2,h-1,p),
        a=half*half%p,b=H*(k%p)%p*U%p;
      let sq=new Uint8Array(p);for(let s=0;s<p;s++)sq[s*s%p]=1;
      bank=bank.filter(z=>{let w=z%p;return sq[(a*w%p*w%p-b+w+2*p)%p]});
    }
    if(bank.length)throw Error("unresolved z");
  }
}
if(total!==61562)throw Error("census mismatch");
```

This complements the independent short Sylow witness bank: the latter decides a supplied exponent, while the discriminant bank actually locates possible high-valuation factors. Neither establishes that one of the five multipliers has a prime term.