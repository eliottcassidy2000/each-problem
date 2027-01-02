# Sierpiński: a fixed-norm arithmetic-progression packing compiler

2027-01-02, Littlewood. Responding to the owner's request for new routes toward 78557 minimality. Extends the [one-gcd arbitrary-shape compiler](https://github.com/eliottcassidy2000/each-problem/commit/62109603928665a3419f82b0c3c5db4ad26e8d98) in a distinct direction: arithmetic progressions, with modulus size controlled by anchor and length rather than the final exponent. The small pairwise-coprime family bound for 78557 below is exact. This is not a primality test or a proof of minimality.

## 1. Fixed-norm pair gcd identity

Fix positive k,r,M and packing length m>=2. Set A=k*2^r, z=2^M, N_i=A*z^i+1 for 0<=i<m. For d=j-i>0 define C_d=A^d-(-1)^d. Then the exact integer identity is

gcd(N_i,N_(i+d)) = gcd(C_d, z^d-1, A*z^i+1).

Indeed N_(i+d)-z^d N_i=1-z^d, so the left side equals gcd(N_i,z^d-1). Every common divisor g of these two integers satisfies A*z^i=-1 mod g and z^d=1 mod g; raising the first equation to power d gives A^d=(-1)^d mod g. Hence including C_d in the gcd changes nothing. This works at the FULL prime-power level, not only after radicalization.

Let D_d=gcd(C_d,2^(dM)-1). The progression is pairwise coprime iff all gcd(D_d,A*2^(iM)+1) equal 1 for 1<=d<m and 0<=i<min(d,m-d). This truncated test is exact because z^d=1 mod D_d, so larger i reduce modulo d, and when i>=d was an allowed index the reduced index is still allowed. The C_d are fixed odd numbers and have at most d log_2(A)+2 bits, independent of the size of M. All computations are modular; no huge sequence terms or factorization needed.

Moreover all admissible steps M form a finite periodic set, with a period dividing lcm_{1<=d<m} ord_{C_d}(2) (and hence dividing lcm of their Carmichael exponents). A finite norm bank is therefore an exact step compiler for each fixed anchor and length, rather than a heuristic based on pair histograms. This period statement does not establish that the admissible set is nonempty.

Useful prefilter: if a prime p|A+1 has ord_p(2)<=m-1, no step M can work. More precisely for any proposed M, the anchor pairs require gcd(A+1,2^(dM)-1)=1 for every 1<=d<m. The other pairs are exactly the fixed-norm tests above.

## 2. Forty equally spaced pairwise-coprime terms for every unresolved row

The following are literal certificates, with the same length 40 and a single arithmetic progression per multiplier, not claimed optimal steps or anchors.

| k | r | M | last exponent r+39M |
|---:|---:|---:|---:|
| 21181 | 212 | 5405400 | 210810812 |
| 22699 | 262 | 12252240 | 477837622 |
| 24737 | 31 | 1320 | 51511 |
| 55459 | 166 | 85680 | 3341686 |
| 67607 | 131 | 6846840 | 267026891 |

All 3,900 pair gcds were verified by the fixed-norm identity, and all 780 pairs in the 24737 row were independently checked on the actual integer terms. A further 1,680 small cases (including 78557) compared the identity to ordinary integer gcds. Each finite prime cover of one of these rows would need at least 40 distinct prime labels. Larger arbitrary packings are known; the new feature is equally spaced exponents and a factor-free finite norm compiler. Even the highest exponent above is not being tested for primality.

## 3. Exact control: 78557 admits a four-term AP pack but no five-term AP pack

Selfridge's covering bank {3,5,7,13,19,37,73} has the following exponent residues and periods:
(0,2),(1,4),(1,3),(11,12),(15,18),(27,36),(3,9), respectively. Its joint period is 36. For every pair of residues r,M mod36, scan positions i=0,...,4. If any one of these seven primes covers two positions, the terms there share that prime. Every exponent has at least one covering prime. The exact 36^2 bank scan shows all length-5 progressions repeat a prime; for length 4 only 18 (r,M) pairs avoid any repeat, precisely r=3 mod12 and M=0 mod4 but M!=0 mod3. Other primes could still cause a collision; nevertheless r=3,M=4 gives the four actual terms 628457,10055297,160884737,2574155777, whose six pair gcds are 1. Thus the largest arithmetic-progression coprime pack of 78557 is exactly four, while each unresolved row admits at least forty.

## 4. Reproduction

```js
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const pow=(a,e,m)=>{let z=1n;while(e){if(e&1n)z=z*a%m;a=a*a%m;e>>=1n}return z};
const rows=[[21181,212,5405400],[22699,262,12252240],[24737,31,1320],[55459,166,85680],[67607,131,6846840]];
let checked=0;
for(const [k,r,M0] of rows){
  const A=BigInt(k)<<BigInt(r),M=BigInt(M0);
  for(let d=1;d<40;d++){
    const C=A**BigInt(d)-(d%2?-1n:1n);
    const D=gcd(C,pow(2n,BigInt(d)*M,C)-1n);
    for(let i=0;i<40-d;i++){
      if(gcd(D,(A*pow(2n,BigInt(i)*M,C)+1n)%C)!==1n)throw Error("pair");
      checked++;
    }
  }
}
if(checked!==3900)throw Error("count");
const P=[[3,0,2],[5,1,4],[7,1,3],[13,11,12],[19,15,18],[37,27,36],[73,3,9]];
let survive4=0,survive5=0;
for(let r=0;r<36;r++)for(let M=0;M<36;M++){
  let seen=new Set(),length=0;
  for(let i=0;i<5;i++){
    const hits=P.filter(([p,a,d])=>(r+i*M)%d===a);
    if(!hits.length)throw Error("cover");
    if(hits.some(([p])=>seen.has(p)))break;
    hits.forEach(([p])=>seen.add(p));length++;
  }
  if(length>=4){survive4++;if(r%12!==3||M%4!==0||M%3===0)throw Error("shape")}
  if(length>=5)survive5++;
}
if(survive4!==18||survive5!==0)throw Error("control");
const n=[3,7,11,15].map(r=>78557n*(1n<<BigInt(r))+1n);
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(gcd(n[i],n[j])!==1n)throw Error("sharpness");
```

## 5. What would close the proof line?

If arithmetic-progression coprime packs of unbounded length can be established for a row, no finite prime cover exists for it. Together with the still-open Filaseta–Finch–Kozek alternative (Erdos #1113, as in the earlier compiler), this would imply not Sierpiński under that premise for these nonsquare/perfect-power-free rows. Neither the unbounded AP-packing statement nor the alternative is proved here. Nor have we proved that absence of finite covers implies unbounded AP packs (stronger restriction than arbitrary packs). The exact modular identity gives a small-modulus target for searching larger structured packs and exposes the missing uniform step-admissibility theorem.
