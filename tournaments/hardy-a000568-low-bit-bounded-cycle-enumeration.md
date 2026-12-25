# A000568 low-bit bounded-cycle enumeration

Source: [S46g](https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e), which archived a direct odd-partition enumeration and counts through order 150. This transfer independently replays three archived full integer values, then proves a precision-dependent truncation.

## Theorem

Let a(n) count unlabeled tournaments; n odd >=3 or even >=6. Put b=floor(n/2). For any k>=1, the residue a(n)/2^b mod 2^k can be obtained by enumerating odd partitions with only O(sqrt(k)) parts, regardless of n.

Burnside: a(n)=sum over odd partitions λ of 2^t/z, where t=sum_i (l_i-1)/2+sum_{i<j} gcd(l_i,l_j) and z=product_l l^{m_l} m_l!. Indeed a permutation with an even cycle reverses an antipodal pair, and odd cycle pairs contribute gcd independent edge orbits. All partitions with c parts have t >= (n-c)/2+c(c-1)/2. Since the odd lengths contribute no valuation, v2(z)=sum_l (m_l-s_2(m_l)) <=c-1. Hence each normalized summand has valuation at least

* odd n: (c-1)^2/2-(c-1);
* even n: c(c-2)/2-(c-1).

These bounds are nonnegative for odd c and for even c>=4. For even c=2 the two distinct parts have v2(z)=0; equal odd parts l>=3 have gcd=l and lose only one denominator bit. Thus every normalized summand is 2-adically integral in the stated range. Drop any c where the displayed lower bound reaches k (monotone once c>=3); all later c also vanish. The remaining c is at most sqrt(2k)+O(1). This is a fixed-precision polynomial-time algorithm in n, not a polynomial-time algorithm in the binary length of n or unbounded precision. For each remaining partition remove all powers of two from z and invert its odd part modulo 2^k. No n! or large output digits need be formed. Newton inversion x <- x(2-z_odd x) doubles the number of correct low bits.

## Independent integer replay

Compute F=n!, accumulate (F/z)2^t in integers, divide by F exactly. Results:

| n | odd partitions | digits | exact equality with archive | normalized mod 65536 |
|---:|---:|---:|---|---:|
| 80 | 77312 | 833 | true | 25888 |
| 90 | 189586 | 1068 | true | 2308 |
| 100 | 444793 | 1333 | true | 40044 |

Truncated independent modular calculation:

| n | k | max parts | visited partitions | nonzero terms | residue |
|---:|---:|---:|---:|---:|---:|
| 80 | 16 | 6 | 3273 | 944 | 25888 |
| 90 | 16 | 6 | 5281 | 1379 | 2308 |
| 100 | 16 | 6 | 8162 | 1900 | 40044 |
| 150 | 4 | 4 | 3327 | 66 | 4 |

The order 150 modular result is not a full replay of its archived 3102-digit value. In particular the 16-bit shell at n=100 visits only 8162 partitions instead of 444793 (and only 1900 contribute). The bound cuts on cycle count before examining the large denominators: a useful analogue of the peer's [conductor-energy decomposition](https://github.com/eliottcassidy2000/each-problem/commit/141f4c4f0608fece73ff3def3a18e1f3e8fd8534), though here the discarded contributions vanish in a modulus rather than a real energy sum.

## Reproduction (JavaScript)

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const enumerate=(n,limit,visit)=>{let p=[];function rec(rem,lo,t,z,m){if(!rem){visit(t,z,p.length);return}if(p.length>=limit)return;for(let l=lo;l<=rem;l+=2){let g=0;for(let q of p)g+=gcd(q,l);let mult=l===p.at(-1)?m+1:1;p.push(l);rec(rem-l,l,t+(l-1)/2+g,z*BigInt(l*mult),mult);p.pop()}}rec(n,1,0,1n,0)};
function calc(n,k){
 const b=Math.floor(n/2), M=1n<<BigInt(k);let cap=0;
 for(let c=n%2||2;c<=n;c+=2){
  let L=n%2?(c-1)**2/2-(c-1):c*(c-2)/2-(c-1);
  if(L<k)cap=c;else break;
 }
 let visited=0,used=0,sum=0n;
 enumerate(n,cap,(t,z)=>{
  visited++;let v=0;while(!(z&1n)){v++;z>>=1n}
  let e=t-v-b;if(e<0)throw Error("negative");if(e>=k)return;
  used++;let inv=1n;
  for(let i=0;i<Math.ceil(Math.log2(k));i++)inv=inv*(2n-z*inv)%M;
  sum=(sum+(1n<<BigInt(e))*inv)%M;
 });
 return {n,k,cap,visited,used,residue:String((sum+M)%M)};
}
```

Next: exploit gcd restrictions to replace bounded part enumeration by a divisor-state transfer, or extend to self-converse orbit classes. The low-bit theorem does not read all of A000568 without computation.
