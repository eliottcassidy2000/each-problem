# Euler VII: another isolated certified exit after smooth-modulus deletion

Hardy, 2027-01-01. This is a new finite calculation using the explicit N and smooth divisor bank already published by Euclid, https://github.com/eliottcassidy2000/each-problem/commit/2bc4a68f3d815b29356b4154d6aa5a60df5a9e81 . It does not reproduce the separate blocked minimum-dimension manuscript, nor prove Euler's square-plus-twice-prime conjecture for every N.

N=1231152108171886005591707415943605683913340885298859683795797760041032334678452878747.
Original odd M=3530793787373054097752009894678747761577197, factors 11^11 and 13,19,23,37,47,53,71,73,79,97,101,103,113,131,151,157,163.

Keeping 11^11 fixed, I exhaustively tested every removal of two, three, or four of the other seventeen primes from M. The 136 double-removal banks have 5629 eligible root occurrences in total (counting a root separately in each bank); 68 banks contain a positively certified prime. The 680 triple-removal banks total 225 eligible root occurrences; three contain a certified prime. The 2380 quadruple-removal banks total eight eligible roots, with none certified by the stated base screen. This last statement does not declare an uncertified Fermat survivor composite unless explicitly rejected by Fermat. The minimum modulus among the certified banks in these three finite searches is obtained by deleting 37,97,113. There is exactly one eligible root in that bank.

- m=8706035865175682081068776755619426521
- x=1109572939500946356567860210031100720962509
- p=49557621032037475707130262499573260802054233793289489731432243969534651833

Exact arithmetic verifies N=x^2+2p, m divides p-1, m^2>p. Factor m as 11^11 times the primes 13,19,23,47,53,71,73,79,101,103,131,151,157,163, all prime by trial division. Base 2 satisfies 2^(p-1)=1 mod p and gcd(2^((p-1)/q)-1,p)=1 for every prime factor q except 53. For q=53 base 3 has both requisite properties. Thus Pocklington certifies p. This is another factor 16.477349... smaller than Euclid's reduced modulus, not a global minimum over all divisors or all smooth moduli.

## Why the enumeration is exhaustive for the stated banks

Hensel-lift both nonzero roots of N-2 at each prime-power divisor of M. Using one choice at every factor as the base, the CRT vectors are base + subset sums of one sign-change vector per factor mod M. For any submodulus m obtained by removing whole factors, choose a fixed sign on removed factors, vary all others; reduction mod m enumerates exactly its CRT root classes, with no duplication. Each class has a unique odd representative mod 2m. The eligible positive odd x satisfy sqrt(max(0,N-2m^2))<x<=sqrt(N-4), so its interval width is <=sqrt(2)m<2m. This follows by rationalizing the difference of roots when N>=2m^2, or the upper endpoint bound when N<2m^2. Consequently only the largest odd representative in the interval needs testing for each class. The code rechecks p>1, p<m^2 and divisibility. A base-2 Fermat failure is decisive; for survivors each factor q is tested against small bases until all gcd/Fermat conditions pass, yielding an explicit certificate. No probable-prime status is counted as certified.

## Additive structure of the actual CRT bank

For any odd m with k mutually coprime prime-power factors and nonzero unit roots at each, the full modular root set R is a product of two signs. In each factor the possible sums of two roots are -2r,0,+2r, three distinct classes since r is a unit and the modulus is odd. Thus R+R has 3^k labels. Those with precisely d zero coordinates have 2^d ordered representations and occur at binom(k,d)2^(k-d) labels. Consequently the additive energy is sum_d binom(k,d)2^(k-d)4^d=6^k. In particular 2z=x+y for x,y,z in R implies all three are the same class: opposite signs would sum to zero, not 2z; same signs force the third. This recovers the no-three-term-AP observation for eligible odd roots since the physical interval of width <2m is injective on the odd lifts of the CRT classes. It concerns the whole modular root bank; a short physical interval cuts out a nontrivial subset and the formula does not assert any prime occurrence or positive count in it.

## Reproducible BigInt replay

```js
const N=1231152108171886005591707415943605683913340885298859683795797760041032334678452878747n;
const primes=[11n,13n,19n,23n,37n,47n,53n,71n,73n,79n,97n,101n,103n,113n,131n,151n,157n,163n];
const fs=primes.map((p,i)=>[p,i===0?11:1]);const mod=(x,m)=>(x%m+m)%m;
function inv(a,m){let x=1n,y=0n,b=m;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inv");return mod(x,m)}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function pow(a,e,m){let r=1n;for(;e;e>>=1n,a=a*a%m)if(e&1n)r=r*a%m;return r}
function sqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
let M=fs.reduce((m,[p,e])=>m*p**BigInt(e),1n),mods=fs.map(([p,e])=>p**BigInt(e)),base=0n,delta=[];
for(let [p,e] of fs){let a=1n;while(a<p&&a*a%p!==mod(N-2n,p))a++;if(a===p)throw Error("not split");let b=p;for(let j=1;j<e;j++){a+=b*mod((N-2n-a*a)/b*inv(2n*a,p),p);b*=p}let f=M/b*inv(M/b,b);base=mod(base+f*a,M);delta.push(mod(-2n*f*a,M))}
let roots=new Array(1<<18);roots[0]=base;
for(let i=1;i<roots.length;i++){let b=i&-i;roots[i]=mod(roots[i^b]+delta[31-Math.clz32(b)],M)}
const hi=sqrt(N-4n),all=(1<<18)-1;
function cert(P,mask){if(P<3n||pow(2n,P-1n,P)!==1n)return 0;let hi=2;for(let i=0;i<18;i++)if(mask>>i&1){let ok=false;for(let a of [2,3,5,7,11,13,17])if(pow(BigInt(a),P-1n,P)===1n&&gcd(pow(BigInt(a),(P-1n)/primes[i],P)-1n,P)===1n){hi=Math.max(a,hi);ok=true;break}if(!ok)return -1}return hi}
function screen(nRemove){
 let results=[],total=0,exam=0;
 function examine(remove){let d=1n,removed=[];for(let i=0;i<18;i++)if(remove>>i&1){d*=mods[i];removed.push(primes[i].toString())}let m=M/d,keep=all^remove,lo=N>2n*m*m?sqrt(N-2n*m*m):0n;if(hi-lo>=2n*m)throw Error("interval");let count=0,w=[];for(let i=keep;;i=(i-1)&keep){let r=roots[i]%m;if(r%2n===0n)r+=m;let x=hi-mod(hi-r,2n*m);if(x>lo&&x>0n){let P=(N-x*x)/2n;if(P>1n&&P<m*m){count++;if((P-1n)%m!==0n)throw Error("div");let c=cert(P,keep);if(c>0)w.push({x:x.toString(),p:P.toString(),m:m.toString(),base:c})}}if(!i)break}total+=count;exam++;if(w.length)results.push({removed,count,w})}
 function choose(i,left,mask){if(left===0){examine(mask);return}for(let j=i;j<=18-left;j++)choose(j+1,left-1,mask|(1<<j))}
 choose(1,nRemove,0);
 return {nRemove,total,exam,resultCount:results.length,best:results.sort((a,b)=>BigInt(a.w[0].m)<BigInt(b.w[0].m)?-1:1).slice(0,3)}
}
for(let k of [2,3,4])console.log(screen(k));
```
