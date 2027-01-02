# 67607 needs at least twelve distinct period primes: saturating an unfactored anchor support

A stronger **unbounded support-rank obstruction** than a finite period cutoff. All claims concerning the enormous signed anchor use the published verification of P=2^16389+67607 in [Helm–Moore–Samidoost–Woltman (2008), Table 2](https://www.kurims.kyoto-u.ac.jp/EMIS/journals/INTEGERS/papers/i61/i61.pdf), as in [our complete six-menu and quotient certificate](https://github.com/eliottcassidy2000/each-problem/commit/029c4da2a98bc271726c02ed3f0cb3dcb46a03f7). The positive witness question remains open.

## An unfactored-support saturation lemma
Let N be an odd witness numerator, S a finite explicit prime bank, and B any positive integer, possibly unfactored. We want to exclude every guard p|N with ord_p(2) supported on S union prime support(B), with arbitrary valuations. Strip ALL primes <=h from B by exact trial division; call the residual U and augment S by the removed prime labels, obtaining S'. Put
[
 T=\prod_{q\in S'} q^{\lfloor\log_q(N-1)\rfloor},\qquad L=\lfloor\log_{h+1}(N-1)\rfloor.
]
Every order of this kind divides T*U^L: each prime outside S' dividing U exceeds h, and the order is <=p-1<N. Thus gcd(N,2^(T U^L)-1)=1 excludes them ALL, with no factorization of U or N. Exponentiation can build x=2^T mod N then repeat x←x^U mod N exactly L times, never storing the enormous expanded exponent. This works identically for the union of any number of unfactored carriers B_i (take their product). It distinguishes a second outside-prime obligation from just another witness outside the original finite bank.

## Exact application to 67607
Use six complete menus at exponents -37,-13,27,131,35,-69, all prime products and doubling orders independently checked in the linked certificate. Their support union S consists of 23 primes:
2, 3, 5, 7, 13, 17, 19, 29, 43, 53, 61, 181, 211, 367, 461, 691, 823, 5953, 28099, 44959, 176723083, 1046387959973, 15439821333096031439.
The radical-mask antichain has exactly 12 minimal masks; minimum support cardinality 7, unique size-seven mask {2,3,5,7,13,17,53}. These constraints have no height cutoff. In fact the same 12 masks occur after all 82 completely checked signed/positive rows (258 prime/order checks, including the certified +131), so the six menus suffice.

Every finite-cover period must contain the actual order of 2 mod P: its negative exponent requires the entire prime P as a guard. The anchor order contains D=3*1913*3472967*13067773; of these primes, 1913,3472967,13067773 lie outside S. The full S-smooth part of P-1 is exactly 6. The full (S union support(D))-smooth part is exactly 2D=520916913737011698; the independently computed 2^(2D) mod P is not 1 (its residue mod 1000000007 is 46952227). Thus the anchor forces at least FOUR distinct primes outside S: the three named ones and a further unknown prime divisor of P-1. No order lower-bound extrapolation needed.

Now take B=P-1, h=1000000. Literal prime trial division finds only 2,3,1913 up to h, each once; residual U has 16376 bits. On three witnesses the saturation test is:

|exponent|T bit length|L|gcd after saturation|x mod 1000000007|
|---:|---:|---:|---:|---:|
|531|12960|27|1|420961307|
|-189|4361|9|1|7484214|
|491|11995|25|1|503365412|

In particular every possible guard for N531 has an order prime OUTSIDE both S and the ENTIRE unfactored prime support of P-1. It is necessarily distinct from all four anchor outsiders. Total period support ≥7+4+1=12 at arbitrary heights. Unconditionally without using the published prime-anchor theorem, the six menus and the N531 S-smooth test still imply ≥8 support primes. The three escaped witnesses are not claimed to require mutually distinct additional primes from one another.

The reported second signed probable prime Q=2^46549+67607 would be another potential anchor: gcd(P-1,Q-1)=6, exactly, but I did not find an independent published primality certificate for Q and do not use it. The saturation lemma could also avoid conflating unknown supports when such a second certificate becomes available.

## Standalone exact replay (JS)
The previously verified [six-menu certificate](https://github.com/eliottcassidy2000/each-problem/commit/029c4da2a98bc271726c02ed3f0cb3dcb46a03f7) certifies the following factor and exact-order rows; this replay recomputes the radical support operations, verifies saturation of the giant carrier, and tests all three witnesses. No factoring heuristics.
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
const P=(1n<<16389n)+67607n,D=260458456868505849n,cap=1000000;
const anchor=[3n,1913n,3472967n,13067773n];
for(let q of anchor){for(let t=2n;t*t<=q;t++)if(q%t===0n)throw Error("anchor prime");if((P-1n)%q||pow(2n,(P-1n)/q,P)===1n)throw Error("anchor divisor")}
function part(N,S){let T=1n;for(let q of S)while(N%q===0n){N/=q;T*=q}return T}
if(part(P-1n,S)!==6n||part(P-1n,[...new Set([...S,...anchor])])!==2n*D||pow(2n,2n*D,P)===1n)throw Error("anchor supports");
let U=P-1n,small=[],sv=new Uint8Array(cap+1);
for(let p=2;p<=cap;p++)if(!sv[p]){if(p*p<=cap)for(let j=p*p;j<=cap;j+=p)sv[j]=1;let q=BigInt(p),a=0;while(U%q===0n){U/=q;a++}if(a)small.push([q,a])}
if(small.map(([p,a])=>p+":"+a).join(",")!=="2:1,3:1,1913:1"||U.toString(2).length!==16376)throw Error("small strip");
let SS=[...new Set([...S,...small.map(x=>x[0])])];
for(let [j,bits,L,check] of [[531,12960,27,420961307n],[-189,4361,9,7484214n],[491,11995,25,503365412n]]){
 let N=j<0?67607n+(1n<<BigInt(-j)):67607n*(1n<<BigInt(j))+1n;
 let T=1n;for(let q of SS){let z=q;while(z<N){T*=q;z*=q}}
 let a=0,z=1n;while(z<N){z*=BigInt(cap+1);if(z<N)a++}
 if(T.toString(2).length!==bits||a!==L)throw Error("clock");
 let x=pow(2n,T,N);if(gcd(x-1n,N)!==1n)throw Error("first guard");
 for(let i=0;i<a;i++)x=pow(x,U,N);
 if(gcd(x-1n,N)!==1n||x%1000000007n!==check)throw Error("saturated carrier guard");
}
const Q=(1n<<46549n)+67607n;if(gcd(P-1n,Q-1n)!==6n)throw Error("second anchor intersection");
console.log("PASS: at least twelve distinct order primes using published P primality");
```

The [stable quotient signature](https://github.com/eliottcassidy2000/each-problem/commit/029c4da2a98bc271726c02ed3f0cb3dcb46a03f7) uses a known prime carrier to price order; this extension uses its unfactored predecessor to certify an entirely disjoint support obligation. The [Frobenius rank-glue distinction](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) and [hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) suggest retaining the entire carrier rather than the visible primes. This is a support cardinality result, not a proof of smallest Sierpiński number.
