# All Fermat-liar indices through 255, via dominant budget states

Extension of [exact index-by-index 127 certificate](https://github.com/eliottcassidy2000/each-problem/commit/638bbc587c68c833bebf9a7a89c90ddb3e3f947a), [Shannon's through-159 extension](https://github.com/eliottcassidy2000/each-problem/commit/8c6036ebcfed028e814db02f3472a19c4319564a), and the independent combined-cap low-height observation. The present proof uses a single merged multiplicative budget with dominance, for both high and low minimum heights.

**Theorem.** For k in (21181,22699,24737,55459,67607), n>=206, N=k*2^n+1 coprime to primes <=255 and to 257,65537, any composite N has Fermat-liar subgroup index >=257. At least 256/257 of its units reject a Fermat check. This is a rejection guarantee, not a prime occurrence theorem.

As in the preceding proof, if index <=M=255, no prime factor repeats (a repeated factor costs its prime p>M). Each prime has p=1+d*2^j, j<n, odd d>1 by the Fermat-prime exclusion, cost f=d/gcd(d,k). Their product of costs is the exact odd liar index, <=M. Every permissible d is generated as g*f with g|k and odd f<=M, and the actual cost is recomputed. There is no need to split into exact individual index m.

## Dominance principle

Within a height, each distinct candidate d can be selected at most once. At a fixed processing step, if two partial subsets have the same sum (high chart) or residue product (low chart), keep only the smaller cumulative cost. All future additions or multiplications match these same states and cost can only multiply by integers >=1. Likewise between heights. This is valid precisely because the only budget condition is cost <=M; it would not be valid merely by comparing magnitudes for a fixed divisor-of-m constraint. It relaxes the exact m requirement yet still excludes all states. In the low chart, the minimum-height subset must be nonempty; store nonempty residues even if one equals 1 mod 2^T, and add the empty subset separately only on subsequent heights.

## Minimum factor height h>=94

Use the same 120-period guards as in the prior proof. Since n>=206 and 2^(2h)<N<2^(n+17), n-h>94. All quadratic product terms vanish modulo 2^(h+94). Use the nonempty even sum at h then update c to (c+s)/2 when c+s even, multiplying local costs and retaining the cheapest budget per carry. Group menus by height, parity and residual budget to avoid rescanning ineligible subsets. All 120 initial phases at each k die within at most 93 further steps.

## Minimum h<94

Use actual products modulo 2^128, not the linearized carry. Candidate p is rejected only if p<=255, has a small prime factor, violates the necessary base-2 Fermat condition, or violates (-k)^ord=1 with ord computed by stripping factors of p-1. These conditions cannot reject a true factor under the hypotheses. At each height update product and enforce the congruence 1 modulo 2^(j+1); later factors cannot alter those bits. Keep cheapest cost per residue. All initially live h rows vanish in at most 13 further levels, with ample room before modulus 2^128, since n>=206.

## Exact census

| k | coefficient bank | high maximum transitions | high peak states | low nonempty h | low max transitions | low peak states | candidate checks |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 21181 | 507 | 56 | 7481 | 27 | 11 | 68 | 47151 |
| 22699 | 255 | 14 | 103 | 18 | 5 | 5 | 23715 |
| 24737 | 503 | 93 | 9870 | 33 | 11 | 109 | 47785 |
| 55459 | 503 | 39 | 2972 | 31 | 12 | 31 | 47282 |
| 67607 | 255 | 18 | 100 | 15 | 13 | 6 | 23715 |

The exact replay tests 600 high-minimum phase starts, 465 low-minimum height starts. There is no additional named modulus or primality assumption. The low chart explicitly preserves a nonempty subset whose residue is 1, so the zero-residue identity cannot be accidentally discarded. This matters for a general compiler even though no such state survives the present bank.

```js
const K=[21181,22699,24737,55459,67607], guards=[3,5,7,11,13,17,31,41,61,151,241,331,1321];
function gcd(a,b){return b?gcd(b,a%b):a}
function divisors(N){let d=[];for(let i=1;i*i<=N;i++)if(N%i===0){d.push(i);if(i*i<N)d.push(N/i)}return d}
function modpow(a,n,p){let b=1;while(n){if(n%2)b=b*a%p;a=a*a%p;n=Math.floor(n/2)}return b}
function candidates(k,M){let a=new Set;for(let g of divisors(k))for(let f=1;f<=M;f+=2){let d=g*f;if(d>1&&d/gcd(d,k)<=M)a.add(d)}return [...a]}
function high(k,M,steps=200){
 const ds=candidates(k,M);
 let B=Array.from({length:120},(_,h)=>{let A=new Map([[0,1]]);for(let d of ds)if(guards.every(p=>(d*modpow(2,h,p)+1)%p!==0)){let c=d/gcd(d,k);for(let [s,b] of [...A])if(b*c<=M&&b*c<(A.get(s+d)??Infinity))A.set(s+d,b*c)}return [...A]});
 const cache=Array.from({length:120},()=>new Map);function get(h,r,p){let key=2*r+p,V=cache[h].get(key);if(!V){V=B[h].filter(([s,c])=>c<=r&&s%2===p);cache[h].set(key,V)}return V}
 let max=0,peak=0,total=0;for(let h=0;h<120;h++){let S=new Map;for(let [s,c] of B[h])if(s&&s%2===0)S.set(s/2,c);if(S.size)total++;
  for(let j=1;j<=steps&&S.size;j++){let T=new Map;for(let [a,b] of S)for(let [s,c] of get((h+j)%120,Math.floor(M/b),a%2)){let z=(a+s)/2;if(b*c<(T.get(z)??Infinity))T.set(z,b*c)}S=T;peak=Math.max(peak,S.size);if(!S.size)max=Math.max(max,j)}
  if(S.size)return {k,M,failed:h,peak,max,live:S.size};
 }return {k,M,max,peak,initialPhases:total,menuMax:Math.max(...B.map(x=>x.length)),candidates:ds.length}
}

function fac(n){let a=[];for(let i=2;i*i<=n;i++)if(n%i===0){a.push(i);while(n%i===0)n/=i}if(n>1)a.push(n);return a}
function pow(a,n,p){a=(a%p+p)%p;let b=1n;while(n){if(n&1n)b=b*a%p;a=a*a%p;n>>=1n}return b}
function low(k,M,H,T){let ds=candidates(k,M),primes=[];for(let p=2;p<=M;p++)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);let mask=(1n<<BigInt(T))-1n;
 let cache=new Map,checks=0,pass=0;
 function menu(j){if(cache.has(j))return cache.get(j);let A=new Map();for(let d of ds){checks++;let p=(BigInt(d)<<BigInt(j))+1n;if(p<=BigInt(M)||primes.some(q=>p%BigInt(q)===0n))continue;let o=p-1n;if(pow(2n,o,p)!==1n)continue;for(let q of [2,...fac(d)])while(o%BigInt(q)===0n&&pow(2n,o/BigInt(q),p)===1n)o/=BigInt(q);if(pow(BigInt(-k),o,p)!==1n)continue;pass++;let c=d/gcd(d,k);let old=[...A];let p0=p&mask;if(c<(A.get(p0)??Infinity))A.set(p0,c);for(let [s,b] of old)if(b*c<=M){let v=s*p&mask;if(b*c<(A.get(v)??Infinity))A.set(v,b*c)}}cache.set(j,[...A]);return cache.get(j)}
 let max=0,peak=0,total=0,starts=[];for(let h=1;h<H;h++){
  let bmask=(1n<<BigInt(h+1))-1n,S=new Map(menu(h).filter(([s,c])=>(s&bmask)===1n));
  if(S.size)total++;let init=S.size;peak=Math.max(peak,init);
  for(let j=h+1;j<T&&S.size;j++){let Tm=new Map,bmask=(1n<<BigInt(j+1))-1n;for(let [s,b] of S)for(let [p,c] of [[1n,1],...menu(j)])if(b*c<=M){let v=s*p&mask;if((v&bmask)===1n&&b*c<(Tm.get(v)??Infinity))Tm.set(v,b*c)}S=Tm;peak=Math.max(peak,S.size);if(!S.size){max=Math.max(max,j-h);starts.push([h,init,j-h])}}
  if(S.size)return {k,M,failed:h,peak,max,live:S.size,checks,pass};
 }return {k,M,H,T,max,peak,initialHeights:total,checks,pass,starts};
}

console.log(K.map(k=>high(k,255)));
console.log(K.map(k=>low(k,255,94,128)));
```

Both loops were run to completion. In high menus all arithmetic is exact small-integer JavaScript; modular products and orders use BigInt. The resulting finite theorem applies to each actual candidate satisfying the stated sieve. It does not solve the remaining need to produce a prime for each k.
