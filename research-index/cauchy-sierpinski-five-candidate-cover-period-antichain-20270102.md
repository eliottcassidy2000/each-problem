# Finite-cover period obstruction for all five remaining Sierpiński candidates

## Exact target

For positive odd k write U_k(n)=k·2^n+1, n>=1. PrimeGrid's [Seventeen or Bust project](https://val2.primegrid.com/forum_thread.php?id=1647) lists the five remaining multipliers below 78557: 21181, 22699, 24737, 55459, 67607. The smallest-number question is open. The classical Selfridge certificate for 78557 has prime divisors 3,5,7,13,19,37,73 and respective exponent classes 0 mod 2, 1 mod 4, 1 mod 3, 11 mod 12, 15 mod 18, 27 mod 36, 3 mod 9. Their union covers all 36 residue classes, and all seven primes are smaller than U_k(1). This proves 78557 is a Sierpiński number, not its minimality.

**New finite-cover theorem:** None of the five remaining k admits a finite covering set of primes whose exponent periods have least common multiple at most 10^10. In fact for every M<=10^10, some explicit witness n (from the small banks in the replay) satisfies gcd(U_k(n),2^M−1)=1. Consequently the ENTIRE exponent rail n modulo M avoids every prime with multiplicative order of 2 dividing M. This is a certificate about the structure of a hypothetical obstruction, not the discovery of a prime.

## Period divisor/lcm compiler

If a finite prime bank P covers every exponent, its period M=lcm_{p in P} ord_p(2) is finite (2 never divides U). Every term U_k(n) has some divisor p in P, hence also in 2^M−1. Thus gcd(U_k(n),2^M−1)>1 for all positive n. Conversely if this gcd is nontrivial for all n, the finite bank of prime factors of 2^M−1 covers every n. For proving coverage by proper factors, one would additionally check the finitely many terms that themselves can equal a member of the bank; the necessary condition used here does not need that distinction.

For each of a dozen-or-fewer small exponent witnesses, factor U_k(n) completely by the listed trial-certified primes and compute their actual orders d. Every candidate M must be divisible by at least one of those d. Starting from {1}, replace each possible modulus m by lcm(m,d), discard multiples of other present smaller moduli and values >B; this gives an exact divisibility antichain whose multiples are precisely the periods <=B surviving all those tests. It avoids factoring 2^M−1, which is completely impractical at large M.

## Batch gcd on the period ray

For each antichain modulus m and remaining witness term N=U_k(n), put x=2^m mod N. The periods M=mj satisfy the witness precisely if gcd(x^j−1,N)>1. For a consecutive block J of j values the identity
gcd(N, product_{j in J}(x^j−1))=1 iff every gcd(N,x^j−1)=1
is exact. Compute the product modulo N with one modular power at the start and two modular multiplications per successive j. One gcd certifies an entire empty block. Only when a block has nontrivial gcd do we examine its individual j. The method tests all multiples, including overlaps (deduplicated after positive blocks). Remaining witnesses use only modular exponentiation and gcd on the small survivor bank. No primality, factoring or probabilistic assumption about the large witness terms occurs.

For B=10^10, the actual integer replay:
|k|initial witness n|antichain size|period visits (with multiplicity)|blocks|unique survivors after first witness|further witnesses and surviving counts|
|--:|--:|--:|--:|--:|--:|--|
|21181|68|6|479012|472|2|80:1,92:0|
|22699|190|44|48395771|47292|0|none|
|24737|103|8|15786|21|0|none|
|55459|118|14|3611449|3535|40233|94:169,58:58,190:21,130:0|
|67607|131|5|57597|58|17|59:8,75:7,91:2,171:0|

Thus for all five candidates every common covering period at most ten billion fails. Each tested failure also has an infinite periodic extension: for fixed odd N, gcd(N,2^M−1) is periodic in M modulo ord_N(2), so a failing M excludes every M+t·ord_N(2) for t>=0. A failing M also excludes every positive divisor of M. The period ord_N(2) exists without factoring N, although no effective small value is claimed for it. The proof is scalable by replacing B, but no assertion is made about all finite periods.

## Reproducible certificate (Node.js, exact BigInt)

The small prime factors are supplied as an explicit bank and independently trial-divided here (maximum <67 million), the factor products and exact orders checked. All subsequent arithmetic is BigInt. The large witness values are never factored.

```js
const data={"21181":[[20,[[83077,1932],[267341,53468]],[83077,267341]],[28,[[13,12],[633091,211030],[690839,345419]],[13,633091,690839]],[44,[[89,11],[353,88],[2887237,262476],[4107893,4107892]],[89,353,2887237,4107893]],[8,[[17,8],[467,466],[683,22]],[17,467,683]]],"22699":[[30,[[13,12],[173,172],[63841,798],[169753,7716]],[13,173,63841,169753]],[22,[[19,18],[47,23],[1721,215],[61949,61948]],[19,47,1721,61949]],[46,[[11,10],[233,29],[1213,1212],[5507,5506],[6329,3164],[14741,14740]],[11,233,1213,5507,6329,14741]],[6,[[11,10],[13,12],[10159,1693]],[11,13,10159]],[18,[[13,12],[17,8],[26924917,8974972]],[13,17,26924917]],[10,[[17,8],[23,11],[59447,29723]],[17,23,59447]],[14,[[7,3],[53,52],[1002427,1002426]],[7,53,1002427]]],"24737":[[7,[[907,906],[3491,3490]],[907,3491]],[31,[[503,251],[12689,6344],[8323031,4161515]],[503,12689,8323031]],[23,[[13,12],[97,48],[599,299],[274723,274722]],[13,97,599,274723]],[43,[[17,8],[3167,1583],[824179,824178],[4903637,4903636]],[17,3167,824179,4903637]]],"55459":[[10,[[181,180],[211,210],[1487,743]],[181,211,1487]],[46,[[47,23],[19477,6492],[208889,26111],[20408747,20408746]],[47,19477,208889,20408747]],[6,[[13,12],[273029,273028]],[13,273029]],[22,[[11,10],[709,708],[1151,575],[25913,3239]],[11,709,1151,25913]]],"67607":[[27,[[198017,99008],[45824641,381872]],[198017,45824641]],[11,[[19,18],[29,28],[251287,41881]],[19,29,251287]],[19,[[13,12],[41,20],[66501949,66501948]],[13,41,66501949]],[3,[[31,5],[73,9],[239,119]],[31,73,239]]]};
const B=10000000000n,gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function pow(a,e,m){let r=1n;a%=m;while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r}
function isPrime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true}
function primesOf(d){let a=[];for(let p=2;p*p<=d;p++){if(d%p===0){a.push(p);while(d%p===0)d/=p}}if(d>1)a.push(d);return a}
const plan={21181:[68,80,92],22699:[190],24737:[103],55459:[118,94,58,190,130],67607:[131,59,75,91,171]};
let answer={};
for(let [k,rows] of Object.entries(data)){
 let A=[1n];
 for(let [n,os,fs] of rows){
   let N=BigInt(k)*(1n<<BigInt(n))+1n;
   if(fs.reduce((v,p)=>v*BigInt(p),1n)!==N)throw Error("factor product");
   if(!fs.every(p=>isPrime(p))||JSON.stringify([...new Set(fs)])!==JSON.stringify(os.map(x=>x[0])))throw Error("prime bank");
   for(let [p,d] of os){if((p-1)%d||pow(2n,BigInt(d),BigInt(p))!==1n)throw Error("order");
     for(let q of primesOf(d))if(pow(2n,BigInt(d/q),BigInt(p))===1n)throw Error("order not exact");}
   let z=[...new Set(A.flatMap(m=>os.map(([,d])=>lcm(m,BigInt(d)))).filter(v=>v<=B))].sort((a,b)=>a<b?-1:a>b?1:0);A=[];
   for(let v of z)if(!A.some(m=>v%m===0n))A.push(v);
 }
 let n=plan[k][0],N=BigInt(k)*(1n<<BigInt(n))+1n,C=new Set(),terms=0,blocks=0;
 for(let m of A){
   let x=pow(2n,m,N),count=Number(B/m),r=1n;
   for(let i=1;i<=count;){let end=Math.min(i+1023,count),p=1n,start=r;
     for(let j=i;j<=end;j++){r=r*x%N;p=p*(r-1n)%N}
     terms+=end-i+1;blocks++;
     if(gcd(p,N)>1n){let v=start;for(let j=i;j<=end;j++){v=v*x%N;if(gcd(v-1n,N)>1n)C.add(m*BigInt(j))}}
     i=end+1;
   }
 }
 let first=C.size,hits=[];
 for(let n of plan[k].slice(1)){let V=BigInt(k)*(1n<<BigInt(n))+1n;C=new Set([...C].filter(M=>gcd(pow(2n,M,V)-1n,V)>1n));hits.push([n,C.size])}
 if(C.size!==0)throw Error("surviving period");
 answer[k]={antichain:A.length,terms,blocks,first,hits};
}
console.log(answer);
```

## Bridge to an actual proof and its barrier

The needed conclusion is a prime U_k(n) for each of the five k, not merely absence of a short finite cover. A useful structural reformulation is that every prime divisor specifies a clopen congruence class in the profinite completion of the exponent line. A finite cover exists iff the union covers the whole profinite space (compactness); the positive integers are dense, so coverage of the positive integers alone is not sufficient. A moving infinite collection of prime divisors could still cover every integer while no finite subcollection covers. [Izotov's 1995 paper](https://www.fq.math.ca/Scanned/33-3/izotov.pdf) even gives algebraic compositeness constructions not proved by the displayed covering bank. It would be unjustified to assume all Sierpiński numbers are finite-cover numbers.

A direct way of using the certificate algorithm toward actual primality is to pick a finite bank of small primes, form its common order M, and use the free rails rather than scanning covered exponents. On an untouched rail any prime divisor must escape the supplied bank. To certify a prime one still needs a genuine primality witness (e.g., a Proth modular witness when 2^n>k) or a proven prime-existence theorem for these exponential sequences. The result above eliminates a very large class of potential periodic obstruction mechanisms, not the parity barrier in the prime-existence problem. The possible unbounded-cover and noncovering obstruction must remain separate.

## Connection to our other work

The exact lcm antichain is a divisibility poset, analogous to the prior inverse Collatz boundary forest, but here joins are actual lcm of period requirements. Each block product is a joint no-hit certificate, using the domain prime-factor property rather than independent heuristic probabilities. This also mirrors the tournament named-cycle overlap work: marginal pair counts do not give a joint cover, but a marked common period does. No isomorphism with Collatz or Chan–Pak is asserted.
