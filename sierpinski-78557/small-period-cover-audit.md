# 78,557 is minimal among odd coefficients with a period-36 covering certificate

**Scope.** A period-M certificate is a proof of compositeness of k·2^n+1 using prime divisors whose multiplicative orders of 2 divide M, and covering all residues n mod M. Such a cover is sufficient for Sierpiński status when the assigned primes are proper divisors, but not known to be necessary. Absence of a cover does **not** exhibit a prime term.

Every eligible odd prime divides 2^M−1. For each prime p in that complete factorization and residue x≡k mod p, record the residues n with x≡−2^(−n) mod p, then take the union. This is an exhaustive finite calculation, not a sample of primes or exponents.

For M=36 the entire prime list is 3,5,7,13,19,37,73,109. Among all 39,279 positive odd k≤78,557, **only 78,557 covers every residue**. Independently, its following seven-prime cover demonstrates compositeness for every n≥1; each term is larger than every listed divisor.

    prime:     3  5  7  13  19  37  73
    modulus:   2  4  3  12  18  36   9
    residue:   0  1  1  11  15  27   3

The same finite program gives 78,557 as the unique complete cover below or at that coefficient for M=72. For M=48,60,84,96 it finds no cover at or below 78,557, including for 78,557 itself; those periods do not necessarily include every modulus used in the seven-prime proof.

The five open coefficients on the [PrimeGrid project list](https://www.primegrid.com/forum_thread.php?id=1647&nowrap=true) have these uncovered period-36 residues in ascending coefficient order:

    21181:  8,20,32
    22699: 10
    24737:  7,19,31
    55459: 10,22
    67607: 23,27,35

The almost-complete 22,699 cover does not prove that its class 10 contains a prime; it only reduces where a witness must lie relative to this prime bank. [Filaseta et al.](https://math.colgate.edu/~integers/x75/x75.pdf#page=2) distinguish the same five open searches from the proved upper benchmark 78,557.

## Exact replay (JS)

The two factors 2^(M/2)±1 are trial factored to completion; the returned factors are prime by the factorization loop. Each of the six audits checks every odd coefficient in the stated interval.

```js
function factor(n){
 const f=[];for(let p=2n;p*p<=n;p=p===2n?3n:p+2n)if(n%p===0n){let e=0;do{n/=p;e++;}while(n%p===0n);f.push([p,e]);}
 if(n>1n)f.push([n,1]);return f;
}
function audit(M){
 const t=1n<<BigInt(M/2),Q=factor(t-1n).concat(factor(t+1n)).sort((a,b)=>Number(a[0]-b[0]));
 if(Q.reduce((z,[p,e])=>z*p**BigInt(e),1n)!==(1n<<BigInt(M))-1n)throw Error('factorization');
 const mask=(1n<<BigInt(M))-1n;
 const rows=Q.map(([p])=>{
   const m=new Map(),inv=(p+1n)/2n;let x=p-1n;
   for(let j=0;j<M;j++){m.set(x,(m.get(x)??0n)|(1n<<BigInt(j)));x=x*inv%p;}
   return [p,m];
 });
 const covered=k=>rows.reduce((z,[p,m])=>z|(m.get(BigInt(k)%p)??0n),0n);
 let survivors=[];for(let k=1;k<=78557;k+=2)if(covered(k)===mask)survivors.push(k);
 const holes=[21181,22699,24737,55459,67607].map(k=>Array.from({length:M},(_,i)=>i).filter(i=>!(covered(k)>>BigInt(i)&1n)));
 return {M,primes:Q.map(([p])=>String(p)),survivors,holes};
}
console.log([36,48,60,72,84,96].map(audit));
```