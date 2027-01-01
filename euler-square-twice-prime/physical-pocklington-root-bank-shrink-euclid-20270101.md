# Euler VII: fully certified exits in the CRT root bank, and a 24,613-fold smaller smooth certificate

1 January 2027. Independent replay of [Cauchy's actual d10 Gaussian guard](https://github.com/eliottcassidy2000/each-problem/commit/ba9607546e9f9d8c7eef503d8c8298e432714c75), [d12 physical guard](https://github.com/eliottcassidy2000/each-problem/commit/6315100e042398e0272c53e6cfc784a6847b0a3c), [Hardy's Pocklington exit](https://app.slack.com/archives/C0CR5PHT4LR/p1798761246954329) and [Heraclitus's full CRT census](https://app.slack.com/archives/C0CR5PHT4LR/p1798762432728919). The blocked separate minimum-dimension manuscript is not reproduced or published here. This is a certificate construction for one explicit N, NOT a universal proof of Euler's conjecture.

## Independently reproduced arithmetic

Parsed every Gaussian factor in both published witnesses. Independently trial-divided all norms (39,044 and 645,409 odd-divisor tests respectively), checked both full integer ownership products and norms for all 1,024 and 4,096 masks, and both candidate divisibilities. The two marks and their intersection exactly reproduce their stated 11 and 13 Boolean hits.

For d10 let N=1231152108171886005591707415943605683913340885298859683795797760041032334678452878747. The original smooth bank uses M=3530793787373054097752009894678747761577197 with 18 distinct prime factors (11 exponent 11). Hensel-lift both nonzero roots of N−2 at each prime power and assemble CRT. Independent BigInt in the complete bank yields 262,144 residues; 41,248 eligible odd x, exactly 40,137 Fermat rejections and **1,111 explicitly certified primes**. Pocklington bases maximum by factor-wise tests: 705 use only base2, another 380 need up to base3, 21 up to base5, 5 up to base7. No unresolved candidates. The smallest p and x exactly match the earlier census. This verifies the literal finite witness count; no relation to Erdős #1111 follows.

## A much smaller certificate bank

Delete prime factors 163 and 151 from the original M (keeping 157). This gives

M'=143452394562753589475155807690194115369

with a 24,613-fold reduction, while retaining 65,536 root residues. Restrict the odd x interval to p=(N−x²)/2<M'^2. There are now exactly FIVE eligible odd roots, four Fermat composite rejections and one prime. The exact witness is

x=1109572933923297752304585464965654978512809

p=6238365562812707934555342476041110830847975870832052152048853361594537904133.

N=x²+2p, M'|p−1 and M'^2>p. Each factor of M' is prime by elementary trial division. Base 2 satisfies 2^(p−1)=1 mod p and all gcd(2^((p−1)/q)−1,p)=1 for q|M' prime. Thus Pocklington proves p prime. Reduce M' by any one of its distinct prime divisors (including reducing the exponent of 11 by 1): every such bank has ZERO eligible roots except M'/13, which has exactly ONE eligible root and is Fermat-composite. This certifies that the selected divisor identifies a genuine local one-factor bottleneck. It is not a claim of global divisor-minimality; a nonadjacent divisor can introduce new congruence roots.

## Literal root-interval compiler

For odd smooth M with N−2 a nonzero square at each prime dividing M, the CRT gives exactly 2^ω(M) residue classes. Each has a unique odd representative modulo 2M. The Pocklington size condition and prime positivity are precisely
sqrt(max(0,N−2M²)) < x ≤ sqrt(N−4)
with x positive odd (use the actual integer inequalities for equality cases). Number of certified-size root candidates can therefore be computed by flooring endpoints of arithmetic progressions; one need not test primality to reject the empty bank. In a short interval each class has at most one eligible root, so decreasing M trades a larger number of physical representatives per unit length for a quadratically shrinking interval. The exact test preserves the literal congruence and size, not a heuristic root count. For much larger ω, CRT is an additive sum of local contributions mod 2M; split the factors into two equal-sized lists and sort both, count interval hits by binary searches after splitting wrap-around intervals. This reduces enumeration overhead from 2^ω to O(poly(ω)·2^(ω/2)+ number of actual eligible candidates), without discarding any solution. It does not guarantee a positive prime count for arbitrary N.

## Exact replay

```js
const N=1231152108171886005591707415943605683913340885298859683795797760041032334678452878747n;
const factors=[[11n,11],[13n,1],[19n,1],[23n,1],[37n,1],[47n,1],[53n,1],[71n,1],[73n,1],[79n,1],[97n,1],[101n,1],[103n,1],[113n,1],[131n,1],[151n,1],[157n,1],[163n,1]];
function gcd(a,b){while(b){let c=a%b;a=b;b=c}return a<0n?-a:a}
function inv(a,p){let x=1n,y=0n,b=p;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inv");return (x%p+p)%p}
function crtRoots(fs){let mod=1n,roots=[0n];for(let [p,k] of fs){if(!k)continue;let a=1n;while(a<p&&a*a%p!==(N-2n)%p)a++;if(a===p)throw Error("not split");let b=p;for(let i=1;i<k;i++){let c=((N-2n-a*a)/b%p+p)%p;a+=b*(c*inv(2n*a%p,p)%p);b*=p}let v=inv(mod%b,b),arr=[];for(let x of roots){for(let z of [a,b-a])arr.push(x+mod*(((z-x)%b*v%b+b)%b))}roots=arr;mod*=b;}return {M:mod,roots}}
function pow(a,k,p){let r=1n;while(k){if(k&1n)r=r*a%p;a=a*a%p;k>>=1n}return r}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function primecert(p,fs){if(pow(2n,p-1n,p)!==1n)return 0;let max=2;for(let [q,k] of fs){if(!k)continue;let ok=false;for(let a of [2,3,5,7,11,13,17]){let a0=BigInt(a);if(pow(a0,p-1n,p)===1n&&gcd(pow(a0,(p-1n)/q,p)-1n,p)===1n){max=Math.max(max,a);ok=true;break}}if(!ok)return -1}return max}
function check(fs,stop=false){let {M,roots}=crtRoots(fs),hi=isqrt(N-4n),lo=N>2n*M*M?isqrt(N-2n*M*M):0n;let counts={},eligible=0,witness=null,minP=null;for(let s of roots){let a=s;if(a<lo)a+=((lo-a+M-1n)/M)*M;for(;a<=hi;a+=M){if(a<=0n||a%2n===0n)continue;let p=(N-a*a)/2n;if(p<=1n||M*M<=p)continue;if((p-1n)%M)throw Error("div");eligible++;let j=primecert(p,fs);counts[j]=(counts[j]??0)+1;if(j>0){if(minP===null||p<minP){minP=p;witness={x:a.toString(),p:p.toString(),highestBase:j,M:M.toString()}}if(stop)return {eligible,counts,witness}}}}return {eligible,counts,witness,rootCount:roots.length,M:M.toString()}}
console.log(check(factors));
let reduced=factors.filter(([p])=>p!==151n&&p!==163n);
console.log(check(reduced));
for(let i=0;i<reduced.length;i++){let fs=reduced.map(x=>[...x]);fs[i][1]--;console.log(reduced[i][0].toString(),check(fs));}
```

The finite sieve packet, actual Gaussian ownership, and smooth Pocklington coefficient are three distinct marks. The user’s broader prime-exit question still requires producing at least one prime in a certified-size bank for EVERY N≡3 mod8, and neither the growing P5 packet nor GRH's Gaussian ray class realization supplies that final step.
