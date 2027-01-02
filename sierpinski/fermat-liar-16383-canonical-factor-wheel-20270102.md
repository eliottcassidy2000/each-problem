# Fermat-liar index through 16383 with canonical factor-side sieve

**Theorem.** For k=21181,22699,24737,55459,67607, n≥1020, if N=k2^n+1 is coprime to primes≤16383 and 65537 and is composite, then the index of its Fermat-liar subgroup is at least 16385. Thus ≥16384/16385 (>99.9938%) of its units reject a Fermat test. This is not a prime occurrence theorem.

The [general high-case proof](https://github.com/eliottcassidy2000/each-problem/commit/e90caa4737cf699c64f12a59a038ed50d34069a0) applies as before with M=16383. D=floor(log_3 M)=8, erosion G=(34,17,39,30,20), high cutoffs H=(456,303,501,428,346). Since N>2^(2h) for minimum factor height h and N<2^(n+17), n≥1020 guarantees n−h>501. The prior theorem excludes all h≥H_k, and excludes repeated factors and d=1 under the same sieve assumptions. Every remaining hypothesized odd index≤M imposes a product of costs d/gcd(d,k)≤M over distinct factors 1+d2^j, odd d>1.

## Stronger factor-side preprocessing

This uses the canonical chart suggested after [the 8191 full-CRT proof](https://github.com/eliottcassidy2000/each-problem/commit/09b7aa4d54f94d4a6d9bd60d9f085c3a0316d2fb) and independently implemented in [Cauchy's wheel proof](https://github.com/eliottcassidy2000/each-problem/commit/05bf4b63f643f175fd546d934187bd34a73c44ed). Write g=gcd(d,k), f=d/g, so g|k, f odd≤M, gcd(f,k/g)=1. These parameters are unique. For an odd sieve prime q∤g, veto residue R_j=−(g2^j)^(-1) mod q, then update R_(j+1)=(R_j+q(R_j mod2))/2. Mark odd f congruent to R_j in stride 2q. No duplicate d or large candidate construction is needed before this sieve.

Use every odd prime ≤262144 as a factor primality presieve (not as a coprimality assumption on N). A true prime candidate p divisible by a sieve prime q must be p=q; preserve that equality explicitly (it can only occur at j≤18). Thus every actual eligible prime survives this enlarged filter, even if p is between M and 262144. The guard on N itself still uses ONLY primes≤M plus 65537. All subsequent order-membership, full CRT tag, exact wheel completion, product residue mod 2^640 and cost steps follow the earlier proof. Menu calls are consecutive when uncached (asserted). This separates the cheap necessary filter for a candidate prime factor from assumptions on the original N.

## Exact replay

|k|H|raw candidate slots|order passes|CRT/guard vetoes|low starts|peak|maximum further levels|
|---:|---:|---:|---:|---:|---:|---:|---:|
|21181|456|14761565|100692|90370|6|28|7|
|22699|303|4947666|52574|47139|4|106|6|
|24737|501|16091500|102306|92234|2|66|10|
|55459|428|13761783|97174|79475|7|143|13|
|67607|346|5652135|54553|49351|3|5|7|

55,214,649 raw candidate slots, 407,299 order passes, 358,569 CRT/guard vetoes. All 22 low initial heights extinguish, at most 13 further levels; peak 143. The raw count is the complete presieve menu volume, not the number of expensive modular power tests. The enlarged budget doubles the preceding index threshold. In particular an actual prime of any N is still not established; the public search frontier is far larger than these finite arithmetic-control exponents. All five required prime witnesses remain open.

Standalone replay:

```js
const K=[21181,22699,24737,55459,67607],Gs=[34,17,39,30,20],M=16383,T=640,tagBits=12,shift=29n,tagMask=(1n<<shift)-1n;
function gcd(a,b){return b?gcd(b,a%b):a}
function divisors(N){let d=[];for(let i=1;i*i<=N;i++)if(N%i===0){d.push(i);if(i*i<N)d.push(N/i)}return d}
function candidates(k,M){let a=[];for(let g of divisors(k))for(let f=1;f<=M;f+=2){let d=g*f;if(d>1&&gcd(f,k/g)===1)a.push(d)}return a}
function fac(n){let a=[];for(let i=2;i*i<=n;i++)if(n%i===0){a.push(i);while(n%i===0)n/=i}if(n>1)a.push(n);return a}
function pow(a,n,p){a=(a%p+p)%p;let b=1n;while(n){if(n&1n)b=b*a%p;a=a*a%p;n>>=1n}return b}
function dyadicTag(k,o,p){let s=0;while((o&1n)===0n){o>>=1n;s++}if(!s)return 1;let G=[pow(2n,o,p)],Z=[pow(BigInt(-k),o,p)];
 for(let j=1;j<s;j++){G.push(G[j-1]*G[j-1]%p);Z.push(Z[j-1]*Z[j-1]%p)}if(G[s-1]!==p-1n)return 0;let bits=[],r=0,b=Math.min(s,tagBits);
 for(let i=0;i<b;i++){let j=s-1-i,z=Z[j];for(let t of bits)z=z*G[j+t]%p;if(z===p-1n){bits.push(i);r+=2**i}else if(z!==1n)return 0}return 2**b+r}
const L=4096*9*5*7,R=1<<21,mods=divisors(L).sort((a,b)=>a-b),idx=new Map(mods.map((m,i)=>[m,i])),one=R;
function encodeTag(m,r){return (idx.get(m)+1)*R+r}
function decodeTag(t){return [mods[Math.floor(t/R)-1],t%R]}
function inverse(a,m){let x=0,y=1,n=m;while(a){let q=Math.floor(n/a);[n,a]=[a,n%a];[x,y]=[y,x-q*y]}return (x%m+m)%m}
function merge(a,b){let [m,r]=decodeTag(a),[n,s]=decodeTag(b),d=gcd(m,n);if((s-r)%d!==0)return 0;let N=n/d;if(N===1)return a;let v=((s-r)/d*inverse(m/d%N,N)%N+N)%N;return encodeTag(m*N,r+m*v)}
function tag(k,o,p){let t=dyadicTag(k,o,p);if(!t)return 0;let m=2**Math.floor(Math.log2(t)),a=encodeTag(m,t-m);for(let q of [9,5,7]){let d=gcd(Number(o%BigInt(q)),q);if(d===1)continue;let g=pow(2n,o/BigInt(d),p),z=pow(BigInt(-k),o/BigInt(d),p),r=0;while(z!==1n&&r<d){z=z*g%p;r++}if(r===d)return 0;a=merge(a,encodeTag(d,r));if(!a)return 0}return a}
function guard(k){let a=new Uint8Array(L).fill(1),used=[];for(let p of [...primes,65537]){if(p===2||k%p===0)continue;let x=1,ord=0,r=-1;do{if((k*x+1)%p===0)r=ord;x=x*2%p;ord++}while(x!==1);if(r>=0&&L%ord===0){used.push([p,ord,r]);for(let n=r;n<L;n+=ord)a[n]=0;}}let allowed=[];for(let n=0;n<L;n++)if(a[n])allowed.push(n);let tables=mods.map(m=>{let b=new Uint8Array(m);for(let n of allowed)b[n%m]=1;return b});return {ok:t=>tables[Math.floor(t/R)-1][t%R],used,count:allowed.length};}
function enc(p,t){return (p<<shift)|BigInt(t)}
function dec(v){return [v>>shift,Number(v&tagMask)]}
function put(A,p,t,c){let key=enc(p,t);if(c<(A.get(key)??Infinity))A.set(key,c)}
const primes=[];for(let p=2;p<=M;p++)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);
const B=262144,sievePrimes=[],composite=new Uint8Array(B+1);for(let q=2;q<=B;q++)if(!composite[q]){if(q>2)sievePrimes.push(q);if(q*q<=B)for(let x=q*q;x<=B;x+=q)composite[x]=1}
function low(k,H){let {ok,used,count}=guard(k),veto=0;let ds=candidates(k,M).map(d=>({d,c:d/gcd(d,k),f:[2,...fac(d)]})),mask=(1n<<BigInt(T))-1n,dsmap=new Map(ds.map(x=>[x.d,x])),clock=divisors(k).map(g=>({g,fs:Array.from({length:(M+1)/2},(_,i)=>2*i+1).filter(f=>g*f>1&&gcd(f,k/g)===1),r:Int32Array.from(sievePrimes,q=>g%q===0?-1:(q-inverse(g%q,q))%q)})),last=0,cache=new Map,checks=0,pass=0,tagPass=0;
 function menu(j){if(cache.has(j))return cache.get(j);let A=new Map,alive=[];checks+=ds.length;if(j!==last+1)throw Error("nonconsecutive menu");last=j;for(let {g,fs,r} of clock){let banned=new Uint8Array(M+1);for(let i=0;i<sievePrimes.length;i++){if(r[i]<0)continue;let q=sievePrimes[i],a=(r[i]+q*(r[i]&1))/2;r[i]=a;if(a%2===0)a+=q;for(let f=a;f<=M;f+=2*q){if(j<=18&&g*f*(2**j)+1===q)continue;banned[f]=1;}}for(let f of fs)if(!banned[f])alive.push(g*f)}for(let d of alive){let {c,f}=dsmap.get(d);let p=(BigInt(d)<<BigInt(j))+1n;if(p<=BigInt(M))continue;let o=p-1n;if(pow(2n,o,p)!==1n)continue;for(let q of f)while(o%BigInt(q)===0n&&pow(2n,o/BigInt(q),p)===1n)o/=BigInt(q);if(pow(BigInt(-k),o,p)!==1n)continue;pass++;let t=tag(k,o,p);if(!t)continue;if(!ok(t)){veto++;continue}tagPass++;let old=[...A],p0=p&mask;put(A,p0,t,c);for(let [key,b] of old)if(b*c<=M){let [s,u]=dec(key),v=merge(t,u);if(v&&ok(v))put(A,s*p&mask,v,b*c)}}let result=[...A].map(([key,c])=>[...dec(key),c]);cache.set(j,result);return result}
 let max=0,peak=0,total=0,starts=[];for(let h=1;h<H;h++){
  let bmask=(1n<<BigInt(h+1))-1n,S=new Map;for(let [p,t,c] of menu(h))if((p&bmask)===1n)put(S,p,t,c);
  if(S.size)total++;let init=S.size;peak=Math.max(peak,init);
  for(let j=h+1;j<T&&S.size;j++){let Tm=new Map,bmask=(1n<<BigInt(j+1))-1n;for(let [key,b] of S){let [s,u]=dec(key);for(let [p,t,c] of [[1n,one,1],...menu(j)])if(b*c<=M){let v=s*p&mask,z=merge(u,t);if(z&&ok(z)&&(v&bmask)===1n)put(Tm,v,z,b*c)}}S=Tm;peak=Math.max(peak,S.size);if(!S.size){max=Math.max(max,j-h);starts.push([h,init,j-h])}}
  if(S.size)throw Error('survivor '+[k,h,peak,checks]);}
 return {k,M,H,T,tagBits,max,peak,initialHeights:total,checks,pass,tagPass,starts,veto,used,count};
}
let D=0;while(3**(D+1)<=M)D++;console.log(K.map((k,i)=>{let r=low(k,(D+1)*Gs[i]+D*(Math.ceil(Math.log2(k))+2)+Math.floor(Math.log2(M))+1);return r}));
```

Exact results:
```json
[
  {
    "k": 21181,
    "M": 16383,
    "H": 456,
    "T": 640,
    "tagBits": 12,
    "max": 7,
    "peak": 28,
    "initialHeights": 6,
    "checks": 14761565,
    "pass": 100692,
    "tagPass": 10322,
    "starts": [
      [
        1,
        7,
        4
      ],
      [
        2,
        14,
        7
      ],
      [
        3,
        28,
        6
      ],
      [
        4,
        11,
        4
      ],
      [
        5,
        14,
        4
      ],
      [
        10,
        1,
        1
      ]
    ],
    "veto": 90370,
    "used": [
      [
        3,
        2,
        1
      ],
      [
        5,
        4,
        2
      ],
      [
        7,
        3,
        0
      ],
      [
        11,
        10,
        6
      ],
      [
        13,
        12,
        4
      ],
      [
        17,
        8,
        0
      ],
      [
        19,
        18,
        16
      ],
      [
        29,
        28,
        17
      ],
      [
        37,
        36,
        11
      ],
      [
        41,
        20,
        16
      ],
      [
        61,
        60,
        40
      ],
      [
        71,
        35,
        15
      ],
      [
        97,
        48,
        40
      ],
      [
        181,
        180,
        88
      ],
      [
        193,
        96,
        56
      ],
      [
        211,
        210,
        143
      ],
      [
        421,
        420,
        36
      ],
      [
        449,
        224,
        137
      ],
      [
        1009,
        504,
        501
      ],
      [
        7681,
        3840,
        25
      ],
      [
        13441,
        1680,
        1553
      ]
    ],
    "count": 41472
  },
  {
    "k": 22699,
    "M": 16383,
    "H": 303,
    "T": 640,
    "tagBits": 12,
    "max": 6,
    "peak": 106,
    "initialHeights": 4,
    "checks": 4947666,
    "pass": 52574,
    "tagPass": 5435,
    "starts": [
      [
        1,
        106,
        5
      ],
      [
        2,
        7,
        6
      ],
      [
        4,
        1,
        1
      ],
      [
        9,
        1,
        3
      ]
    ],
    "veto": 47139,
    "used": [
      [
        3,
        2,
        1
      ],
      [
        5,
        4,
        0
      ],
      [
        7,
        3,
        2
      ],
      [
        11,
        10,
        6
      ],
      [
        13,
        12,
        6
      ],
      [
        17,
        8,
        2
      ],
      [
        19,
        18,
        4
      ],
      [
        29,
        28,
        25
      ],
      [
        37,
        36,
        1
      ],
      [
        61,
        60,
        41
      ],
      [
        73,
        9,
        7
      ],
      [
        97,
        48,
        24
      ],
      [
        109,
        36,
        2
      ],
      [
        113,
        28,
        17
      ],
      [
        181,
        180,
        63
      ],
      [
        193,
        96,
        37
      ],
      [
        211,
        210,
        111
      ],
      [
        421,
        420,
        196
      ],
      [
        449,
        224,
        125
      ],
      [
        769,
        384,
        25
      ],
      [
        1009,
        504,
        371
      ],
      [
        2017,
        336,
        159
      ],
      [
        2521,
        1260,
        1244
      ],
      [
        3361,
        168,
        52
      ],
      [
        12289,
        6144,
        2110
      ]
    ],
    "count": 14280
  },
  {
    "k": 24737,
    "M": 16383,
    "H": 501,
    "T": 640,
    "tagBits": 12,
    "max": 10,
    "peak": 66,
    "initialHeights": 2,
    "checks": 16091500,
    "pass": 102306,
    "tagPass": 10072,
    "starts": [
      [
        1,
        44,
        10
      ],
      [
        3,
        66,
        7
      ]
    ],
    "veto": 92234,
    "used": [
      [
        3,
        2,
        0
      ],
      [
        5,
        4,
        1
      ],
      [
        7,
        3,
        0
      ],
      [
        11,
        10,
        9
      ],
      [
        13,
        12,
        11
      ],
      [
        17,
        8,
        3
      ],
      [
        19,
        18,
        0
      ],
      [
        31,
        5,
        0
      ],
      [
        37,
        36,
        32
      ],
      [
        61,
        60,
        25
      ],
      [
        97,
        48,
        23
      ],
      [
        181,
        180,
        146
      ],
      [
        211,
        210,
        50
      ],
      [
        421,
        420,
        149
      ],
      [
        769,
        384,
        236
      ],
      [
        2521,
        1260,
        619
      ],
      [
        2689,
        224,
        202
      ],
      [
        7681,
        3840,
        357
      ],
      [
        12289,
        6144,
        665
      ]
    ],
    "count": 32256
  },
  {
    "k": 55459,
    "M": 16383,
    "H": 428,
    "T": 640,
    "tagBits": 12,
    "max": 13,
    "peak": 143,
    "initialHeights": 7,
    "checks": 13761783,
    "pass": 97174,
    "tagPass": 17699,
    "starts": [
      [
        1,
        143,
        13
      ],
      [
        2,
        38,
        7
      ],
      [
        3,
        1,
        1
      ],
      [
        4,
        1,
        1
      ],
      [
        5,
        6,
        2
      ],
      [
        6,
        1,
        1
      ],
      [
        7,
        1,
        3
      ]
    ],
    "veto": 79475,
    "used": [
      [
        3,
        2,
        1
      ],
      [
        5,
        4,
        0
      ],
      [
        7,
        3,
        2
      ],
      [
        11,
        10,
        2
      ],
      [
        13,
        12,
        6
      ],
      [
        19,
        18,
        17
      ],
      [
        29,
        28,
        17
      ],
      [
        37,
        36,
        34
      ],
      [
        43,
        14,
        2
      ],
      [
        61,
        60,
        7
      ],
      [
        97,
        48,
        31
      ],
      [
        181,
        180,
        10
      ],
      [
        211,
        210,
        10
      ],
      [
        421,
        420,
        306
      ],
      [
        433,
        72,
        59
      ],
      [
        641,
        64,
        47
      ],
      [
        769,
        384,
        277
      ],
      [
        1009,
        504,
        388
      ],
      [
        2521,
        1260,
        710
      ],
      [
        3457,
        576,
        560
      ],
      [
        10753,
        1792,
        1145
      ]
    ],
    "count": 41984
  },
  {
    "k": 67607,
    "M": 16383,
    "H": 346,
    "T": 640,
    "tagBits": 12,
    "max": 7,
    "peak": 5,
    "initialHeights": 3,
    "checks": 5652135,
    "pass": 54553,
    "tagPass": 5202,
    "starts": [
      [
        1,
        5,
        4
      ],
      [
        5,
        1,
        2
      ],
      [
        7,
        2,
        7
      ]
    ],
    "veto": 49351,
    "used": [
      [
        3,
        2,
        0
      ],
      [
        5,
        4,
        1
      ],
      [
        11,
        10,
        5
      ],
      [
        13,
        12,
        7
      ],
      [
        17,
        8,
        7
      ],
      [
        19,
        18,
        11
      ],
      [
        29,
        28,
        11
      ],
      [
        31,
        5,
        3
      ],
      [
        37,
        36,
        15
      ],
      [
        41,
        20,
        19
      ],
      [
        43,
        14,
        9
      ],
      [
        61,
        60,
        4
      ],
      [
        73,
        9,
        3
      ],
      [
        97,
        48,
        47
      ],
      [
        109,
        36,
        2
      ],
      [
        181,
        180,
        76
      ],
      [
        211,
        210,
        93
      ],
      [
        257,
        16,
        4
      ],
      [
        331,
        30,
        17
      ],
      [
        421,
        420,
        330
      ],
      [
        1009,
        504,
        250
      ],
      [
        2017,
        336,
        269
      ],
      [
        12289,
        6144,
        4851
      ],
      [
        15361,
        3840,
        1305
      ]
    ],
    "count": 10220
  }
]
```
