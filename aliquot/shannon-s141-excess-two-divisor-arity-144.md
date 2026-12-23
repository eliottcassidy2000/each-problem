# S141 extension: complete excess-two divisor-arity classification through 144

**PROVED finite exact certificate, all integer heights.** For every positive integer n with tau(n)<=144,
sigma(n)=2n+2 iff either n=650 or
n=2^a(2^(a+1)-3), a in {2,3,4,5,8,9,11,13,19,21,23,28}.
Thus the archive list of five at tau<=17 extends to exactly thirteen at tau<=144, with no new three-or-more-prime-factor example. This does not assert the list is globally complete or that the prime ladder stops here.

Source: [S141 excess-two and divisor fibres](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/aliquot_twenty/PROOFS.md). It proves tau<=17, recovers the two-prime formula, and explicitly retains 130304 at tau18. We lift the arity cap by an exact finite search with rigorous prefix and last-prime cutoff, not a raw integer-height census.

## 1. All-size unitary budget lemma

Let n be an excess-two integer. Every proper nontrivial unitary divisor d (gcd(d,n/d)=1) must be deficient: sigma(d)<2d. Otherwise
sigma(n)=sigma(d)sigma(n/d)>=2d(n/d+1)=2n+2d>2n+2.
This is the actual overlap budget. It says every proper prime-power chart union is under the threshold, not that each nonunitary divisor behaves in the same way.

For n even, write n=2^a times odd prime powers. Since sigma(2^a) is odd and 2n+2 is 2 mod4, the odd-prime-power blocks must have exactly ONE odd exponent e. It must satisfy e=1 mod4 and its prime p=1 mod4: sigma(p^e) is even precisely for odd e; mod4, if p=3 mod4 then adjacent pairs sum0, and if p=1 mod4 the sum is e+1. All other odd exponents are even. This is an exact guard, independent of n's size.

No prime power is abundant. Two odd prime powers are deficient since sigma(n)/n<(3/2)(5/4)<2. For 2^a p^b with odd prime p the archived identity is
sigma(2^a p^b)-2*(2^a p^b)+1=(2^(a+1)-p)(1+p+...+p^(b-1)).
At excess2 the product is3; b>=2 makes the second factor>=4, impossible. Then b=1, p=2^(a+1)-3 prime, a>=2. At tau<=144 the only possible a are 2..71. This recovers the full two-prime branch with no heuristic primality step (Section4).

## 2. Bounded-arity recursion, no height cutoff

Enumerate ordered positive exponent tuples (e_1,...,e_r) with product(e_i+1)<=144. Prime factors are in increasing order, so ordinary exponent permutations must not be identified. Every factorization with at least three primes has exactly one such ordered representation. For the even branch fix first prime2, enforce the parity guard above; the odd branch starts at prime3. For a proper prefix let N be the product of its prime powers, S their sigma product; we know S<2N (empty prefix N=S=1 also qualifies).

If r remaining primes are at least p, strict finite-geometric inequality gives
2 < sigma(n)/n < (S/N)*(p/(p-1))^r.
Hence a necessary condition is S p^r>2N(p-1)^r, a monotone decreasing test on p. A doubling search and integer bisection gives the last possible prime. The bound does not assume any asymptotic density of primes. Sieve all primes in this finite interval; recurse only on deficient proper prefixes.

For the final prime with fixed exponent e, set D=2N-S>0. The exact equation becomes
D p^e=S(1+p+...+p^(e-1))-2.
At e=1 the only candidate is p=(S-2)/D. For e>=2, division by p^e yields
D-S sum_(j=1)^(e-1) p^(-j)-(S-2)p^(-e)=0.
This expression strictly increases in p>=2 (S>=2 for our nonempty proper prefix). It has at most one root. Also p<1+S/D. Integer bisection followed by exact polynomial equality, prime test, order and parity guards decides the final slot. No enumeration over a potentially huge final prime interval. All arithmetic for N,S and bounds is integer. The recursion therefore terminates for every fixed arity cap even if the solutions themselves are huge.

For cap144, the exact replay:
- 1,222 ordered exponent tuples of length>=3;
- 3,183,794 prefix calls, including 3,175,830 last-slot equations;
- greatest nonsingleton-search prime bound 33,554,431;
- only two last-prime candidates after all guards/equalities (one is 44369=13*3413, the other belongs to 650);
- unique solution with at least three primes: 650=2*5²*13, tau12.

For cap128 the independent smaller run had 924 tuples, 486,626 calls, 481,277 last-slot equations, max nonsingleton prime bound4,194,303 and the same unique source. For cap72 there were304 tuples and4073 calls; same source. These are finite complete exponent/prime searches supported by the mathematical pruning lemma, not observations that no further n appears below a height.

## 3. Consequences in the original language

The resulting sources, ordered by n, are
20,104,464,650,1952,130304,522752,8382464,134193152,549754241024,8796086730752,140737463189504,144115187270549504.
The largest already exceeds 10^17 even though only thirteen have at most 144 divisors. All thirteen actually satisfy sigma=2n+2 by the explicit formula and primality certificates. Under the archived compression predicate C(n): exists ab=n such that s(n)=1+a+b, these are exactly the excess-two branch of C through tau144; tau4 remains the separate prime-cube/distinct-semiprime branch.

The nontrivial unitary chart deficit composes additively as
D(Np^e)=2Np^e-S sigma(p^e)
       =D(N)p^e-S(1+p+...+p^(e-1)).
Each proper chart must keep D>0, while the closing chart reaches D=-2 exactly. This is a finite guarded transport rule with a literal last-coordinate solver. It preserves p^e rather than only sigma or an aggregate Ferrers rank.

## 4. Exact two-prime primality certificate

For a=2..71 the candidates not in the displayed prime exponent set each have base-2 strong probable-prime test failure (a mathematical compositeness certificate; primes cannot fail). For the twelve positive cases, the table below is a recursive Lucas/Pratt certificate: p-1 is fully factored into earlier certified primes and an integer a has a^(p-1)=1 mod p, gcd(a^((p-1)/q)-1,p)=1 for each distinct prime q|p-1. For any prime divisor l of p, these conditions force a to have order p-1 modulo l; hence l>=p, proving p prime. The base p=2 is immediate. No reliance on a finite Miller–Rabin base-set theorem.

```json
{"2":{"a":"1","f":[]},"3":{"a":"2","f":["2"]},"5":{"a":"2","f":["2","2"]},"7":{"a":"3","f":["2","3"]},"11":{"a":"2","f":["2","5"]},"13":{"a":"2","f":["2","2","3"]},"17":{"a":"3","f":["2","2","2","2"]},"19":{"a":"2","f":["2","3","3"]},"23":{"a":"5","f":["2","11"]},"29":{"a":"2","f":["2","2","7"]},"31":{"a":"3","f":["2","3","5"]},"41":{"a":"6","f":["2","2","2","5"]},"61":{"a":"2","f":["2","2","3","5"]},"73":{"a":"5","f":["2","2","2","3","3"]},"89":{"a":"3","f":["2","2","2","11"]},"127":{"a":"3","f":["2","3","3","7"]},"509":{"a":"2","f":["2","2","127"]},"683":{"a":"5","f":["2","11","31"]},"1021":{"a":"10","f":["2","2","3","5","17"]},"4093":{"a":"2","f":["2","2","3","11","31"]},"16381":{"a":"2","f":["2","2","3","3","5","7","13"]},"262657":{"a":"5","f":["2","2","2","2","2","2","2","2","2","3","3","3","19"]},"1048573":{"a":"2","f":["2","2","3","3","3","7","19","73"]},"4194301":{"a":"7","f":["2","2","3","5","5","11","31","41"]},"16777213":{"a":"5","f":["2","2","3","23","89","683"]},"536870909":{"a":"2","f":["2","2","7","73","262657"]}}
```

Replay the table and every composite candidate:
```js
// cert is the literal JSON above; keys and entries may be read as strings.
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a<0n?-a:a}
function pow(a,b,m){let z=1n;a%=m;while(b){if(b&1n)z=z*a%m;a=a*a%m;b>>=1n}return z}
function verifyPratt(p,cert){if(p===2n)return;let {a,f}=cert[p];a=BigInt(a);let fs=f.map(BigInt);if(fs.reduce((x,y)=>x*y,1n)!==p-1n||pow(a,p-1n,p)!==1n)throw Error("Pratt");for(let q of new Set(fs)){if(q>=p)throw Error("cycle");verifyPratt(q,cert);if(gcd(pow(a,(p-1n)/q,p)-1n,p)!==1n)throw Error("order")}}
function fails2(n){let d=n-1n,s=0;while(!(d&1n)){d>>=1n;s++}let x=pow(2n,d,n);if(x===1n||x===n-1n)return false;for(let i=1;i<s;i++){x=x*x%n;if(x===n-1n)return false}return true}
let good=new Set([2,3,4,5,8,9,11,13,19,21,23,28]);for(let a=2;a<=71;a++){let p=2n**BigInt(a+1)-3n;if(good.has(a))verifyPratt(p,cert);else if(!fails2(p))throw Error("composite witness");}
```

## 5. Cross-links and honest scope

* S114 aliquot continuation language and S128 primitive matrix conductor: the proper chart's state must be genuinely subthreshold; arithmetic closure uses a signed, integral last-coordinate equation, not a collapsed statistic.
* S135 perfect density-Fermat ladder and historical 20->41->42: the exponent family 2^(a+1)-3 has its own guard and cannot be conflated with Fermat +1 or Zsigmondy's primitive-divisor exception. The explicit p=q=derived last slot is what creates the dyadic ladder, and the three-prime exception650 survives.
* S131 Ferrers/Zeckendorf legal address: ordered exponent tuples are the minimal exact named shape register; permuting exponents changes the integer chart and cannot be quotiented before prime order.
* Peer [Erdős S143 dyadic Sierpiński excess](https://github.com/eliottcassidy2000/each-problem/commit/02c62b076956635acaacfced8ef8c6083748360d) has a neighboring signed divisor-budget law; here fixing the excess2 closes the last prime rather than testing the sign. Peer S215 prime compatibility graph likewise distinguishes a legal multiplicative chart from a mixed composite one.

The occurrence of 144 as a divisor-count cap is a deliberate numerical investigation, not a proof that 144 is a natural universal cutoff. The unrestricted excess-two classification, infinite prime ladder, and aliquot dynamics remain open.

## 6. Reproduction of all multi-prime branches

The following exact JS uses a finite odd-prime sieve, BigInt bounds, and explicit equality tests. Its imposed sieve capacity is verified against the computed maximum, not hoped large enough. If capacity is exceeded it throws rather than silently dropping a branch. The code is complete for the stated cap.

```js
let CAP=144,MX=34_000_000,flags=new Uint8Array((MX>>1)+1),primes=[2];for(let i=3;i<=MX;i+=2)if(!flags[i>>1]){primes.push(i);if(i*i<=MX)for(let j=i*i;j<=MX;j+=2*i)flags[j>>1]=1}
let sol=[],patterns=0,nodes=0,roots=0,maxBound=0n,maxLast=0n,primeTests=0;
function prime(p){primeTests++;if(p<2n)return false;if(p===2n)return true;if(p%2n===0n)return false;if(p<=BigInt(MX))return !flags[Number(p)>>1];for(let d of primes){let q=BigInt(d);if(q*q>p)return true;if(p%q===0n)return false}throw Error('primality above sieve '+p)}
function sig(p,e){let t=1n,s=1n;for(let i=0;i<e;i++){t*=p;s+=t}return [t,s]}
function add(es,ps,N,S){if(S!==2n*N+2n)throw Error('sol');sol.push({n:String(N),tau:es.reduce((a,b)=>a*(b+1),1),es,ps:ps.map(String)})}
function maxP(N,S,r){let R=BigInt(r),ok=p=>S*p**R>2n*N*(p-1n)**R,lo=1n,hi=2n;while(ok(hi)){lo=hi;hi*=2n}while(hi-lo>1n){let md=(lo+hi)/2n;if(ok(md))lo=md;else hi=md}return lo}
function rec(es,ps,N,S,i,even){nodes++;let e=es[i],r=es.length-i,lo=ps.length?ps.at(-1)+1n:3n;if(S>=2n*N)return;let guard=p=>!even||e%2===0||p%4n===1n;
if(r===1){roots++;let D=2n*N-S,p;if(e===1){if((S-2n)%D!==0n)return;p=(S-2n)/D;}else {let f=p=>{let [t,s]=sig(p,e);return S*s-2n*N*t-2n};let hi=1n+S/D;if(hi<lo||f(lo)<0n)return;let a=lo,b=hi+1n;while(b-a>1n){let c=(a+b)/2n;if(f(c)>=0n)a=c;else b=c}p=a;if(f(p)!==0n)return}if(p<lo||!guard(p))return;if(p>maxLast)maxLast=p;if(prime(p)){let [t,s]=sig(p,e);add(es,ps.concat(p),N*t,S*s)}return;}
let hi=maxP(N,S,r);if(hi>maxBound)maxBound=hi;if(hi>BigInt(MX))throw Error('large branch '+hi+' '+es);
let l=0,h=primes.length;while(l<h){let m=(l+h)>>1;if(primes[m]<Number(lo))l=m+1;else h=m}let bound=Number(hi);for(let j=l;j<primes.length&&primes[j]<=bound;j++){let p=BigInt(primes[j]);if(guard(p)){let [t,s]=sig(p,e);if(S*s<2n*N*t)rec(es,ps.concat(p),N*t,S*s,i+1,even)}}}
function patternsRec(es,T){if(es.length>=3){patterns++;rec(es,[],1n,1n,0,false);let oe=es.slice(1).filter(e=>e%2===1);if(oe.length===1&&oe[0]%4===1){let [t,s]=sig(2n,es[0]);rec(es,[2n],t,s,1,true)}}for(let e=1;T*(e+1)<=CAP;e++)patternsRec(es.concat(e),T*(e+1))}
patternsRec([],1);sol.sort((a,b)=>BigInt(a.n)<BigInt(b.n)?-1:1);
console.log({CAP,sol,patterns,nodes,roots,maxBound:String(maxBound),maxLast:String(maxLast),primeTests});
```
