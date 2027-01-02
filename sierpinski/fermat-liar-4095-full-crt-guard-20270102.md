# Fermat-liar index through 4095, full mixed-modulus guard

**Theorem.** For k=21181,22699,24737,55459,67607, n≥904, N=k·2^n+1 coprime to all primes ≤4095 and to 65537, if N is composite its Fermat-liar subgroup has index at least 4097. Hence ≥4096/4097 (>99.975%) of its units fail the Fermat test. This is a conditional-on-compositeness rejection bound, not prime occurrence or a proof that 78557 is the least Sierpiński number.

The [prior all-budget high carry proof](https://github.com/eliottcassidy2000/each-problem/commit/e90caa4737cf699c64f12a59a038ed50d34069a0) reduces an odd index ≤M to squarefree factors 1+d2^j, odd d>1, local cost d/gcd(d,k), total product ≤M. Its exact erosion values G=(34,17,39,30,20) hold for every fixed index budget. At M=4095, D=floor(log_3 M)=7 and the general cutoff H=(D+1)G+D(ceil(log_2 k)+2)+floor(log_2 M)+1 gives (403,267,443,378,305). For a composite factorization with minimal height h, N>2^(2h), N<2^(n+17); hence n≥904 gives n−h>443. The high regime h≥H is excluded by that theorem. All excluded d=1 or repeated factors are handled by the preceding sieve reduction; the high proof is unchanged.

The low regime is now covered by the [full CRT guard tag compiler](https://github.com/eliottcassidy2000/each-problem/commit/6047c852a5452fd4276d9530a12d99188bcded78), with M=4095. For each candidate use its actual base-2 order o when prime, keep the congruence n mod gcd(o,L), L=2^12·9·5·7, then enforce exact CRT compatibility and a completion in the guard wheel. Multiply all prospective factors modulo 2^512, check the low product bits and exact cost, and retain least cost only on identical residue and congruence. True factors remain in the overinclusive menu, true prefixes retain their actual exponent, and n≥904 makes the full modulus legitimate. All nonempty starts extinguish, so both height regimes are excluded.

|k|H|literal candidate checks|order tests pass|guard veto|low initial heights|peak|maximum further levels|
|---:|---:|---:|---:|---:|---:|---:|---:|
|21181|403|3259818|24981|22342|5|13|10|
|22699|267|1089270|12790|11455|1|26|4|
|24737|443|3555890|25325|22790|2|19|10|
|55459|378|3037489|24208|19757|3|25|7|
|67607|305|1244880|13280|11989|0|0|0|

12,187,347 candidate checks; 88,333 of 100,584 order-test-passing candidates vetoed by the coherent tag and guard. Just 11 nonempty starts; all dead within 10 additional levels. Despite doubling the budget, 67607 still has no viable low initial state. The earlier tag audit checked 168,066 literal powers and 100,000 CRT pairs. No direct positive prime witness has been obtained.

```js
const K=[21181,22699,24737,55459,67607],Gs=[34,17,39,30,20],M=4095,T=512,tagBits=12,shift=29n,tagMask=(1n<<shift)-1n;
function gcd(a,b){return b?gcd(b,a%b):a}
function divisors(N){let d=[];for(let i=1;i*i<=N;i++)if(N%i===0){d.push(i);if(i*i<N)d.push(N/i)}return d}
function candidates(k,M){let a=new Set;for(let g of divisors(k))for(let f=1;f<=M;f+=2){let d=g*f;if(d>1&&d/gcd(d,k)<=M)a.add(d)}return [...a]}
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
const phase=Array.from({length:T},()=>[]);for(let p of primes){let x=1;for(let j=0;j<T;j++){phase[j].push(x);x=x*2%p}}
function low(k,H){let {ok,used,count}=guard(k),veto=0;let ds=candidates(k,M).map(d=>({d,c:d/gcd(d,k),f:[2,...fac(d)]})),mask=(1n<<BigInt(T))-1n,cache=new Map,checks=0,pass=0,tagPass=0;
 function menu(j){if(cache.has(j))return cache.get(j);let A=new Map;for(let {d,c,f} of ds){checks++;if(primes.some((q,i)=>(d*phase[j][i]+1)%q===0))continue;let p=(BigInt(d)<<BigInt(j))+1n;if(p<=BigInt(M))continue;let o=p-1n;if(pow(2n,o,p)!==1n)continue;for(let q of f)while(o%BigInt(q)===0n&&pow(2n,o/BigInt(q),p)===1n)o/=BigInt(q);if(pow(BigInt(-k),o,p)!==1n)continue;pass++;let t=tag(k,o,p);if(!t)continue;if(!ok(t)){veto++;continue}tagPass++;let old=[...A],p0=p&mask;put(A,p0,t,c);for(let [key,b] of old)if(b*c<=M){let [s,u]=dec(key),v=merge(t,u);if(v&&ok(v))put(A,s*p&mask,v,b*c)}}let result=[...A].map(([key,c])=>[...dec(key),c]);cache.set(j,result);return result}
 let max=0,peak=0,total=0,starts=[];for(let h=1;h<H;h++){
  let bmask=(1n<<BigInt(h+1))-1n,S=new Map;for(let [p,t,c] of menu(h))if((p&bmask)===1n)put(S,p,t,c);
  if(S.size)total++;let init=S.size;peak=Math.max(peak,init);
  for(let j=h+1;j<T&&S.size;j++){let Tm=new Map,bmask=(1n<<BigInt(j+1))-1n;for(let [key,b] of S){let [s,u]=dec(key);for(let [p,t,c] of [[1n,one,1],...menu(j)])if(b*c<=M){let v=s*p&mask,z=merge(u,t);if(z&&ok(z)&&(v&bmask)===1n)put(Tm,v,z,b*c)}}S=Tm;peak=Math.max(peak,S.size);if(!S.size){max=Math.max(max,j-h);starts.push([h,init,j-h])}}
  if(S.size)throw Error('survivor '+[k,h,peak,checks]);}
 return {k,M,H,T,tagBits,max,peak,initialHeights:total,checks,pass,tagPass,starts,veto,used,count};
}
let D=0;while(3**(D+1)<=M)D++;console.log(K.map((k,i)=>low(k,(D+1)*Gs[i]+D*(Math.ceil(Math.log2(k))+2)+Math.floor(Math.log2(M))+1)));
```
Exact output:
```json
[
  {
    "k": 21181,
    "M": 4095,
    "H": 403,
    "T": 512,
    "tagBits": 12,
    "max": 10,
    "peak": 13,
    "initialHeights": 5,
    "checks": 3259818,
    "pass": 24981,
    "tagPass": 2639,
    "starts": [
      [
        1,
        13,
        10
      ],
      [
        3,
        5,
        2
      ],
      [
        4,
        2,
        3
      ],
      [
        5,
        2,
        2
      ],
      [
        10,
        1,
        1
      ]
    ],
    "veto": 22342,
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
    "count": 41472
  },
  {
    "k": 22699,
    "M": 4095,
    "H": 267,
    "T": 512,
    "tagBits": 12,
    "max": 4,
    "peak": 26,
    "initialHeights": 1,
    "checks": 1089270,
    "pass": 12790,
    "tagPass": 1335,
    "starts": [
      [
        1,
        26,
        4
      ]
    ],
    "veto": 11455,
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
      ]
    ],
    "count": 14336
  },
  {
    "k": 24737,
    "M": 4095,
    "H": 443,
    "T": 512,
    "tagBits": 12,
    "max": 10,
    "peak": 19,
    "initialHeights": 2,
    "checks": 3555890,
    "pass": 25325,
    "tagPass": 2535,
    "starts": [
      [
        1,
        9,
        10
      ],
      [
        3,
        19,
        5
      ]
    ],
    "veto": 22790,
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
      ]
    ],
    "count": 32256
  },
  {
    "k": 55459,
    "M": 4095,
    "H": 378,
    "T": 512,
    "tagBits": 12,
    "max": 7,
    "peak": 25,
    "initialHeights": 3,
    "checks": 3037489,
    "pass": 24208,
    "tagPass": 4451,
    "starts": [
      [
        1,
        25,
        7
      ],
      [
        2,
        6,
        2
      ],
      [
        5,
        3,
        2
      ]
    ],
    "veto": 19757,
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
      ]
    ],
    "count": 41984
  },
  {
    "k": 67607,
    "M": 4095,
    "H": 305,
    "T": 512,
    "tagBits": 12,
    "max": 0,
    "peak": 0,
    "initialHeights": 0,
    "checks": 1244880,
    "pass": 13280,
    "tagPass": 1291,
    "starts": [],
    "veto": 11989,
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
    "count": 10240
  }
]
```
