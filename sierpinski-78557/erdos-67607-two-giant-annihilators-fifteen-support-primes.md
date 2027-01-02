# 67607 requires at least fifteen distinct order-prime axes, without giant primality assumptions

This is a strengthened finite-cover obstruction at **arbitrary period**, not a positive prime witness or proof of minimality of 78557. The six fully factored order menus in [the previous exact certificate](https://github.com/eliottcassidy2000/each-problem/commit/029c4da2a98bc271726c02ed3f0cb3dcb46a03f7) require at least seven primes from their explicit 23-prime support S. The prior [unfactored support result](https://github.com/eliottcassidy2000/each-problem/commit/8f60a2454dc7f74bb349fe5602e2fa1bda28254d) required twelve axes, of which four came from an anchor whose primality was sourced externally. Here two huge signed carriers contribute seven pairwise distinct outside-S axes, with exact modular checks and **no primality assumption on either carrier**.

## Annihilator carrier and universal order support

For a hypothetical finite congruence cover of exponents, let M be the lcm of its doubling orders. Any signed integer j has a positive representative modulo M. At that representative a covering prime p must divide N_j, where N_j=k 2^j+1 for j>=0 and N_j=k+2^(-j) for j<0, and ord_p(2) divides M. Thus every signed witness supplies a constraint on M, whether or not N_j is prime.

If an odd N satisfies 2^(N-1)=1 mod N, then all p|N satisfy ord_p(2)|(N-1). More generally for a prime q|N-1, gcd(N,2^((N-1)/q)-1)=1 forces q into EVERY possible order at that witness, even if N is composite. No factorization of N or the remaining part of N-1 is required. If T is the full S-smooth part of N-1 times the full powers of known outsiders, gcd(N,2^T-1)=1 forces another order-prime outside those labels. This is a prime-by-prime argument, not an inference from just the order of 2 modulo composite N.

## Two signed carriers

Put P=2^16389+67607 and Q=2^46549+67607. Both Fermat annihilator congruences pass exactly. The gcd(P-1,Q-1)=6. Their S-smooth parts are 6 and 54 respectively. The exact tests below give:

| carrier | named prime factors forced in every guard order | gcd of N and 2^((N-1)/q)-1 for each | gcd at full known smooth part | additional unknown outsider |
|---|---|---|---|---|
| P | 1913, 3472967, 13067773 | 1,1,1 | 1 | yes |
| Q | 3187, 655507 | 1,1 | 1 | yes |

All named outsider prime valuations in the corresponding N-1 are exactly one. The final smooth tests use exponents 6*1913*3472967*13067773 and 54*3187*655507. The seven required outsider primes are necessarily distinct: within a carrier the final unknown lies outside the named primes and S; across carriers their entire supports outside S are disjoint because their gcd is 6. This use of Q only requires its checked Fermat identity, not a certificate that Q is prime. It also removes the external primality premise for P.

## Escape the union of both giant carriers

Use the unfactored saturation lemma from the previous note with B=(P-1)(Q-1). Stripping primes <=10^6 gives 2^2 3^4 1913 3187 655507 and a residual U of 62888 bits. Adjoin stripped prime labels to S to obtain S'. For any witness N, set T=product over q in S' of q^floor(log_q(N-1)) and L=floor(log_(10^6+1)(N-1)). All orders supported on the union divide T U^L, regardless of valuations. Stream modular powers rather than forming the enormous exponent. Exact results:

| signed exponent | T bits | L | gcd(N, 2^(TU^L)-1) | final residue mod 1000000007 |
|---:|---:|---:|---:|---:|
|531|14048|27|1|75815530|
|-189|4721|9|1|307494125|
|491|12998|25|1|126618081|
|171|4666|9|1|588447492|
|251|6804|13|1|889728332|

All five witnesses force at least one prime outside the entire union, but we count only one new outsider, not five. The total is therefore **7+4+3+1=15 distinct prime divisors of M**, unconditionally at every possible finite-cover period. This does not preclude an infinite collection of prime factors varying with n or establish a positive prime witness.

## Exact replay

The menu input uses the fully factored orders already certified in the linked six-menu proof. The script independently recomputes the minimum support mask and verifies every modular/prime-label check above, including the two giant annihilators. For speed, since N=2^h+k, one fold replaces z by (z mod 2^h)-k floor(z/2^h); two folds followed by exact normalization yield z mod N (including negative intermediate values). No primality heuristic is used.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function pow(a,e,m){let r=1n;for(a%=m;e;e>>=1n,a=a*a%m)if(e&1n)r=r*a%m;return r}
function pop(x){let c=0;while(x){x&=x-1n;c++}return c}
const menus=[{"n":-37,"choices":[["5"],["2","3","7","181","211","691"]]},{"n":-13,"choices":[["2","19"],["2","3","5"]]},{"n":27,"choices":[["2","7","13","17"],["2","29","823"]]},{"n":131,"choices":[["2","7","17","53"],["2","3","43","5953","1046387959973","15439821333096031439"]]},{"n":35,"choices":[["2","5"],["2","461"],["2","3","176723083"]]},{"n":-69,"choices":[["3"],["3","7"],["3","367"],["3","61","28099","44959"]]}];
let S=[...new Set(menus.flatMap(r=>r.choices.flat()))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0);
function reduce(A){let B=[...new Set(A)].sort((a,b)=>pop(a)-pop(b)||(a<b?-1:1)),R=[];for(let x of B)if(!R.some(y=>(x&y)===y))R.push(x);return R}
let pos=new Map(S.map((p,i)=>[String(p),BigInt(i)]));
let A=[0n];for(let r of menus){let M=r.choices.map(y=>y.reduce((a,p)=>a|(1n<<pos.get(p)),0n));A=reduce(A.flatMap(a=>M.map(b=>a|b)))}
if(S.length!==23||A.length!==12||pop(A[0])!==7||A.filter(x=>pop(x)===7).length!==1)throw Error("radical");
let mask=A[0];if(S.filter((q,i)=>(mask>>BigInt(i))&1n).map(String).join(",")!=="2,3,5,7,13,17,53")throw Error("min");
function anchor(h,ps,smooth,checksum){
 const k=67607n,N=(1n<<h)+k,mask=(1n<<h)-1n;
 function red(z){z=(z&mask)-k*(z>>h);z=(z&mask)-k*(z>>h);while(z<0n)z+=N;while(z>=N)z-=N;return z}
 function fast(a,e){let r=1n;while(e){if(e&1n)r=red(r*a);e>>=1n;if(e)a=red(a*a)}return r}
 for(let i=1n;i<1000n;i++){let z=(N-i)*(N-2n*i);if(red(z)!==z%N)throw Error("reduction")}
 let m=N-1n,Z=1n;for(let q of S)while(m%q===0n){m/=q;Z*=q}
 if(Z!==smooth)throw Error("smooth");
 let b=1n;for(let p of ps){if(S.includes(p))throw Error("not outsider");for(let d=2n;d*d<=p;d++)if(p%d===0n)throw Error("prime");b*=p}
 let e=(N-1n)/b;if(e*b!==N-1n||ps.some(p=>e%p===0n))throw Error("valuation");
 let a=fast(2n,e);
 if(a%1000000007n!==checksum||fast(a,b)!==1n)throw Error("anchor Fermat");
 for(let p of ps)if(gcd(N,fast(a,b/p)-1n)!==1n)throw Error("mandatory outsider");
 if(gcd(N,fast(2n,smooth*b)-1n)!==1n)throw Error("residual outsider");
 return N
}
const P=anchor(16389n,[1913n,3472967n,13067773n],6n,701658049n);
const Q=anchor(46549n,[3187n,655507n],54n,557192477n);
if(gcd(P-1n,Q-1n)!==6n)throw Error("overlap");
let B=(P-1n)*(Q-1n),cap=1000000,small=[],sv=new Uint8Array(cap+1);
for(let p=2;p<=cap;p++)if(!sv[p]){if(p*p<=cap)for(let j=p*p;j<=cap;j+=p)sv[j]=1;let q=BigInt(p),a=0;while(B%q===0n){B/=q;a++}if(a)small.push([q,a])}
if(small.map(([p,a])=>p+":"+a).join(",")!=="2:2,3:4,1913:1,3187:1,655507:1"||B.toString(2).length!==62888)throw Error("strip");
let SS=[...new Set([...S,...small.map(x=>x[0])])];
for(let [j,bits,L,check] of [[531,14048,27,75815530n],[-189,4721,9,307494125n],[491,12998,25,126618081n],[171,4666,9,588447492n],[251,6804,13,889728332n]]) {
 let N=j<0?67607n+(1n<<BigInt(-j)):67607n*(1n<<BigInt(j))+1n;
 let T=1n;for(let q of SS){let z=q;while(z<N){T*=q;z*=q}}
 let a=0,z=1n;while(z<N){z*=BigInt(cap+1);if(z<N)a++}
 if(T.toString(2).length!==bits||a!==L)throw Error("clock");
 let x=pow(2n,T,N);if(gcd(x-1n,N)!==1n)throw Error("first guard");
 for(let i=0;i<a;i++)x=pow(x,B,N);
 if(gcd(x-1n,N)!==1n||x%1000000007n!==check)throw Error("saturated guard");
}
console.log("PASS fifteen independent order-prime obligations");
```

The carrier overlap is an actual divisor support, closer to the [marked residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) than a histogram. The key is that a pseudoprime-block annihilator can force a disjoint carrier without a primality claim.
