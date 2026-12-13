# 78,557 is least among full period-36 prime covers

A Sierpiński number is an odd positive k such that k·2^n+1 is composite for every positive n. Selfridge's cover proves that 78,557 works. Its unrestricted minimality remains open: [PrimeGrid's remaining list](https://www.primegrid.com/forum_thread.php?id=13913) gives **21,181; 22,699; 24,737; 55,459; 67,607**. [The official test ranges](https://primegrid.com/stats_sob_llr.php) are search progress, not proofs for all exponents. No candidate is eliminated in this note.

## Complete classification at period dividing 36

If a finite odd-prime cover has common period dividing 36, every covering prime divides 2^36−1. Its full bank is

    3, 5, 7, 13, 19, 37, 73, 109.

This follows from 2^36−1=3³·5·7·13·19·37·73·109. All listed primes are readily checked by trial division. The known [seven-prime bank](https://oeis.org/A244562) does not include 109, whose order is 36. For that bank the known count is 144 classes modulo 140,100,870. With **all eight primes allowed**, there are exactly **33,408 odd coefficient classes modulo 15,270,994,830**. The smallest positive representative is 78,557, and the second smallest is 322,523. Since every covered k is at least 78,557, all divisors used are proper even at the smallest positive exponent. Thus 78,557 is the least in this complete finite-period sector, not just in the seven-prime bank.

Replay: for each prime and each coefficient residue, store a 36-bit mask of the exponents it covers. Combine coefficient residues by CRT, keeping parity odd. The maximum sizes of remaining masks bound how many uncovered residues the remaining primes can fill. Reject only if this bound is smaller than the number of unfilled positions. Every full cover corresponds to exactly one CRT class. BigInt is used for the masks; all CRT integers are less than 2^53.

```js
const primes=[3,7,5,73,13,19,37,109], period=36, all=(1n<<36n)-1n;
const pop=x=>{let n=0;while(x){x&=x-1n;n++;}return n;};
const options=primes.map(p=>Array.from({length:p},(_,r)=>{
 let a=1,m=0n;for(let e=0;e<period;e++){if((a*r+1)%p===0)m|=1n<<BigInt(e);a=a*2%p;}return [r,m];
}));
const spare=Array(primes.length+1).fill(0);
for(let i=primes.length-1;i>=0;i--)spare[i]=spare[i+1]+Math.max(...options[i].map(x=>pop(x[1])));
const mods=[2], inv=[];for(const p of primes){inv.push(Array.from({length:p},(_,j)=>j).find(j=>mods.at(-1)*j%p===1));mods.push(mods.at(-1)*p);}
let count=0,first=Infinity,second=Infinity,nodes=0;
function walk(i,hit,a){
 nodes++;if(pop(all^hit)>spare[i])return;
 if(i===primes.length){count++;if(a<first){second=first;first=a;}else if(a<second)second=a;return;}
 const p=primes[i],M=mods[i];
 for(const [r,m] of options[i]){
  const z=((r-a%p+p)*inv[i])%p;walk(i+1,hit|m,a+z*M);
 }
}
walk(0,0n,1);
console.log({count,first,second,modulus:mods.at(-1),nodes});
```

For a direct check of Selfridge's original cover on 78,557, its seven classes, in the same prime order excluding 109, are n≡0 mod 2, 1 mod 4, 1 mod 3, 11 mod 12, 15 mod 18, 27 mod 36, and 3 mod 9. Their union covers all 36 residues.

## Further restrictions on covers, not on primality

For a finite cover of common period L, at each chosen test exponent n some prime factor p of k·2^n+1 must have ord_p(2)|L: substitute a sufficiently large positive exponent congruent to n modulo L. Choosing one order from each row and minimizing the LCM gives the necessary lower bounds 21,252; 360; 909,624; 4,140; 495,040 in the order of the five candidates. The independent [signed-exponent calculation](https://github.com/eliottcassidy2000/math/commit/2ee8db5170d084cfca1331b311eed027f2cc505d) gives much larger bounds, and the [large-prime packing](https://github.com/eliottcassidy2000/math/commit/fa05b585edcf12c02f2e474cc8c1466245391cee) gives complementary cardinality restrictions. The short positive-only replay below is an independent audit, not a substitute for the stronger signed bounds.

```js
const rows={
21181:[[20,[83077,267341]],[44,[89,353,2887237,4107893]]],
22699:[[10,[17,23,59447]],[22,[19,47,1721,61949]],[46,[11,233,1213,5507,6329,14741]]],
24737:[[1,[5,5,1979]],[7,[907,3491]],[19,[11,17,17,4079683]],[31,[503,12689,8323031]]],
55459:[[10,[181,211,1487]],[46,[47,19477,208889,20408747]]],
67607:[[27,[198017,45824641]],[35,[11,22129,9543046483]]]
};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
function fac(n){let A=[];for(let p=2n;p*p<=n;p+=p===2n?1n:2n)while(n%p===0n){A.push(p);n/=p;}if(n>1n)A.push(n);return A;}
function mp(a,k,p){let b=1n;for(;k;k>>=1n,a=a*a%p)if(k&1n)b=b*a%p;return b;}
function order(p){let u=p-1n;for(const t of new Set(fac(u)))while(u%t===0n&&mp(2n,u/t,p)===1n)u/=t;return u;}
for(const [k,R] of Object.entries(rows)){
 let D=[1n];
 for(const [n,raw] of R){let P=raw.map(BigInt);if(P.reduce((v,p)=>v*p,1n)!==(BigInt(k)<<BigInt(n))+1n||P.some(p=>fac(p).length!==1))throw Error('factorization');
 const U=[...new Set(P)].map(order);D=[...new Set(D.flatMap(d=>U.map(u=>lcm(d,u))))];D=D.filter(d=>!D.some(v=>v<d&&d%v===0n));}
 console.log(k,D.reduce((x,y)=>x<y?x:y).toString());
}
```
