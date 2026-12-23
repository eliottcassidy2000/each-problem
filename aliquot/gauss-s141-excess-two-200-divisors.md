# S141 — full excess-two classification through 200 divisors, without a height cutoff

**Proved, exact finite certificate with all-size reductions.** The [pinned S141 packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/aliquot_twenty/PROOFS.md) classified sigma(n)=2n+2 for tau(n)≤17. We extend it to **tau(n)≤200**:

```
n = 650, or n = 2^a (2^(a+1)-3)
a ∈ {2,3,4,5,8,9,11,13,19,21,23,28,93}.
```

Exactly 14 sources, all even. No bound on n is imposed; in particular the a=93 member is vastly beyond feasible direct sieving. No unrestricted classification or infinite-family assertion is made. The two-prime formula and the primitive abundant condition are known, e.g. [Li–Ma–Zhang (2013), Prop. 2.3 and odd six-prime theorem](https://publi.math.unideb.hu/paper/1759/download/10_5486_PMD_2013_5125.pdf), and retained in S141. No literature-priority claim for the new finite threshold.

## 1. Exact prime-support construction

Let n have factorization prod p_i^e_i with p_1<...<p_k, and use the divisor count product prod(e_i+1)≤200. Enumerating all **ordered** exponent tuples, not just partitions, is necessary because the same exponent pattern attached to different primes is different.

For a proper prefix m=prod_{i<j} p_i^e_i let S=σ(m) and D=2m−S. Every such nonempty prefix has D>0: if S≥2m then multiplying by the coprime remaining factor r>1 yields σ(n)≥2m(r+1)>2n+2. The empty prefix has m=S=1,D=1. Also gcd(m,S) divides gcd(n,σ(n))=gcd(n,2), since m|n and S|σ(n) by multiplicativity. This is a genuine prime-exponent compatibility graph: an odd prime vertex cannot coexist with another vertex whose prime-power divisor sum is divisible by it. A common scalar sigma without its source does not retain this test.

If s primes remain and the smallest is p, the upper abundancy bound implies
```
2 < σ(n)/n < (S/m)(1-1/p)^(-s).
```
Bernoulli's inequality (1−1/p)^s≥1−s/p implies p<2ms/D. This yields the exact finite upper bound floor((2ms−1)/D) at every internal prefix. It depends on the actual source and deficit, not a guessed integer-height cutoff.

For the last prime q with exponent a, the equation becomes
```
D = S/q + ... + S/q^(a-1) + (S-2)/q^a
```
(the sum is empty at a=1). The right side strictly decreases for q>0 once two prior primes are present. Thus a=1 gives q=(S−2)/D, and for a≥2 a binary search on positive integers up to 1+2S/D is complete: when q exceeds 1+S/D even the infinite geometric bound S/(q−1) is below D. Check exact equality and primality of any integer candidate. No need to enumerate q up to its largest possible numerical size.

The even branch has an additional exact parity restriction. Since σ(n)=2(n+1) has 2-adic valuation1 for even n, precisely one odd prime has odd exponent, and that exponent and its prime are both 1 mod4. This follows from v2(σ(p^e))=v2(p+1)+v2(e+1)−1 for odd e and odd p (pair factors or the elementary lifting formula); even e contributes zero. The implementation uses this filter only to exclude impossibilities, and always checks the original equation at the terminal step. Odd n do not get this even-only filter.

The inherited two-prime formula follows directly from Δ+1=(2^(a+1)−p)(1+p+...+p^(b−1)) on 2^a p^b with Δ=2. The positive product equals3, and b≥2 is impossible; b=1 yields the stated prime guard. Two odd prime factors have abundancy <(3/2)(5/4)<2, and any prime power is deficient. The divisor-count cutoff gives a≤99. The exact primality replay below certifies the 13 allowed a and excludes the remaining 85 by base-two strong compositeness witnesses.

## 2. Removing the genuinely large arithmetic branch by a quartic resultant

The most expensive direction in the generic graph search is 2^a p²q for a≥23 with p,q distinct odd primes. For tau≤200 exactly a=23,...,32 need special handling in this skipped pattern. Let B=2^(a+1)−1 and C=B(B+1), now using p for the squared prime independently of its order relative to q. The original equation is B(p²+p+1)(q+1)=(B+1)p²q+2. Put D=p²−B(p+1)>0 by the proper deficient prefix argument. Then
```
D q = B(p²+p+1)−2.
D | C(p+1)−2.
D | R(B) = (C−2)²−2BC = B⁴−5B²−4B+4.
```
The last line follows by substituting C p≡2−C into C²(p²−Bp−B) modulo D, so no cancellation assumption is used. Enumerate positive ODD divisors D of the single resultant integer instead of scanning all candidate primes. The discriminant B²+4(B+D) must be a square, giving p=(B+sqrt(discriminant))/2. Recover q by the exact first equation. Oddness of D follows from odd p and B. Both possible orderings of p,q are covered; no prime bound is required for this branch.

For a=23,...,32 we found complete factorizations of R(B); the largest difficult split at a=29 was discovered by a Montgomery elliptic-curve search, but the proof depends only on the product and recursive primality certificates below. Every surviving integral pair has p=2^(a+1), **even**, and hence cannot be the squared odd prime. Thus these ten arbitrarily high source layers contain no solutions. This is the precise point where an elliptic curve speeds up the arithmetic proof, rather than merely echoing a number. It is an exact elimination by a resultant and named factorization, not a claim about the resultant's factors for every exponent.

## 3. Replay 1: ordinary source-prefix search

The sieve covers the entire largest proved internal bound (16,777,215). If a branch bound exceeds it, the program reports an abort; no truncated result is accepted. The skipped branch is exactly the ten resultant cases and their reversed prime ordering from Section 2. BigInt arithmetic is used for all source products, divisor sums, and terminal equations. Output at LIM=200: 2,213 ordered shapes, 6,110,696 prefix visits, 3,081,745 terminal equations, no abort; sole >=3-prime solution 650, tau=12.

```js

function run(LIM,MAX){
let sieve=new Uint8Array(MAX+1),pr=[];for(let i=2;i<=MAX;i++)if(!sieve[i]){pr.push(i);if(i*i<=MAX)for(let j=i*i;j<=MAX;j+=i)sieve[j]=1}
let maxB=0n,vis=0,last=0,shapes=0,res=[],abort=[];function sigma(p,e){let f=1n,v=1n;for(let i=0;i<e;i++){v*=p;f+=v}return [v,f]}
function prime(p){if(p<2n)return false;if(p<=BigInt(MAX))return sieve[Number(p)]===0;for(let i=2n;i*i<=p;i+=i===2n?1n:2n)if(p%i===0n)return false;return true;}
function gcd(a,b){while(b){let c=a%b;a=b;b=c}return a}function rec(ex,i,start,m,S,fac,ev){vis++;if(gcd(m,S)>(ev?2n:1n))return;let D=2n*m-S;if(D<=0n)return;let a=ex[i],s=ex.length-i;if(s===1){last++;let q;if(a===1){if((S-2n)%D)return;q=(S-2n)/D}else{let lo=BigInt(start),hi=1n+S*2n/D;if(hi<lo)return;function h(q){let [v,f]=sigma(q,a);return S*f-2n*m*v-2n;}while(lo<hi){let mid=(lo+hi)/2n;if(h(mid)>0n)lo=mid+1n;else hi=mid}q=lo;if(h(q)!==0n)return;}if(q<BigInt(start)||!prime(q))return;let [v,f]=sigma(q,a);if(S*f===2n*m*v+2n)res.push({n:String(m*v),fac:[...fac,[String(q),a]],tau:ex.reduce((x,y)=>x*(y+1),1)});return}
let bound=(2n*m*BigInt(s)-1n)/D;if(bound>maxB)maxB=bound;if(bound>BigInt(MAX)){abort.push({ex,i,m:String(m),S:String(S),bound:String(bound),fac});return}
let il=0,ih=pr.length;while(il<ih){let mid=(il+ih)>>1;if(pr[mid]<start)il=mid+1;else ih=mid}for(let j=il;j<pr.length;j++){let pp=pr[j];if(pp>bound)break;if(i===0){if(ev&&pp!==2)break;if(!ev&&pp===2)continue;}if(ev&&i>0&&(a%2===1)&&pp%4!==1)continue;
let p=BigInt(pp),[v,f]=sigma(p,a);rec(ex,i+1,pp+1,m*v,S*f,[...fac,[String(p),a]],ev)}}
function gen(ex,t){if(ex.length>=3){shapes++;rec(ex,0,3,1n,1n,[],false);let odds=ex.slice(1).filter(a=>a%2);if(odds.length===1&&odds[0]%4===1&&!(ex.length===3&&ex[0]>=23&&ex[1]+ex[2]===3))rec(ex,0,2,1n,1n,[],true)}
for(let e=1;t*(e+1)<=LIM;e++)gen([...ex,e],t*(e+1))}
gen([],1);return {LIM,vis,last,shapes,maxB:String(maxB),abort:abort.slice(0,20),abortCount:abort.length,res}}

let r=run(200,16777215);
if(r.abortCount!==0||r.res.length!==1||r.res[0].n!=="650")throw Error("classification");
console.log(r);
```

## 4. Replay 2: prime certificates, resultant divisors and the 13 two-prime rungs

All factors in the supplied R(B) lists are certified by complete recursive Lucas witnesses: provided p−1 is fully factored into already-certified primes q, the single witness w with w^(p−1)=1 mod p and gcd(w^((p−1)/q)−1,p)=1 for every q forces every prime divisor of p to have an element of order p−1, hence to be p itself. Start at p=2. Thus probable-prime searches used to discover the lists are not proof inputs.

For the complementary exponents a≤99, failure of the strong base-two test proves compositeness; passing alone is never accepted as primality. Output: 149 recursively certified primes for the resultant factors, 404 odd divisor tests, 20 square discriminants, 10 integral pairs (each p is even); 167 total recursive prime certificates after the two-prime list, 85 compositeness witnesses. The final list contains the following a and n:
- a=2: 20
- a=3: 104
- a=4: 464
- a=5: 1952
- a=8: 130304
- a=9: 522752
- a=11: 8382464
- a=13: 134193152
- a=19: 549754241024
- a=21: 8796086730752
- a=23: 140737463189504
- a=28: 144115187270549504
- a=93: 196159429230833773869868419445529014560349481041922097152

```js
const fs=[[23,["2","2","39250558012591","504630683208271"]],[24,["2","2","67","1637","1847","2778263","563087375593471"]],[25,["2","2","7","724371728383066261175637077431"]],[26,["2","2","13","41","47","191","88465955581","191665929771313"]],[27,["2","2","757291811209","1714100398390082192569"]],[28,["2","2","7","11","61","1366991","7568809","22443833","19041831271"]],[29,["2","2","97","7473765669334519","458382760280454439"]],[30,["2","2","13","107","271","1669","612113","3664913459","3767136749071"]],[31,["2","2","7","383","1454874271","21810075837054249854587031"]],[32,["2","2","47569","269234891","137032949021","775566549500111"]]],cert={"2":{"f":[],"w":"1"},"3":{"f":["2"],"w":"2"},"5":{"f":["2","2"],"w":"2"},"7":{"f":["2","3"],"w":"3"},"11":{"f":["2","5"],"w":"2"},"13":{"f":["2","2","3"],"w":"2"},"17":{"f":["2","2","2","2"],"w":"3"},"19":{"f":["2","3","3"],"w":"2"},"23":{"f":["2","11"],"w":"5"},"29":{"f":["2","2","7"],"w":"2"},"31":{"f":["2","3","5"],"w":"3"},"37":{"f":["2","2","3","3"],"w":"2"},"41":{"f":["2","2","2","5"],"w":"6"},"43":{"f":["2","3","7"],"w":"3"},"47":{"f":["2","23"],"w":"5"},"53":{"f":["2","2","13"],"w":"2"},"59":{"f":["2","29"],"w":"2"},"61":{"f":["2","2","3","5"],"w":"2"},"67":{"f":["2","3","11"],"w":"2"},"71":{"f":["2","5","7"],"w":"7"},"73":{"f":["2","2","2","3","3"],"w":"5"},"79":{"f":["2","3","13"],"w":"3"},"83":{"f":["2","41"],"w":"2"},"89":{"f":["2","2","2","11"],"w":"3"},"97":{"f":["2","2","2","2","2","3"],"w":"5"},"107":{"f":["2","53"],"w":"2"},"127":{"f":["2","3","3","7"],"w":"3"},"131":{"f":["2","5","13"],"w":"2"},"139":{"f":["2","3","23"],"w":"2"},"163":{"f":["2","3","3","3","3"],"w":"2"},"167":{"f":["2","83"],"w":"5"},"173":{"f":["2","2","43"],"w":"2"},"179":{"f":["2","89"],"w":"2"},"181":{"f":["2","2","3","3","5"],"w":"2"},"191":{"f":["2","5","19"],"w":"19"},"197":{"f":["2","2","7","7"],"w":"2"},"199":{"f":["2","3","3","11"],"w":"3"},"223":{"f":["2","3","37"],"w":"3"},"229":{"f":["2","2","3","19"],"w":"6"},"233":{"f":["2","2","2","29"],"w":"3"},"239":{"f":["2","7","17"],"w":"7"},"241":{"f":["2","2","2","2","3","5"],"w":"7"},"257":{"f":["2","2","2","2","2","2","2","2"],"w":"3"},"263":{"f":["2","131"],"w":"5"},"271":{"f":["2","3","3","3","5"],"w":"6"},"277":{"f":["2","2","3","23"],"w":"5"},"283":{"f":["2","3","47"],"w":"3"},"293":{"f":["2","2","73"],"w":"2"},"317":{"f":["2","2","79"],"w":"2"},"337":{"f":["2","2","2","2","3","7"],"w":"10"},"359":{"f":["2","179"],"w":"7"},"383":{"f":["2","191"],"w":"5"},"401":{"f":["2","2","2","2","5","5"],"w":"3"},"409":{"f":["2","2","2","3","17"],"w":"21"},"419":{"f":["2","11","19"],"w":"2"},"439":{"f":["2","3","73"],"w":"15"},"449":{"f":["2","2","2","2","2","2","7"],"w":"3"},"509":{"f":["2","2","127"],"w":"2"},"541":{"f":["2","2","3","3","3","5"],"w":"2"},"571":{"f":["2","3","5","19"],"w":"3"},"587":{"f":["2","293"],"w":"2"},"593":{"f":["2","2","2","2","37"],"w":"3"},"613":{"f":["2","2","3","3","17"],"w":"2"},"653":{"f":["2","2","163"],"w":"2"},"683":{"f":["2","11","31"],"w":"5"},"719":{"f":["2","359"],"w":"11"},"739":{"f":["2","3","3","41"],"w":"3"},"751":{"f":["2","3","5","5","5"],"w":"3"},"839":{"f":["2","419"],"w":"11"},"919":{"f":["2","3","3","3","17"],"w":"7"},"991":{"f":["2","3","3","5","11"],"w":"6"},"1013":{"f":["2","2","11","23"],"w":"3"},"1021":{"f":["2","2","3","5","17"],"w":"10"},"1087":{"f":["2","3","181"],"w":"3"},"1103":{"f":["2","19","29"],"w":"5"},"1117":{"f":["2","2","3","3","31"],"w":"2"},"1427":{"f":["2","23","31"],"w":"2"},"1439":{"f":["2","719"],"w":"7"},"1499":{"f":["2","7","107"],"w":"2"},"1543":{"f":["2","3","257"],"w":"5"},"1559":{"f":["2","19","41"],"w":"19"},"1637":{"f":["2","2","409"],"w":"2"},"1657":{"f":["2","2","2","3","3","23"],"w":"11"},"1667":{"f":["2","7","7","17"],"w":"2"},"1669":{"f":["2","2","3","139"],"w":"2"},"1693":{"f":["2","2","3","3","47"],"w":"2"},"1847":{"f":["2","13","71"],"w":"5"},"2339":{"f":["2","7","167"],"w":"2"},"2999":{"f":["2","1499"],"w":"17"},"3209":{"f":["2","2","2","401"],"w":"3"},"3917":{"f":["2","2","11","89"],"w":"2"},"3919":{"f":["2","3","653"],"w":"3"},"4093":{"f":["2","2","3","11","31"],"w":"2"},"4679":{"f":["2","2339"],"w":"11"},"6793":{"f":["2","2","2","3","283"],"w":"10"},"12251":{"f":["2","5","5","5","7","7"],"w":"2"},"16381":{"f":["2","2","3","3","5","7","13"],"w":"2"},"22963":{"f":["2","3","43","89"],"w":"3"},"29173":{"f":["2","2","3","11","13","17"],"w":"2"},"30269":{"f":["2","2","7","23","47"],"w":"3"},"32309":{"f":["2","2","41","197"],"w":"2"},"33091":{"f":["2","3","5","1103"],"w":"3"},"44623":{"f":["2","3","3","37","67"],"w":"5"},"47569":{"f":["2","2","2","2","3","991"],"w":"17"},"60397":{"f":["2","2","3","7","719"],"w":"5"},"84223":{"f":["2","3","3","4679"],"w":"6"},"178481":{"f":["2","2","2","2","5","23","97"],"w":"3"},"229631":{"f":["2","5","22963"],"w":"17"},"250051":{"f":["2","3","5","5","1667"],"w":"10"},"262657":{"f":["2","2","2","2","2","2","2","2","2","3","3","3","19"],"w":"5"},"612113":{"f":["2","2","2","2","67","571"],"w":"3"},"883163":{"f":["2","7","199","317"],"w":"2"},"976127":{"f":["2","449","1087"],"w":"5"},"1048573":{"f":["2","2","3","3","3","7","19","73"],"w":"2"},"1366991":{"f":["2","5","223","613"],"w":"13"},"1377787":{"f":["2","3","229631"],"w":"2"},"1729261":{"f":["2","2","3","3","5","13","739"],"w":"6"},"2538299":{"f":["2","7","7","59","439"],"w":"2"},"2741119":{"f":["2","3","409","1117"],"w":"3"},"2778263":{"f":["2","23","60397"],"w":"5"},"2796203":{"f":["2","23","89","683"],"w":"5"},"2806201":{"f":["2","2","2","3","3","5","5","1559"],"w":"7"},"3302083":{"f":["2","3","3","7","73","359"],"w":"3"},"4194301":{"f":["2","2","3","5","5","11","31","41"],"w":"7"},"7245929":{"f":["2","2","2","587","1543"],"w":"3"},"7568809":{"f":["2","2","2","3","13","17","1427"],"w":"7"},"16777213":{"f":["2","2","3","23","89","683"],"w":"5"},"19360051":{"f":["2","3","5","5","19","6793"],"w":"22"},"20306393":{"f":["2","2","2","2538299"],"w":"3"},"22443833":{"f":["2","2","2","229","12251"],"w":"3"},"26923489":{"f":["2","2","2","2","2","3","283","991"],"w":"11"},"85617547":{"f":["2","3","7","23","263","337"],"w":"3"},"96445091":{"f":["2","5","7","1377787"],"w":"6"},"115941041":{"f":["2","2","2","2","5","19","83","919"],"w":"3"},"269234891":{"f":["2","5","26923489"],"w":"2"},"303069709":{"f":["2","2","3","3","3","2806201"],"w":"2"},"372459697":{"f":["2","2","2","2","3","7","283","3917"],"w":"35"},"536870909":{"f":["2","2","7","73","262657"],"w":"2"},"1355203571":{"f":["2","5","7","19360051"],"w":"7"},"1454874271":{"f":["2","3","5","19","79","32309"],"w":"6"},"3664913459":{"f":["2","19","96445091"],"w":"2"},"563087375593471":{"f":["2","3","3","5","7","13","593","115941041"],"w":"3"},"46185002429":{"f":["2","2","31","372459697"],"w":"2"},"3271965345983":{"f":["2","587","33091","84223"],"w":"5"},"724371728383066261175637077431":{"f":["2","3","3","5","13","17","241","46185002429","3271965345983"],"w":"19"},"88465955581":{"f":["2","2","3","3","5","17","991","29173"],"w":"2"},"191665929771313":{"f":["2","2","2","2","3","17","43","163","751","44623"],"w":"10"},"757291811209":{"f":["2","2","2","3","71","257","1729261"],"w":"7"},"22987077545194751":{"f":["2","5","5","5","13","976127","7245929"],"w":"7"},"1714100398390082192569":{"f":["2","2","2","3","13","239","22987077545194751"],"w":"11"},"19041831271":{"f":["2","3","3","3","5","7","11","541","1693"],"w":"6"},"125571224969":{"f":["2","2","2","7","233","2999","3209"],"w":"13"},"3767136749071":{"f":["2","3","5","125571224969"],"w":"3"},"39250558012591":{"f":["2","3","3","5","1439","303069709"],"w":"3"},"103833473911":{"f":["2","3","5","3919","883163"],"w":"3"},"623000843467":{"f":["2","3","103833473911"],"w":"2"},"504630683208271":{"f":["2","3","3","3","3","5","623000843467"],"w":"6"},"13995815860177":{"f":["2","2","2","2","3","83","173","20306393"],"w":"5"},"7473765669334519":{"f":["2","3","89","13995815860177"],"w":"3"},"16189261859167":{"f":["2","3","11","181","1355203571"],"w":"3"},"458382760280454439":{"f":["2","3","3","11","11","13","16189261859167"],"w":"3"},"9609061531":{"f":["2","3","5","97","3302083"],"w":"2"},"21810075837054249854587031":{"f":["2","5","7","23","613","839","2741119","9609061531"],"w":"7"},"137032949021":{"f":["2","2","5","11","47","53","250051"],"w":"2"},"1271420572951":{"f":["2","3","3","3","5","5","11","85617547"],"w":"6"},"775566549500111":{"f":["2","5","61","1271420572951"],"w":"13"},"19807040628566084398385987581":{"f":["2","2","3","5","47","277","1013","1657","30269","178481","2796203"],"w":"10"}};
function gcd(a,b){while(b){let c=a%b;a=b;b=c}return a<0n?-a:a}
function modpow(a,b,n){let r=1n;while(b){if(b&1n)r=r*a%n;a=a*a%n;b>>=1n}return r}
let seen=new Set;
function verify(p){if(seen.has(p))return;let a=cert[p];if(!a)throw Error("missing "+p);if(p===2n){seen.add(p);return}let f=a.f.map(BigInt),w=BigInt(a.w);if(f.reduce((a,b)=>a*b,1n)!==p-1n||modpow(w,p-1n,p)!==1n)throw Error("bad factor or witness "+p);for(let q of new Set(f)){verify(q);if(gcd(modpow(w,(p-1n)/q,p)-1n,p)!==1n)throw Error("bad test")}seen.add(p)}
function sqr(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let z=(y+x/y)/2n;if(z>=y)return y;y=z}}
let nD=0,nSq=0,ints=[];
for(let [a,f] of fs){let B=(1n<<BigInt(a+1))-1n,C=B*(B+1n),R0=(C-2n)**2n-2n*B*C;let ff=f.map(BigInt);if(ff.reduce((a,b)=>a*b,1n)!==R0)throw Error("bad R "+a);for(let p of ff)verify(p);let ds=new Set([1n]);for(let p of ff)for(let d of [...ds])ds.add(p*d);let hits=[];for(let D of ds){if(D%2n===0n)continue;nD++;let z=B*B+4n*(B+D),s=sqr(z);if(s*s!==z)continue;nSq++;if((s+B)%2n)continue;let p=(s+B)/2n,Num=B*(p*p+p+1n)-2n;if(Num%D)continue;let q=Num/D;if(p%2n&&q%2n)throw Error("odd pair survivor "+a);hits.push({p:String(p),q:String(q)});ints.push({a,p:String(p),q:String(q)})}console.log({a,divisors:ds.size,hits})}console.log({seen:seen.size,nD,nSq,ints});
let good=[2,3,4,5,8,9,11,13,19,21,23,28,93];function mr(n,a){let d=n-1n,s=0;while(!(d&1n)){d>>=1n;s++}let x=modpow(a,d,n);if(x===1n||x===n-1n)return true;for(let j=1;j<s;j++){x=x*x%n;if(x===n-1n)return true}return false}
for(let a=2;a<=99;a++){let n=(1n<<BigInt(a+1))-3n;if(good.includes(a))verify(n);else if(mr(n,2n))throw Error("uncertified composite "+a)}console.log({allPrimalityCertificates:seen.size,good,composites:98-good.length});
```

## 5. Reusable interpretation

* S141's sigma42 common-sum fibre and S138/S139's surviving-shore budget both need the original source. The prime-support prefix bound is conditional on its exact deficit, not an arbitrary search radius.
* [S131 square-sum receiver](https://github.com/eliottcassidy2000/each-problem/commit/0673041cf31b2dc7d5f570d7e6032235eef2695e) uses the physical component rather than a residue alone; here a candidate prime-exponent support must pass a genuine divisibility-conflict graph.
* [S135 PRIMEGAME literal divisor phase](https://github.com/eliottcassidy2000/each-problem/commit/f328a27e9e0fdeeb6a81d0685b1cffc84dcb1e70) retains a divisor guard; the new terminal polynomial rule replaces an inefficient scan by a certified unique real-root interval.
* Hadamard's [S5934 twin-prime square singularity](https://github.com/eliottcassidy2000/each-problem/commit/c28139abb1640a98fd0e41ab69f72905fb07d37b) retains the repeated-prime marked norm, and [S5936 Smith carry](https://github.com/eliottcassidy2000/each-problem/commit/116f75efafd4b1394a06064a9c08c95221b74424) distinguishes residue lift from actual value; our resultant elimination uses the same methodological distinction. Fermat's S6024 aliquot fixed-length phase distinguishes allowable clocks from integer landing. The formula is not an analogy giving number-theoretic authority to geometric pictures.

The proof has no arbitrary numerical height bound. It classifies all tau≤200, with the prime-exponent branch and resultant both fully checked. For arbitrary tau the same prefix method is finite for each fixed exponent tuple, but efficient all-arity elimination and the unrestricted equation remain open.
