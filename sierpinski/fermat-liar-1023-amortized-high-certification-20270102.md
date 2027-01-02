# Fermat-liar index through 1023: one all-budget high certificate, literal low products

This extends [merged-cap through-255](https://github.com/eliottcassidy2000/each-problem/commit/e60a1ab310db3dc27675c3d62d50c3df43e5c627) and [Cauchy's independent through-301 computation](https://github.com/eliottcassidy2000/each-problem/commit/d1a8b4f318e0d14c22f2e72b1a53275ea35f7159). It uses the peer-proposed amortized all-budget zero-cost erosion instead of a larger phase-by-index scan; the full erosion was independently replayed here.

**Theorem.** For k in 21181,22699,24737,55459,67607, n>=788, N=k*2^n+1 coprime to every prime <=1023 and to 65537, every composite N has Fermat-liar subgroup index >=1025. At least 1024/1025 (>99.9%) of its units reject. This is not an occurrence theorem for primes.

The existing proof reduces an assumed index <=M to distinct factors p=1+d*2^j, 1<=j<n, odd d>1, cost b_d=d/gcd(d,k), with product of costs <=M. Repeated prime factors cost p>M by the sieve; d=1 would be a Fermat prime, excluded as before (any larger Fermat prime exceeds 2k, so its ±powers of two cannot be congruent to k).

## Uniform high-minimum theorem, any fixed M

Use the period-120 prime guards in the preceding proofs for high heights, where every possible factor is larger than the guards. Let C=sum of d>1 dividing k. At a pure cost-one level, the sum s is a subset sum of these d and s<=C. A positive carry c<=C remains <=C, and exact backward viability has NO path of length G_k in this bounded state bank, over every starting phase and every incoming carry, as independently replayed below. The G_k values are 34,17,39,30,20. Backward transition c=2c'-s retains only positive c<=C. This starts with all positive carry states, not just the even-subset initial menu.

At a defect level, let b be product of local costs >1. Every nonunit cost is >=3, and the sum of those costs is <= their product b; therefore s<=C+kb. Let u=(c-C)_+ and B(u) be its integer binary length, with B(0)=0. A normal transition c'=(c+s)/2 gives u'<=floor(u/2), so B decreases by at least one whenever u>0. A defect transition gives u'<=floor((u+kb)/2)<=max(u,kb), so the increase in B is at most ceil(log2 k)+ceil(log2 b)+1. If the minimum level is defective its first carry s/2 satisfies the same budget bound; otherwise it starts cold.

The number of defect levels is <=D=floor(log_3 M). Put K=ceil(log2 k). The TOTAL number of hot normal steps is at most D(K+2)+floor(log2 M) (sum of log2 b <=log2 M, and rounding each cost contributes at most one). Each intervening cold normal run has at most G_k-1 steps before extinction and there are at most D+1 runs. Counting initialization and all defects gives at most (D+1)G_k+D(K+2)+floor(log2 M) levels. Thus no positive carry path survives H_k=(D+1)G_k+D(K+2)+floor(log2 M)+1 levels. When minimum height h>=H_k and n-h>=H_k, linearize all factor products modulo 2^(h+H_k); quadratic products vanish since 2h>=h+H_k. The exact factorization would give precisely a positive surviving path of H_k levels. Contradiction. This part needs no scan depending on the individual index or the upper cost bound.

For M=1023, D=6, H_k=(350,231,385,328,264). Since N>2^(2h) and N<2^(n+17), n>=788 guarantees n-h>385. High minimum heights h>=H_k are excluded.

## Literal low minimum h<H_k

Use exact products modulo 2^512, with nonempty initial subset separately preserved even if its product residue equals 1. At each height the local candidate bank is d=g*f, g|k, odd f<=1023 with actual cost recomputed. Reject p<=1023 or a candidate divisible by a prime <=1023; reject if 2^(p-1)!=1 mod p; otherwise strip the known prime factors of p-1 to get its base-2 order and require (-k)^ord=1. No primality decision is needed: these are only necessary tests for actual factors. Precompute small-prime powers of 2 at each level for the sieve. Multiply exact residue products with cost <=1023; retain only the least cost for a given residue at a given processing step. Later factors cannot alter the bits already required to agree with 1. Every low-height start dies before the modulus cutoff, as recorded below.

| k | C | G_k | H_k | low live initial heights | max more transitions | peak states | candidate checks |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 21181 | 21599 | 34 | 350 | 77 | 16 | 98 | 707423 |
| 22699 | 22699 | 17 | 231 | 38 | 9 | 14 | 235290 |
| 24737 | 25619 | 39 | 385 | 75 | 18 | 302 | 771456 |
| 55459 | 57279 | 30 | 328 | 89 | 12 | 85 | 658251 |
| 67607 | 67607 | 20 | 264 | 41 | 13 | 23 | 269049 |

2,641,469 necessary candidate checks, 320 nonempty low starts, maximum 18 more transitions and peak 302 residue states. Neither a probabilistic-primality assumption nor any extra named modulus beyond the stated sieve is used.

## Self-contained replay (two independent blocks)

```js
const erosionResult=(()=>{
const K=[21181,22699,24737,55459,67607],guards=[3,5,7,11,13,17,31,41,61,151,241,331,1321];function gcd(a,b){return b?gcd(b,a%b):a}function divisors(N){let d=[];for(let i=1;i*i<=N;i++)if(N%i===0){d.push(i);if(i*i<N)d.push(N/i)}return d}function mp(a,n,p){let b=1;while(n){if(n%2)b=b*a%p;a=a*a%p;n=Math.floor(n/2)}return b}
function erosion(k){let ds=divisors(k).filter(d=>d>1),C=ds.reduce((s,d)=>s+d,0);let B=Array.from({length:120},(_,h)=>{let A=[0];for(let d of ds)if(guards.every(p=>(d*mp(2,h,p)+1)%p!==0))A=A.concat(A.map(s=>s+d));return A});
let base=Uint32Array.from({length:C},(_,i)=>i+1),S=Array(120).fill(base),counts=[120*C];for(let j=1;j<=80;j++){
let T=[],total=0;for(let h=0;h<120;h++){let seen=new Uint8Array(C+1),V=[];for(let c of S[(h+1)%120])for(let s of B[h]){let a=2*c-s;if(a>0&&a<=C&&!seen[a]){seen[a]=1;V.push(a)}}T.push(Uint32Array.from(V));total+=V.length}
S=T;counts.push(total);if(!total)return {k,C,D:j,counts};}throw Error('surviving')
}return K.map(erosion);
})();
console.log(erosionResult);
const lowResult=(()=>{
const K=[21181,22699,24737,55459,67607],Gs=[34,17,39,30,20],M=1023,T=512;
function gcd(a,b){return b?gcd(b,a%b):a}
function divisors(N){let d=[];for(let i=1;i*i<=N;i++)if(N%i===0){d.push(i);if(i*i<N)d.push(N/i)}return d}
function candidates(k,M){let a=new Set;for(let g of divisors(k))for(let f=1;f<=M;f+=2){let d=g*f;if(d>1&&d/gcd(d,k)<=M)a.add(d)}return [...a]}
function fac(n){let a=[];for(let i=2;i*i<=n;i++)if(n%i===0){a.push(i);while(n%i===0)n/=i}if(n>1)a.push(n);return a}
function pow(a,n,p){a=(a%p+p)%p;let b=1n;while(n){if(n&1n)b=b*a%p;a=a*a%p;n>>=1n}return b}
const primes=[];for(let p=2;p<=M;p++)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);
const phase=Array.from({length:T},()=>[]);for(let p of primes){let x=1;for(let j=0;j<T;j++){phase[j].push(x);x=x*2%p}}
function low(k,H){let ds=candidates(k,M).map(d=>({d,c:d/gcd(d,k),f:[2,...fac(d)]})),mask=(1n<<BigInt(T))-1n,cache=new Map,checks=0,pass=0;
 function menu(j){if(cache.has(j))return cache.get(j);let A=new Map;for(let {d,c,f} of ds){checks++;if(primes.some((q,i)=>(d*phase[j][i]+1)%q===0))continue;let p=(BigInt(d)<<BigInt(j))+1n;if(p<=BigInt(M))continue;let o=p-1n;if(pow(2n,o,p)!==1n)continue;for(let q of f)while(o%BigInt(q)===0n&&pow(2n,o/BigInt(q),p)===1n)o/=BigInt(q);if(pow(BigInt(-k),o,p)!==1n)continue;pass++;let old=[...A],p0=p&mask;if(c<(A.get(p0)??Infinity))A.set(p0,c);for(let [s,b] of old)if(b*c<=M){let v=s*p&mask;if(b*c<(A.get(v)??Infinity))A.set(v,b*c)}}let result=[...A];cache.set(j,result);return result}
 let max=0,peak=0,total=0,starts=[];for(let h=1;h<H;h++){
  let bmask=(1n<<BigInt(h+1))-1n,S=new Map(menu(h).filter(([s,c])=>(s&bmask)===1n));if(S.size)total++;let init=S.size;peak=Math.max(peak,init);
  for(let j=h+1;j<T&&S.size;j++){let Tm=new Map,bmask=(1n<<BigInt(j+1))-1n;for(let [s,b] of S)for(let [p,c] of [[1n,1],...menu(j)])if(b*c<=M){let v=s*p&mask;if((v&bmask)===1n&&b*c<(Tm.get(v)??Infinity))Tm.set(v,b*c)}S=Tm;peak=Math.max(peak,S.size);if(!S.size){max=Math.max(max,j-h);starts.push([h,init,j-h])}}
  if(S.size)throw Error('survivor '+[k,h,peak,checks]);}
 return {k,M,H,T,max,peak,initialHeights:total,checks,pass,starts};
}
let D=0;while(3**(D+1)<=M)D++;return K.map((k,i)=>low(k,(D+1)*Gs[i]+D*(Math.ceil(Math.log2(k))+2)+Math.floor(Math.log2(M))+1));
})();
console.log(lowResult);
```

Both exact blocks were executed. High all-carry erosion starts with all 120*C positive incoming states and ends empty at each stated G. The low stage certifies the nonlinear branch that the general high theorem alone cannot control. Together they exclude all actual odd indices <=1023. The five prime witnesses are still outstanding.
