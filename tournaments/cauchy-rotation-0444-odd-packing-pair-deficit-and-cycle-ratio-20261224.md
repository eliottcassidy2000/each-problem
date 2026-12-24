# S65 transfer 444: the interval crossover really needs at least three packed cycles

Source [S65](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1). The archived IPR identity needs numerator p E(S)-m^4 (not (p-1)^4) after omitting the trivial Fourier mode. Its proposed monotonicity of interval/Paley simple odd cycle ratios is false.

## Exact result
At p19 the rooted simple cycle ratio Interval/Paley increases from length 5 to 7 but decreases from length 7 to 9 (144186/156240 > 5119524/5758290), and the Hamilton cycle ratio is greater than one. At p11 the corresponding ratio decreases 7 to 9 as well. The rooted triangle ratio equals one by regularity.

More strikingly, at 19 the interval tournament loses BOTH the single-odd-cycle term and the total disjoint-two-odd-cycle term of its odd-cycle independence polynomial. Exact counts:
- single cycles interval 126,443,605,257; Paley 130,965,270,477;
- unordered disjoint odd cycle pairs interval 122,111,579,294; Paley 123,659,531,220.
So at fugacity 2 the first two coefficients impose a combined deficit of 15,235,138,144. The actual H gap is +11,517,077,848. Consequently the total contribution of packings with AT LEAST THREE cycles is exactly +26,752,215,992. This establishes the packing-order mechanism more sharply than a claim that all alpha_k, k>=2 favor the interval. The pair gap splits: interval wins triangle pairs by 570 and (3,15) pairs by 1,990,940,726, but loses twelve of the sixteen length bins. There is no uniform length-bin dominance.

Earlier small-order replay: p7 pair counts 14 vs 7, p11 11110 vs 10879. The actual sign reverses by 19. At p11 the interval again wins some bins and loses others.

## Exact method
For every subset S, let C[S] be the number of odd simple directed cycles with exactly that support. Compute each via Held-Karp, rooted at its smallest label, and sum over the possible last vertices adjacent back to that root. For length l define Z_l(U)=sum_{S subset U, |S|=l} C[S], computed by a subset zeta transform. For l<=k the count of disjoint pairs of lengths l,k is sum_{|S|=k} C[S] Z_l(V minus S), divided by two exactly when l=k. Thus the complete pair bank is O(n² 2^n) operations after computing the cycle support counts, rather than enumerating pairs of cycles. All intermediate nonnegative integers in this replay were within exact integer range (cycle support/path counts and the reported disjoint pair counts at n<=19). Rooted cycle totals computed independently with a fixed-root path DP. Vertex transitivity implies total cycles of length k equal n/k times the rooted count.

```json
{
  "cycleCounts": [
    {
      "p": 7,
      "counts": [
        [
          3,
          6,
          6,
          1
        ],
        [
          4,
          16,
          12,
          1.3333333333333333
        ],
        [
          5,
          20,
          30,
          0.6666666666666666
        ],
        [
          6,
          24,
          30,
          0.8
        ],
        [
          7,
          17,
          24,
          0.7083333333333334
        ]
      ]
    },
    {
      "p": 11,
      "counts": [
        [
          3,
          15,
          15,
          1
        ],
        [
          4,
          80,
          60,
          1.3333333333333333
        ],
        [
          5,
          220,
          270,
          0.8148148148148148
        ],
        [
          6,
          672,
          870,
          0.7724137931034483
        ],
        [
          7,
          2163,
          2520,
          0.8583333333333333
        ],
        [
          8,
          4832,
          5400,
          0.8948148148148148
        ],
        [
          9,
          7650,
          9045,
          0.845771144278607
        ],
        [
          10,
          8720,
          9710,
          0.898043254376931
        ],
        [
          11,
          5109,
          5505,
          0.9280653950953679
        ]
      ]
    },
    {
      "p": 19,
      "counts": [
        [
          3,
          45,
          45,
          1
        ],
        [
          4,
          480,
          360,
          1.3333333333333333
        ],
        [
          5,
          2760,
          3060,
          0.9019607843137255
        ],
        [
          6,
          18144,
          22500,
          0.8064
        ],
        [
          7,
          144186,
          156240,
          0.9228494623655914
        ],
        [
          8,
          938304,
          989280,
          0.948471615720524
        ],
        [
          9,
          5119524,
          5758290,
          0.8890701927134618
        ],
        [
          10,
          26697760,
          30377880,
          0.878855272323151
        ],
        [
          11,
          129982490,
          144278838,
          0.9009116777056383
        ],
        [
          12,
          551302224,
          608457348,
          0.9060655209640102
        ],
        [
          13,
          2026172616,
          2244826584,
          0.902596499186861
        ],
        [
          14,
          6461770224,
          7094823750,
          0.9107724802888867
        ],
        [
          15,
          17290965105,
          18680826150,
          0.9255995942663382
        ],
        [
          16,
          36986187072,
          39333366432,
          0.9403259986897426
        ],
        [
          17,
          59502957286,
          62096011911,
          0.9582412051080424
        ],
        [
          18,
          64212193584,
          65330993196,
          0.9828749027487844
        ],
        [
          19,
          34841356485,
          34358763933,
          1.0140456901459278
        ]
      ]
    }
  ],
  "pairBins": [
    {
      "p": 7,
      "a": {
        "total": 59,
        "bins": {
          "3,3": 14
        },
        "pairs": 14
      },
      "b": {
        "total": 80,
        "bins": {
          "3,3": 7
        },
        "pairs": 7
      },
      "diffs": {
        "3,3": 7
      }
    },
    {
      "p": 11,
      "a": {
        "total": 18397,
        "bins": {
          "3,3": 550,
          "3,5": 3476,
          "3,7": 5434,
          "5,5": 1650
        },
        "pairs": 11110
      },
      "b": {
        "total": 21169,
        "bins": {
          "3,3": 495,
          "3,5": 3630,
          "3,7": 4840,
          "5,5": 1914
        },
        "pairs": 10879
      },
      "diffs": {
        "3,3": 55,
        "3,5": -154,
        "3,7": 594,
        "5,5": -264
      }
    },
    {
      "p": 19,
      "a": {
        "total": 126443605257,
        "bins": {
          "3,3": 23940,
          "3,5": 1145928,
          "3,7": 26398980,
          "3,9": 401888000,
          "3,11": 3983157416,
          "3,13": 19189394660,
          "3,15": 29307153782,
          "5,5": 9671076,
          "5,7": 291822368,
          "5,9": 2592663392,
          "5,11": 12245236660,
          "5,13": 17714884004,
          "7,7": 1315998254,
          "7,9": 11280640252,
          "7,11": 16442835752,
          "9,9": 7308664830
        },
        "pairs": 122111579294
      },
      "b": {
        "total": 130965270477,
        "bins": {
          "3,3": 23370,
          "3,5": 1234620,
          "3,7": 27132228,
          "3,9": 423247572,
          "3,11": 4041221454,
          "3,13": 18968392854,
          "3,15": 27316213056,
          "5,5": 11455290,
          "5,7": 328642164,
          "5,9": 2984126472,
          "5,11": 13543926066,
          "5,13": 19042419438,
          "7,7": 1371950271,
          "7,9": 11843127918,
          "7,11": 16100138376,
          "9,9": 7656280071
        },
        "pairs": 123659531220
      },
      "diffs": {
        "3,3": 570,
        "3,5": -88692,
        "3,7": -733248,
        "3,9": -21359572,
        "3,11": -58064038,
        "3,13": 221001806,
        "3,15": 1990940726,
        "5,5": -1784214,
        "5,7": -36819796,
        "5,9": -391463080,
        "5,11": -1298689406,
        "5,13": -1327535434,
        "7,7": -55952017,
        "7,9": -562487666,
        "7,11": 342697376,
        "9,9": -347615241
      }
    }
  ]
}
```
Reproduction:
```javascript
function pairs(p,S){let N=1<<p,bits=new Uint8Array(N),C=new Float64Array(N);for(let s=1;s<N;s++)bits[s]=bits[s>>1]+(s&1);function edge(a,b){return S.includes((b-a+p)%p)}for(let root=0;root<p-2;root++){let n=p-root-1,B=1<<n,dp=new Float64Array(B*n),adj=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>edge(root+1+i,root+1+j)?1<<j:0).reduce((a,b)=>a|b,0)),close=Array.from({length:n},(_,i)=>edge(root+1+i,root));for(let i=0;i<n;i++)if(edge(root,root+1+i))dp[(1<<i)*n+i]=1;for(let M=1;M<B;M++){let sum=0;for(let us=M;us;us&=us-1){let u=31-Math.clz32(us&-us),x=dp[M*n+u];if(x){if(close[u])sum+=x;for(let vs=adj[u]&~M;vs;vs&=vs-1){let v=31-Math.clz32(vs&-vs);dp[(M|1<<v)*n+v]+=x}}}if(bits[M]>=2&&bits[M]%2===0)C[(M<<(root+1))|(1<<root)]=sum}}
let total=C.reduce((a,b)=>a+b,0),bins={};for(let l=3;l<=p-3;l+=2){let Z=new Float64Array(N);for(let M=1;M<N;M++)if(bits[M]===l)Z[M]=C[M];for(let i=1;i<N;i*=2)for(let j=0;j<N;j+=2*i)for(let k=j;k<j+i;k++)Z[k+i]+=Z[k];for(let M=1;M<N;M++){let k=bits[M];if(k<l||!C[M]||k+l>p)continue;let z=l+","+k;bins[z]=(bins[z]??0)+C[M]*Z[(N-1)^M];if(!Number.isSafeInteger(bins[z]))throw Error("unsafe")}}for(let k in bins){let[l,r]=k.split(",").map(Number);if(l===r)bins[k]/=2;}return {total,bins,pairs:Object.values(bins).reduce((a,b)=>a+b,0)}}
function cycles(p,S){let n=p-1,B=1<<n,dp=new Float64Array(B*n),adj=Array.from({length:n},(_,i)=>S.reduce((z,s)=>{let v=(i+1+s)%p;return v?z|1<<(v-1):z},0)),close=Array.from({length:n},(_,i)=>S.includes(p-i-1));for(let s of S)dp[(1<<(s-1))*n+s-1]=1;let counts=Array(p+1).fill(0),bits=new Uint8Array(B);for(let mask=1;mask<B;mask++){bits[mask]=bits[mask>>1]+(mask&1);let k=bits[mask]+1;for(let us=mask;us;us&=us-1){let u=31-Math.clz32(us&-us),x=dp[mask*n+u];if(x){if(!Number.isSafeInteger(x))throw Error("unsafe");if(close[u]){counts[k]+=x;if(!Number.isSafeInteger(counts[k]))throw Error("unsafe sum")}for(let vs=adj[u]&~mask;vs;vs&=vs-1){let v=31-Math.clz32(vs&-vs);dp[(mask|1<<v)*n+v]+=x}}}}return counts}
```

Three roots: [Fibonacci products versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [complementary six-site pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de). Peer [missing-arc OCF conservation](https://github.com/eliottcassidy2000/each-problem/commit/a2bca0961b5876cf00aa30771aee29ee2fb580ff) separates a correction from the innocent unsigned sum. Here the pair bank is literally signed across lengths and the higher-order sum has a known exact residual. No proof of the unrestricted crossover, Chan-Pak, or a spectral-to-H implication.
