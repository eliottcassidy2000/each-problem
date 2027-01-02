# Guarded common-dyadic carry certificate (2 January 2027)

## Scope

This refines the low-carry computation of [the index-2047 certificate](https://github.com/eliottcassidy2000/each-problem/commit/682ea510e82efa07d423c290acb5de620e590522). It does **not** increase the index threshold, establish prime occurrence, or prove minimality of 78557. It answers Cauchy's question about retaining the guard veto before entering the low carry search.

## Exact wheel projection

Put L=2^12·3²·5·7=1,290,240. For each k and each prime q≤2047 or q=65537, compute the exact order o=ord_q(2) and the residue r solving k2^r=-1 modulo q, if it exists. Ignore q=2 and q|k, and retain a guard when o|L. A candidate exponent surviving the small-prime sieve lies in the periodic set W_k={n mod L: n≠r mod o for every retained guard}. The dyadic tag (b,t), 0≤b≤12, is viable iff W_k contains a residue equal to t modulo 2^b. Consequently every true factorization surviving the original sieve retains viability after each common-tag merge. In particular, a nonviable tag can be discarded even when its carry is viable. This is an existential projection, not an assumption of independence of guards.

The guard table is constructed by literal sieving of L phases, projecting onto 2^12, then taking OR of the two children of each less precise tag. Tags are obtained from actual factor orders by the signed discrete-log procedure in the preceding certificate. All prime factors of a hypothetical accepted composite still occur in the prior overinclusive menu; hence the additional veto cannot remove any genuine solution.

## Independent replay

| k | surviving wheel phases | viable full dyadic tags | menu order tests passed | vetoed by guard | low initial heights | peak state count | maximum further steps |
|---:|---:|---:|---:|---:|---:|---:|---:|
|21181|41472|512|12158|10313|5|21|10|
|22699|14336|512|6217|5252|1|29|9|
|24737|32256|512|12369|10519|2|69|7|
|55459|41984|1024|11771|8553|5|98|11|
|67607|10240|512|6513|5528|1|1|1|

The preceding unguarded computation had 33 initial heights total and peaks 72,29,151,98,14. The wheel leaves 14 and peaks 21,29,69,98,1, eliminating 40,165 of 49,028 menu cases at the order-test stage. In the 67607 lane only height 7 remains and it dies at the next step. The high-carry proof is unaffected. This same-budget replay certifies exactly the previous index threshold, with a smaller low search.

The next improvement is a coherent CRT tag modulo gcd(ord_p(2),L), not just its 2-part. This can keep the same small guard wheel while retaining odd clock correlations. The projection result alone says nothing about primes at unbounded exponents.

### Literal executable replay (JavaScript)

```js
const K=[21181,22699,24737,55459,67607],Gs=[34,17,39,30,20],M=2047,T=512,tagBits=12,shift=13n,tagMask=(1n<<shift)-1n;
function gcd(a,b){return b?gcd(b,a%b):a}
function divisors(N){let d=[];for(let i=1;i*i<=N;i++)if(N%i===0){d.push(i);if(i*i<N)d.push(N/i)}return d}
function candidates(k,M){let a=new Set;for(let g of divisors(k))for(let f=1;f<=M;f+=2){let d=g*f;if(d>1&&d/gcd(d,k)<=M)a.add(d)}return [...a]}
function fac(n){let a=[];for(let i=2;i*i<=n;i++)if(n%i===0){a.push(i);while(n%i===0)n/=i}if(n>1)a.push(n);return a}
function pow(a,n,p){a=(a%p+p)%p;let b=1n;while(n){if(n&1n)b=b*a%p;a=a*a%p;n>>=1n}return b}
function tag(k,o,p){let s=0;while((o&1n)===0n){o>>=1n;s++}if(!s)return 1;let G=[pow(2n,o,p)],Z=[pow(BigInt(-k),o,p)];
 for(let j=1;j<s;j++){G.push(G[j-1]*G[j-1]%p);Z.push(Z[j-1]*Z[j-1]%p)}if(G[s-1]!==p-1n)return 0;let bits=[],r=0,b=Math.min(s,tagBits);
 for(let i=0;i<b;i++){let j=s-1-i,z=Z[j];for(let t of bits)z=z*G[j+t]%p;if(z===p-1n){bits.push(i);r+=2**i}else if(z!==1n)return 0}return 2**b+r}
function merge(a,b){let m=2**Math.floor(Math.log2(Math.min(a,b)));return ((a^b)&(m-1))===0?Math.max(a,b):0}
function enc(p,t){return (p<<shift)|BigInt(t)}
function dec(v){return [v>>shift,Number(v&tagMask)]}
function put(A,p,t,c){let key=enc(p,t);if(c<(A.get(key)??Infinity))A.set(key,c)}
const primes=[];for(let p=2;p<=M;p++)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);
const phase=Array.from({length:T},()=>[]);for(let p of primes){let x=1;for(let j=0;j<T;j++){phase[j].push(x);x=x*2%p}}
const L=4096*9*5*7; function guard(k){let a=new Uint8Array(L).fill(1),used=[];for(let p of [...primes,65537]){if(p===2||k%p===0)continue; let x=1,ord=0,r=-1;do{if((k*x+1)%p===0)r=ord;x=x*2%p;ord++}while(x!==1);if(r>=0&&L%ord===0){used.push([p,ord,r]);for(let n=r;n<L;n+=ord)a[n]=0;}}let ok=new Uint8Array(8192),count=0;for(let n=0;n<L;n++)if(a[n]){count++;ok[4096+n%4096]=1}for(let i=4095;i>=1;i--){let m=2**Math.floor(Math.log2(i));ok[i]=ok[i+m]||ok[i+2*m]}return {ok,used,count}};
function low(k,H){let {ok,used,count}=guard(k),veto=0;let ds=candidates(k,M).map(d=>({d,c:d/gcd(d,k),f:[2,...fac(d)]})),mask=(1n<<BigInt(T))-1n,cache=new Map,checks=0,pass=0,tagPass=0;
 function menu(j){if(cache.has(j))return cache.get(j);let A=new Map;for(let {d,c,f} of ds){checks++;if(primes.some((q,i)=>(d*phase[j][i]+1)%q===0))continue;let p=(BigInt(d)<<BigInt(j))+1n;if(p<=BigInt(M))continue;let o=p-1n;if(pow(2n,o,p)!==1n)continue;for(let q of f)while(o%BigInt(q)===0n&&pow(2n,o/BigInt(q),p)===1n)o/=BigInt(q);if(pow(BigInt(-k),o,p)!==1n)continue;pass++;let t=tag(k,o,p);if(!t)continue;if(!ok[t]){veto++;continue}tagPass++;let old=[...A],p0=p&mask;put(A,p0,t,c);for(let [key,b] of old)if(b*c<=M){let [s,u]=dec(key),v=merge(t,u);if(v&&ok[v])put(A,s*p&mask,v,b*c)}}let result=[...A].map(([key,c])=>[...dec(key),c]);cache.set(j,result);return result}
 let max=0,peak=0,total=0,starts=[];for(let h=1;h<H;h++){
  let bmask=(1n<<BigInt(h+1))-1n,S=new Map;for(let [p,t,c] of menu(h))if((p&bmask)===1n)put(S,p,t,c);
  if(S.size)total++;let init=S.size;peak=Math.max(peak,init);
  for(let j=h+1;j<T&&S.size;j++){let Tm=new Map,bmask=(1n<<BigInt(j+1))-1n;for(let [key,b] of S){let [s,u]=dec(key);for(let [p,t,c] of [[1n,1,1],...menu(j)])if(b*c<=M){let v=s*p&mask,z=merge(u,t);if(z&&ok[z]&&(v&bmask)===1n)put(Tm,v,z,b*c)}}S=Tm;peak=Math.max(peak,S.size);if(!S.size){max=Math.max(max,j-h);starts.push([h,init,j-h])}}
  if(S.size)throw Error('survivor '+[k,h,peak,checks]);}
 return {k,M,H,T,tagBits,max,peak,initialHeights:total,checks,pass,tagPass,starts,veto,used,count,allowedFullTags:ok.slice(4096).reduce((a,b)=>a+b,0)};
}
let D=0;while(3**(D+1)<=M)D++;console.log(K.map((k,i)=>low(k,(D+1)*Gs[i]+D*(Math.ceil(Math.log2(k))+2)+Math.floor(Math.log2(M))+1))));
```

Exact outputs:
```json
[
  {
    "k": 21181,
    "M": 2047,
    "H": 351,
    "T": 512,
    "tagBits": 12,
    "max": 10,
    "peak": 21,
    "initialHeights": 5,
    "checks": 1419250,
    "pass": 12158,
    "tagPass": 1845,
    "starts": [
      [
        1,
        21,
        10
      ],
      [
        2,
        8,
        5
      ],
      [
        3,
        3,
        7
      ],
      [
        5,
        3,
        6
      ],
      [
        8,
        1,
        3
      ]
    ],
    "veto": 10313,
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
      ]
    ],
    "count": 41472,
    "allowedFullTags": 512
  },
  {
    "k": 22699,
    "M": 2047,
    "H": 232,
    "T": 512,
    "tagBits": 12,
    "max": 9,
    "peak": 29,
    "initialHeights": 1,
    "checks": 472857,
    "pass": 6217,
    "tagPass": 965,
    "starts": [
      [
        1,
        29,
        9
      ]
    ],
    "veto": 5252,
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
      ]
    ],
    "count": 14336,
    "allowedFullTags": 512
  },
  {
    "k": 24737,
    "M": 2047,
    "H": 386,
    "T": 512,
    "tagBits": 12,
    "max": 7,
    "peak": 69,
    "initialHeights": 2,
    "checks": 1548855,
    "pass": 12369,
    "tagPass": 1850,
    "starts": [
      [
        1,
        69,
        5
      ],
      [
        3,
        20,
        7
      ]
    ],
    "veto": 10519,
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
      ]
    ],
    "count": 32256,
    "allowedFullTags": 512
  },
  {
    "k": 55459,
    "M": 2047,
    "H": 329,
    "T": 512,
    "tagBits": 12,
    "max": 11,
    "peak": 98,
    "initialHeights": 5,
    "checks": 1320856,
    "pass": 11771,
    "tagPass": 3218,
    "starts": [
      [
        1,
        98,
        11
      ],
      [
        2,
        9,
        1
      ],
      [
        3,
        7,
        4
      ],
      [
        5,
        1,
        1
      ],
      [
        8,
        1,
        1
      ]
    ],
    "veto": 8553,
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
      ]
    ],
    "count": 41984,
    "allowedFullTags": 1024
  },
  {
    "k": 67607,
    "M": 2047,
    "H": 265,
    "T": 512,
    "tagBits": 12,
    "max": 1,
    "peak": 1,
    "initialHeights": 1,
    "checks": 540408,
    "pass": 6513,
    "tagPass": 985,
    "starts": [
      [
        7,
        1,
        1
      ]
    ],
    "veto": 5528,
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
      ]
    ],
    "count": 10240,
    "allowedFullTags": 512
  }
]
```
