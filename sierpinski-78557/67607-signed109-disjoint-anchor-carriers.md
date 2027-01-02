# 67607: a third independent support carrier, with no height cutoff

This is a finite-cover support theorem, not a positive prime witness. It extends [Erdős's twelve-prime carrier saturation](https://github.com/eliottcassidy2000/each-problem/commit/8f60a2454dc7f74bb349fe5602e2fa1bda28254d) using the independently certified [new signed -109 menu](https://github.com/eliottcassidy2000/each-problem/commit/676939065dcd0bcd1aa4ddcf218b39af775b1b5a).

- Unconditionally every finite-cover period for 67607 has at least **9 distinct prime divisors**.
- Using the published primality of P=2^16389+67607, at least **13 distinct prime divisors** are necessary.
- If in ADDITION Q=2^46549+67607 is prime (not established here), the same checks give at least **16 distinct prime divisors**.

All three results allow arbitrary order-prime valuations and period magnitudes. The reported second anchor is not promoted from probable prime to certified prime.

## Radicals and the new signed row

The six menus in Erdős's proof force at least seven primes from the supplied union S of 23 primes. Add -109. Its three order choices have supports {2,127}, {330041}, {2,181,313,29383,96705982628287}. Each contains a prime not in S or dividing P−1 or Q−1. For the last choice all three new primes are outside S and the giant carriers, by direct divisibility. Let S' be S with the five new primes added. Its 28-label radical antichain has exactly 36 minimal supports, least cardinality eight; precisely two attain it:
```
2,3,5,7,13,17,53,127
2,3,5,7,13,17,53,330041
```
The primality and exact doubling-order certificates are in the linked signed -109 proof.

The complete S'-smooth part of P−1 is 6, and that of Q−1 is 54. Their gcd is exactly 6. Under the published primality of P, three outside primes (1913,3472967,13067773) are forced and the nontrivial quotient after saturation by 2D forces a fourth, as in Erdős. They do not count toward the eight from S'. Under the separate Q-primality hypothesis the two prime factors 3187,655507 of Q−1 are forced by the exact nonidentity residue tests:
```
2^((Q-1)/3187) mod Q != 1, residue modulo 1000000007 = 629822492
2^((Q-1)/655507) mod Q != 1, residue modulo 1000000007 = 175003870
2^(54*3187*655507) mod Q != 1, residue modulo 1000000007 = 720910454
```
Both factor valuations in Q−1 are one. Thus there must be a third outside prime from Q−1; none of these three can be in P−1 (gcd=6) or S' (its saturated part is 54).

## One more outsider beyond both entire unfactored carriers

Apply the earlier unfactored-support saturation lemma to S' and (P−1)(Q−1). Strip all primes ≤10^6 from each separately. P small factors are 2,3,1913 (all once); Q small factors are 2,3³,3187,655507. Remaining U,V have 16376 and 46513 bits. For a witness N, saturate S' and all these small primes up to log_q(N−1); then raise repeatedly by U and V, each L=floor(log_(1000001)(N−1)) times. All orders supported on their union divide this exponent. The exact results:
```
n=531: T bits=16709, L=27, gcd after U=1, after U and V=1, x mod 1000000007=725287510
n=-189: T bits=5639, L=9, gcd after U=1, after U and V=1, x mod 1000000007=766126147
n=491: T bits=15471, L=25, gcd after U=1376173, after U and V=1376173, x mod 1000000007=685354002
```
In particular both N531 and signed N(-189) require an outsider beyond S' and the ENTIRE prime supports of both predecessor numbers, whether either giant number is prime or not. N491 does not pass this stronger screen: its divisor 1376173 survives. Do not infer distinctness between the two escaped witnesses themselves.

Now add the obligatory 8 S' primes, any anchor contributions conditional on their stated primality, and at least one prime from N531 outside all these carriers. This gives the three bounds above.

## Exact replay of the new support arithmetic

The signed menus and all order-prime facts already have exact certificates linked above; this replay checks the finite radical antichain, disjointness, saturation and Q arithmetic. It uses only exact BigInt. The Q tests use the same double-fold reduction as the existing P quotient search; two folds suffice because K² is negligible relative to 2^h, as in the earlier proof.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,e,m){let r=1n;for(a%=m;e;e>>=1n,a=a*a%m)if(e&1n)r=r*a%m;return r}
function pop(x){let c=0;while(x){x&=x-1n;c++}return c}
const menus=[{"n":-37,"choices":[["5"],["2","3","7","181","211","691"]]},{"n":-13,"choices":[["2","19"],["2","3","5"]]},{"n":27,"choices":[["2","7","13","17"],["2","29","823"]]},{"n":131,"choices":[["2","7","17","53"],["2","3","43","5953","1046387959973","15439821333096031439"]]},{"n":35,"choices":[["2","5"],["2","461"],["2","3","176723083"]]},{"n":-69,"choices":[["3"],["3","7"],["3","367"],["3","61","28099","44959"]]},{"n":-109,"choices":[["2","127"],["330041"],["2","181","313","29383","96705982628287"]]}],S=[...new Set(menus.flatMap(r=>r.choices.flat()))].map(BigInt);
const pos=new Map(S.map((p,i)=>[String(p),BigInt(i)]));
let A=[0n];for(let r of menus){
 let M=r.choices.map(y=>y.reduce((a,p)=>a|(1n<<pos.get(p)),0n));
 let z=[...new Set(A.flatMap(a=>M.map(b=>a|b)))].sort((a,b)=>pop(a)-pop(b)||(a<b?-1:1)),R=[];
 for(let x of z)if(!R.some(y=>(x&y)===y))R.push(x);A=R;
}
if(S.length!==28||A.length!==36||pop(A[0])!==8||A.filter(x=>pop(x)===8).length!==2)throw Error("radical");
const K=67607n,P=(1n<<16389n)+K,Q=(1n<<46549n)+K,D=260458456868505849n,cap=1000000;
function part(N,S){let z=1n;for(let q of S)while(N%q===0n){N/=q;z*=q}return z}
if(part(P-1n,S)!==6n||part(Q-1n,S)!==54n||gcd(P-1n,Q-1n)!==6n)throw Error("carrier intersection");
const pa=[1913n,3472967n,13067773n],qa=[3187n,655507n];
if(part(P-1n,[...S,...pa])!==2n*D||pow(2n,2n*D,P)===1n)throw Error("P residual order");
for(let q of pa){
 for(let a=2n;a*a<=q;a++)if(q%a===0n)throw Error("prime");
 if((P-1n)%q||pow(2n,(P-1n)/q,P)===1n)throw Error("P forced");
}
let U=P-1n,V=Q-1n,smallP=[],smallQ=[],sv=new Uint8Array(cap+1);
for(let p=2;p<=cap;p++)if(!sv[p]){
 if(p*p<=cap)for(let j=p*p;j<=cap;j+=p)sv[j]=1;
 let q=BigInt(p),a=0,b=0;while(U%q===0n){U/=q;a++}while(V%q===0n){V/=q;b++}
 if(a)smallP.push([q,a]);if(b)smallQ.push([q,b]);
}
if(smallP.map(([p,a])=>p+":"+a).join(",")!=="2:1,3:1,1913:1"||
 smallQ.map(([p,a])=>p+":"+a).join(",")!=="2:1,3:3,3187:1,655507:1"||
 U.toString(2).length!==16376||V.toString(2).length!==46513)throw Error("strip");
const SS=[...new Set([...S,...smallP.map(x=>x[0]),...smallQ.map(x=>x[0])])];
for(let [j,bits,L,pG,pqG,check] of [[531,16709,27,1n,1n,725287510n],[-189,5639,9,1n,1n,766126147n],[491,15471,25,1376173n,1376173n,685354002n]]){
 let N=j<0?K+(1n<<BigInt(-j)):K*(1n<<BigInt(j))+1n;
 let T=1n;for(let q of SS){let z=q;while(z<N){T*=q;z*=q}}
 let n=0,z=1n;while(z<N){z*=BigInt(cap+1);if(z<N)n++}
 if(T.toString(2).length!==bits||n!==L)throw Error("clock");
 let x=pow(2n,T,N);for(let i=0;i<L;i++)x=pow(x,U,N);
 if(gcd(x-1n,N)!==pG)throw Error("P saturation");
 for(let i=0;i<L;i++)x=pow(x,V,N);
 if(gcd(x-1n,N)!==pqG||x%1000000007n!==check)throw Error("PQ saturation");
}
const h=46549n,mask=(1n<<h)-1n;
function red(z){let w=(z&mask)-K*(z>>h);w=(w&mask)-K*(w>>h);if(w>=Q)w-=Q;if(w<0n)w+=Q;return w}
function qpow(a,e){let r=1n;while(e){if(e&1n)r=red(r*a);e>>=1n;if(e)a=red(a*a)}return r}
for(let [p,c] of [[3187n,629822492n],[655507n,175003870n]]){
 let z=qpow(2n,(Q-1n)/p);
 if(z===1n||z%1000000007n!==c)throw Error("Q forced order");
}
let last=qpow(2n,54n*3187n*655507n);
if(last===1n||last%1000000007n!==720910454n)throw Error("Q extra");
console.log("PASS, conditional support levels 9,13,16");
```

This is a support-cardinality and disjoint-carrier refinement. The modular facts about Q are true without presuming its primality; only the implication from the signed witness to a mandatory entire order is conditional. The source's published P-primality premise is likewise kept separate from the unconditional nine-prime conclusion. No inference of an actual positive prime or unrestricted nonexistence of covers is made.
