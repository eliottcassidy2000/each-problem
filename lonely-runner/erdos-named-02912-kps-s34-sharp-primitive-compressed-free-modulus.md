# Transfer 630 — S34: sharp compressed primitive divisibility capacity, and the false first-free witness equivalence

Read [actual S34](https://github.com/eliottcassidy2000/math/commit/a955ece1c53da3e3d79487d8e633dffd730d1104), its literal divisibility/census scripts and [reflection](https://github.com/eliottcassidy2000/math/blob/a955ece1c53da3e3d79487d8e633dffd730d1104/07-reflections/the-census-costs-logM-alignment-costs-magnitude.md). The source's PNT argument for the first free modulus is valid asymptotically. The asserted equivalence to the first lonely denominator and the alleged incompatibility of CRT alignment with compression are false. Here is a sharp asymptotic for the actual divisibility register and an explicit counterfamily for the equivalence.

## Sharp capacity even with primitive distinct near-equal speeds
Fix r>=2 and epsilon>0. Let F_r(M,epsilon) be the largest first free divisor q0 (least integer q>=2 dividing NONE of the speeds) among r distinct positive integers <=M, gcd 1, ratio max/min<=1+epsilon. Then
F_r(M,epsilon)=(r+o(1)) log M.
Upper: every prime p<q0 divides some speed, so theta(q0-1)<=sum log v_i<=r log M. PNT yields the upper bound. Strictly speaking the endpoint q0 needs excluding if prime.

Lower construction for Q tending to infinity:
1. Put L=product over p<=sqrt(Q) of p^floor(log_p Q). Then log L<=pi(sqrt(Q))*log Q=o(Q). Every integer <=Q has at most one prime factor >sqrt(Q), with exponent one.
2. Choose a set of primes p>Q/2 with total log weight Q/r+o(Q), possible by PNT (r=2 can use essentially all primes in the upper half). Put their product in distinguished seed s_0. An integer <=Q divisible by such a prime is that prime itself.
3. Assign all other primes sqrt(Q)<p<=Q to r-1 bins, greedily balancing the logarithmic weights. Total remaining weight Q(1-1/r)+o(Q), each assigned weight O(log Q). Multiply each bin by L; then every other seed has log <=Q/r+o(Q). Their product seeds are pairwise disjoint in large-prime factors; the distinguished seed is coprime to every other seed. Every integer 2..Q divides at least one seed, by the at-most-one-large-prime observation.
4. For any fixed eta in (0,r) take Q=floor((r-eta)log M). Every seed is <=M^(1-eta/(2r)) for sufficiently large M. For each choose a distinct prime multiplier in [M/((1+epsilon)s_i),M/s_i] greater than Q. PNT supplies sufficiently many choices in all these fixed relative-width intervals. Then the padded speeds all lie in [M/(1+epsilon),M], have distinct padding primes (hence are distinct), and their gcd is still one: no prime is common to all original seeds, and no padding prime divides a seed or another padding prime. Every q<=Q remains blocked.
Let eta tend to zero. This proves the sharp coefficient r, on primitive distinct arbitrarily compressed banks for every sufficiently large M. It also gives a lower bound for actual first lonely denominator for any positive clearance, if a witness exists; it does not give an upper bound on that denominator. For r=13 the coefficient is exactly 13 in the *divisibility* problem, not necessarily the optimal witness-denominator coefficient.

## Explicit compressed first-free failure at 17
Let L=lcm(1..16)=720720 and N=L(7+17K), K>=0. N=1 mod17. The following 13 offsets added to N form a distinct primitive bank:
0,8,5,12,6,2,4,14,17,18,19,20,21.
All q<=16 divide N; every one of the 13 speeds is nonzero mod17. Thus q0=17. But the first eight residues are 1,9,6,13,7,3,5,15, i.e. the inverses of 1..8 mod17. For every nonzero numerator a mod17, some marked residue v has va=+/-1 mod17, so ||va/17||=1/17<1/14. Hence NO numerator at q0 is a lonely witness. The bank contains adjacent integers N+4,N+5, so gcd=1. Its ratio tends to one as K grows. N=5045040 at K=0. Since all speeds are near equal, t=1/(min+max) is actually strictly lonely at threshold 1/14 (min/(min+max)>1/14). Thus this family directly refutes q_first_lonely=q0, even for strict-safe primitive compressed banks. It also refutes the qualitative claim that CRT alignment necessarily destroys compression; a rise in *absolute* height can preserve arbitrarily small relative spread. This does not preclude other ways of proving a logarithmic upper bound on the actual witness denominator.

## Exact finite checks
In the asymptotic construction, the following alternative deterministic padding is convenient for finite diagnostics: let M be the distinguished seed multiplied by the first prime >Q repeatedly until M>=Q^3 max(seed). For each other seed choose the largest cofactor <=M/s_i coprime to M and giving an unused speed. Check gcd, distinctness, all divisibilities through Q, and actual first free modulus by integers. The table gives exact q0 and decimal length, with q0/log M diagnostic (rounded). All seven examples have max/min<1+10^-6 exactly.
| Q | q0 | digits M | q0/log M (approx) |
|---:|---:|---:|---:|
|100|103|18|2.552432|
|200|202|27|3.288355|
|500|502|44|4.955001|
|1000|1006|72|6.076218|
|2000|2011|117|7.517866|
|5000|5006|239|9.112111|
|10000|10006|429|10.150872|
```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},primes=N=>{let a=new Uint8Array(N+1),out=[];for(let p=2;p<=N;p++)if(!a[p]){out.push(p);for(let j=p*p;j<=N;j+=p)a[j]=1}return out},ln=x=>{let t=x.toString(),k=Math.min(15,t.length);return Math.log(Number(t.slice(0,k)))+(t.length-k)*Math.log(10)};
for(let Q of [100,200,500,1000,2000,5000,10000]){
 let ps=primes(2*Q),small=1n;for(let p of ps.filter(p=>p*p<=Q)){let z=p;while(z*p<=Q)z*=p;small*=BigInt(z)}
 let big=ps.filter(p=>p*p>Q&&p<=Q),theta=ps.filter(p=>p<=Q).reduce((a,p)=>a+Math.log(p),0),used=new Set,seed=[1n,...Array(12).fill(small)],w=0;
 for(let p of big.filter(p=>p>Q/2)){if(w>=theta/13)break;seed[0]*=BigInt(p);used.add(p);w+=Math.log(p)}
 for(let p of big)if(!used.has(p)){let i=1;for(let j=2;j<13;j++)if(seed[j]<seed[i])i=j;seed[i]*=BigInt(p)}
 let mx=seed.reduce((a,b)=>a>b?a:b),P=BigInt(ps.find(p=>p>Q)),M=seed[0],N=mx*BigInt(Q)**3n;
 while(M<N)M*=P;let bank=[M];
 for(let j=1;j<13;j++){let k=M/seed[j];while(gcd(k,M)!==1n||bank.includes(seed[j]*k))k--;bank.push(seed[j]*k)}
 if(bank.reduce(gcd)!==1n||new Set(bank).size!==13)throw Error("primitive/distinct");
 for(let d=2;d<=Q;d++)if(!bank.some(v=>v%BigInt(d)===0n))throw Error("miss");
 let q=Q+1;while(bank.some(v=>v%BigInt(q)===0n))q++;
 let min=bank.reduce((a,b)=>a<b?a:b);if(1000000n*M>=1000001n*min)throw Error("ratio");
 console.log({Q,q,digits:M.toString().length,qPerLog:q/ln(M)})
}
```
The balancing log threshold in the finite construction guides which primes to assign; exact integer divisibility/gcd/ratio checks certify the recorded banks. The asymptotic proof is independent of numeric estimates.

Three archive lenses: [polynomial multiclock phase mixtures](https://github.com/eliottcassidy2000/math/commit/6f7ba09a57e7a53e1d3936ff91bfd6026fd5b2aa), [square-sum reflections on the 343-site clock](https://github.com/eliottcassidy2000/math/commit/765f3eb596da2284bf1f2201e2b37fdc35ee6d71), [split/ramified/inert cybernetic classes](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1). The [prime-power shield hitting-set](https://github.com/eliottcassidy2000/each-problem/commit/becc70803972c7c94c20dea9d403e707b4ad7d50) retains actual prime ownership; here separate high primes and common low composite products achieve full asymptotic capacity without a common divisor. The [S29 fixed-core logarithmic upper](https://github.com/eliottcassidy2000/each-problem/commit/a6b9ca97f8b002547ea052f65f37a5a8beb1a325) concerns actual witnesses under additional hypotheses, not the bare free-modulus quantity.
