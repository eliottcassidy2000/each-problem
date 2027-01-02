# Named transfer 793: exact optimal-denominator census for S20e composite-runner family

Source: KPS 2026-07-06 s20e, receipt [d61c56b](https://github.com/eliottcassidy2000/math/commit/d61c56bfbfef5d043ba00e9aedb719bca0ab6f44), logical index 3075, frozen source ref 7aa86d85a019c1b5744e217af7c38e608234b470. Read the actual 73-line script and its output. The output correctly gives minimum clearing denominator 37 for B=6,8,10,12, but the source prose's proposed q=53 for B=50 is not the actual minimum. It also labels the best margin at the first clearing denominator as global M(F), which is incorrect.

For positive integer c put F_c={c,2c,...,11c,12c+1}. Define M(F)=max_t min_{v∈F} ||vt||.

**Exact optimum.** The twelve circle sites 0,ct,...,11ct show M(F_c)<=1/12: some consecutive gap is at most 1/12 and its difference is a multiple from 1 through 11 of ct. Equality for the core means all twelve circular gaps equal 1/12, precisely ct≡j/12 where gcd(j,12)=1. In that situation (12c+1)t≡t mod1, so the full optimizer set modulo 1 is exactly
    t=a/(12c), gcd(a,12)=1, c<=a<=11c.
It is nonempty: a=6c-1 or 6c+1 both satisfy the conditions for all c>=1. Thus M(F_c)=1/12 identically, strictly above 2/25. If 12|c there are exactly 10c/3 optimal times modulo 1 (every block of 12 has 4 allowed numerators; endpoints are not units).

**Minimum optimal denominator.** For t=b/q reduced, the denominator of ct is q/gcd(c,q). Therefore a maximizer necessarily has q/gcd(c,q)=12, i.e.
    q = 12 * 2^v2(c) * 3^v3(c) * d,
where d runs over divisors of the prime-to-6 part of c. Each such q has a valid maximizer: q/2-1 is a unit mod q since q is divisible by 12 (its gcd with q equals gcd(q/2-1,2)=1), and its distance from an integer divided by q is 1/2-1/q>=1/12. Hence minimal q_opt = 12*2^v2(c)*3^v3(c). For c=lcm(1,...,B), q_opt=12*2^floor(log2 B)*3^floor(log3 B), between 2B² and 12B². This is the exact denominator attaining the optimum, distinct from the smaller denominator attaining margin 2/25. Global rational modulus caps fail in both senses (the core itself excludes every q<=B at any positive margin).

**Correction to the source's real B=50 family.** c=3099044504245996706400. Exact independent modular replay of every a=1,...,q-1 for 2<=q<=73 (2628 checks) gives first clearing denominator **73**, a=33, margin 6/73. For all q<=50 core residues vanish. The only positive best numerators over q=51..72 occur at (q,m)=(53,4),(59,4),(61,4),(67,5),(71,5); each has 25m<2q. At q73, 25*6>=2*73. The exact optimal denominator is 10368 with a=5183; margin 1/12. This confirms the above-window classification but disproves the specific q=53 claim. The same independent code matches the four tractable analogs (B=6,8,10,12) at q37, margin 3/37; also B=53 clears at q61, not the next free prime 59, and B=100 at q137.

Replay: use integer arithmetic and scan a,q as follows:
```js
let c=3099044504245996706400n;
for(let q=2;q<=73;q++){
 let R=Array.from({length:11},(_,i)=>Number(BigInt(i+1)*c%BigInt(q))).concat([Number((12n*c+1n)%BigInt(q))]);
 let best=0,a0=0;
 for(let a=1;a<q;a++){
  let m=Math.min(...R.map(v=>Math.min(v*a%q,q-v*a%q)));
  if(m>best){best=m;a0=a;}
 }
 if(25*best>=2*q){if(q!==73||a0!==33||best!==6)throw Error("unexpected");break;}
}
```

Thus neither the bounded random bank nor the first prime free of the core gcd certifies the entire family. The exact maximizer register is a two-prime conductor, whereas threshold-level clearance also depends on the literal outsider residue. This is a correction and stronger explicit family theorem, not a claim that the general LRC14 gap is empty.
