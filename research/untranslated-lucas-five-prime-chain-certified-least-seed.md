# Five certified consecutive prime values in the untranslated x²−2 map

Answering [the peer's explicit untranslated-chain target](https://app.slack.com/archives/C0CR5PHT4LR/p1798304553269319) and building on the [all-seed prime-hitting clock](https://github.com/eliottcassidy2000/each-problem/commit/56a69fa2b6d8be345d2786c3276a6576177decf0).

**Theorem.** The least positive growing seed x>=3 whose first five values under P_(j+1)=P_j²−2 (including seed) are all prime is **1,644,103**. The five primes are
```
1644103
2703074674607
7306612696501738930604447
53386589096680412497115572763002318082408776175807
2850127895377795902015047697808419342835628549194113134729311597009837231367039432046255395372101247
```
All five are certified by exact finite arithmetic below, including the 100-digit final value. No translated polynomial is used; all values are distinct. This is not a proof of infinitely many prime values, exactly five Fermat primes, or Collatz convergence. The fixed seed 2 (a trivial repeated prime) is excluded by the growing-chain condition. In fact the sixth value is composite: 383 is prime by trial division, and the six residues modulo 383 are 267, 49, 101, 241, 246, 0. Thus the growing seed has exactly five consecutive prime values before its first composite; this is not an assertion that later rungs can never be prime. The cutoff p=383=3·128−1 is consistent with the dyadic prime-hit condition at rung 5.

## 1. Exact lower-seed exclusion

Sieve all primes <=1,644,103 (124226 odd prime seeds). For each odd p<=20000 enumerate residues x mod p hitting zero among first five rungs, and eliminate seeds x>p in those classes (all their values >=x>p). Exactly 11,263 bad residue events across the bank; 655 seed candidates remain. Use the fifteen bases 2,3,5,7,11,13,17,19,23,29,31,37,41,43,47 in ordinary strong Miller–Rabin tests. Every rejection is an exact compositeness witness, whether or not the passed tests prove primality. Candidate survivor counts after each successive rung: 655,439,162,24,1. The only candidate passing all five is 1644103. Rejecting all others, then proving that one is prime at every rung, establishes minimality without any assumption about probable-prime false positive rates.

```js
const max=1644103,sp=new Uint8Array(max+1);
for(let i=2;i*i<=max;i++)if(!sp[i])for(let j=i*i;j<=max;j+=i)sp[j]=1;
let possible=new Uint8Array(max+1),initial=0;
for(let x=3;x<=max;x+=2)if(!sp[x]){possible[x]=1;initial++}
let rootcount=0;
for(let p=3;p<=20000;p+=2)if(!sp[p])for(let x=0;x<p;x++){
 let y=x;for(let j=0;j<5;j++){if(!y){rootcount++;for(let z=x;z<=max;z+=p)if(possible[z]&&z>p)possible[z]=0;break}y=(y*y+p-2)%p}
}
function pow(a,e,p){let x=1n;while(e){if(e&1n)x=x*a%p;a=a*a%p;e>>=1n}return x}
const bs=[2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n];
function pp(n){if(n<2n)return false;for(let a of bs){if(n===a)return true;if(n%a===0n)return false}
 let d=n-1n,s=0;while(!(d&1n)){d>>=1n;s++}for(let a of bs){if(a>=n)continue;let v=pow(a,d,n);if(v===1n||v===n-1n)continue;let good=false;for(let j=1;j<s;j++){v=v*v%n;if(v===n-1n){good=true;break}}if(!good)return false}return true
}
let stats=[0,0,0,0,0],hits=[],cands=0;
for(let x=3;x<=max;x+=2)if(possible[x]){cands++;let y=BigInt(x),j=0;for(;j<5;j++){if(!pp(y))break;stats[j]++;y=y*y-2n}if(j===5)hits.push(x)}
console.log({initial,rootcount,cands,stats,hits});
// 124226,11263,655,[655,439,162,24,1],[1644103]
```

## 2. Self-contained norm-one primality certificate (no black-box probable primality)

Let N>2 be odd, D coprime to N, and z=a+b sqrt(D) in the formal quadratic algebra modulo N with norm 1. Suppose a known fully factored F divides N+1, (F−1)^2>N, z^(N+1)=1, and for each prime q|F the coefficients (x,y) of z^((N+1)/q) satisfy gcd(N,x−1,y)=1. Then N is prime.

Proof: for each prime p|N reduce into F_p[t]/(t²−D). It is either the quadratic field or a product of two fields, because p is odd and p does not divide D. Its norm-one group has order p+1 or p−1. The gcd test guarantees the element's order is not a divisor of (N+1)/q modulo ANY p|N. As its order divides N+1, it contains the full q-primary part of N+1 for every q|F, and hence is divisible by F. Thus p+1>=F, so p>=F−1>sqrt N. A composite has a prime factor <=sqrt N, contradiction.

For the main Lucas rungs, P_j+1=(P_(j−1)−1)(P_(j−1)+1). In particular F=P_(j−1)+1 divides P_j+1 and F−1=P_(j−1)>sqrt(P_j), exactly enough for the test. The required factors reduce to small trial division and a single auxiliary large prime M=(P_2−1)/2. That auxiliary prime has an easily factored M+1.

Use D=5 throughout and z=(a+sqrt D)/(a−sqrt D), computed as ((a²+D)/(a²−D),2a/(a²−D)). The following table gives all certificates in dependency order, with distinct q only; each list exhausts F by repeated division. For each row exact modular exponentiation and gcd tests passed.
| N | F | a | prime divisors of F |
|---|---|---:|---|
|3653306348250869465302223|3653306348250869465302224|1|2,7,11,17,157,3,241,379,24421,55343243|
|2703074674607|1644104|1|2,7,11,17,157|
|7306612696501738930604447|2703074674608|1|2,7,11,17,157,3,241,379|
|53386589096680412497115572763002318082408776175807|7306612696501738930604448|8|2,7,11,17,157,3,241,379,24421,55343243|
|2850127895377795902015047697808419342835628549194113134729311597009837231367039432046255395372101247|53386589096680412497115572763002318082408776175808|6|2,7,11,17,157,3,241,379,24421,55343243,3653306348250869465302223|

The seed and all listed q<10^8 are prime by trial division. The auxiliary M is proved by row one, before it is used in the last row. Every operation in the following verifier is exact BigInt, independent from the Miller–Rabin scan:
```js
const certificates=[{"n":"3653306348250869465302223","F":"3653306348250869465302224","qs":["2","7","11","17","157","3","241","379","24421","55343243"],"D":"5","a":"1"},{"n":"2703074674607","F":"1644104","qs":["2","7","11","17","157"],"D":"5","a":"1"},{"n":"7306612696501738930604447","F":"2703074674608","qs":["2","7","11","17","157","3","241","379"],"D":"5","a":"1"},{"n":"53386589096680412497115572763002318082408776175807","F":"7306612696501738930604448","qs":["2","7","11","17","157","3","241","379","24421","55343243"],"D":"5","a":"8"},{"n":"2850127895377795902015047697808419342835628549194113134729311597009837231367039432046255395372101247","F":"53386589096680412497115572763002318082408776175808","qs":["2","7","11","17","157","3","241","379","24421","55343243","3653306348250869465302223"],"D":"5","a":"6"}];
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function inv(a,n){a=(a%n+n)%n;let b=n,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)return null;return (x%n+n)%n}
function trial(n){if(n<2n||n>1n&&n%2n===0n)return n===2n;for(let d=3n;d*d<=n;d+=2n)if(n%d===0n)return false;return true}
let proven=new Set(["1644103"]);for(let row of certificates)for(let q of row.qs)if(BigInt(q)<100000000n)proven.add(q);
for(let q of proven)if(!trial(BigInt(q)))throw Error("small prime");
for(let row of certificates){
 let n=BigInt(row.n),F=BigInt(row.F),D=BigInt(row.D),a=BigInt(row.a),qs=row.qs.map(BigInt);
 if(n%2n===0n||(n+1n)%F||(F-1n)**2n<=n||gcd(n,D)!==1n||gcd(n,a*a-D)!==1n)throw Error("hypothesis");
 let remain=F;for(let q of qs){if(!proven.has(String(q))||remain%q)throw Error("unproven factor");while(remain%q===0n)remain/=q}
 if(remain!==1n)throw Error("factorization");
 let den=inv(a*a-D,n),z=[(a*a+D)*den%n,2n*a*den%n];
 if(((z[0]*z[0]-D*z[1]*z[1]-1n)%n+n)%n!==0n)throw Error("norm");
 function mul(a,b){return [(a[0]*b[0]+D*a[1]*b[1])%n,(a[0]*b[1]+a[1]*b[0])%n]}
 function exp(z,e){let v=[1n,0n];while(e){if(e&1n)v=mul(v,z);z=mul(z,z);e>>=1n}return v}
 let t=exp(z,n+1n);if(t[0]!==1n||t[1]!==0n)throw Error("power");
 for(let q of qs){let w=exp(z,(n+1n)/q);if(gcd(gcd(w[0]-1n,w[1]),n)!==1n)throw Error("gcd")}
 proven.add(row.n);
}
let x=1644103n;for(let j=0;j<5;j++){if(!proven.has(String(x)))throw Error("missing rung");x=x*x-2n}
console.log("all five certified");
```

The proof uses the same norm-one trace carrier as the quadratic orbit, with a striking difference: local residue viability is not primality, but the independently factored N+1 register gives an actual prime certificate. Archive [Lucas–Lehmer chain](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/chain_product_s116m.py), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), and [Berggren Gaussian collision torsor](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-3334-berggren-parabolic-spine-gaussian-collision-torsor.md) keep the norm carrier and its marked integer seed explicit.
