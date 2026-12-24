# S67b transfer 447: quartic maximizer extends to 19/23, while arc heat erodes the crossover

Source [S67b](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The conjectured all-prime degree-four maximum is tested on two more complete chord cubes. The same session also addresses [peer length-graded flip generator](https://github.com/eliottcassidy2000/each-problem/commit/5bbdc1c90c590aea4c090c92c608ca2400d6c9f6) and the [p19 packing crossover](https://github.com/eliottcassidy2000/each-problem/commit/5b3f44a5324e89a3df9acf5d5303910badd00d94).

## Exact quartic census
For each prime p=13,17,19,23 take H on the m=(p-1)/2 chord cube. Obtain all H values via multiplier orbits and Held-Karp or the pinned exact orbit counts for p19 and 23. Apply the unnormalized integer Walsh transform, retain only grade 4, and transform back. The resulting vector divided by 2^m is f4.

At all four primes the **only** quartic maximizers are the circular interval multiplier orbit (sizes 12,16,18,22). In particular at p19 the maximal quartic numerator is 6,083,294,950,360 / 512, versus the Paley quartic numerator 92,510,883,720 / 512. At p23 it is 386,168,486,356,705,080 / 2048 versus Paley -272,883,745,359,726,600 / 2048. The ratio of degree-four to degree-two squared Walsh energy is about 4.4247, 11.9418, 14.5890, 30.2138, respectively. This independently extends the finite observation; dominance of total energy cannot by itself establish pointwise dominance of H. Also the mere number W of signed additive zero sums on a four-chord set does not determine its coefficient. At p19 each W=0 and W=2 class contains 14 distinct signed coefficients; at p23 the counts are 36 and 24. The finite p13 quantization does not generalize as a three-value rule.

```json
[
  {
    "p": 13,
    "den": 64,
    "interval": "1081080",
    "max": "1081080",
    "top": [
      0,
      7,
      9,
      12,
      21,
      26,
      37,
      42,
      51,
      54,
      56,
      63
    ],
    "ratio": 4.4246688936068965,
    "energies": [
      "0",
      "0",
      "185202865536",
      "0",
      "819461358144",
      "0",
      "0"
    ],
    "W": {
      "0": {
        "n": 3,
        "vals": [
          "224536",
          "-224536"
        ]
      },
      "2": {
        "n": 12,
        "vals": [
          "333424",
          "-14040",
          "14040",
          "-333424"
        ]
      }
    },
    "intervalH": "3711175",
    "globalH": "3711175",
    "Paley": null
  },
  {
    "p": 17,
    "den": 256,
    "interval": "31999806112",
    "max": "31999806112",
    "top": [
      0,
      15,
      28,
      38,
      51,
      74,
      85,
      109,
      146,
      170,
      181,
      204,
      217,
      227,
      240,
      255
    ],
    "ratio": 11.941772016882117,
    "energies": [
      "0",
      "0",
      "10492790347194551296",
      "0",
      "125302510147138698240",
      "0",
      "53745218566522303488",
      "0",
      "0"
    ],
    "W": {
      "0": {
        "n": 30,
        "vals": [
          "757104112",
          "-474873648",
          "-917314696",
          "-597651456",
          "917314696",
          "597651456",
          "-757104112",
          "474873648",
          "0"
        ]
      },
      "2": {
        "n": 40,
        "vals": [
          "1865417208",
          "2091404328",
          "2105046624",
          "-1153905872",
          "1153905872",
          "402153768",
          "-402153768",
          "-1865417208",
          "-2091404328",
          "-2105046624"
        ]
      }
    },
    "intervalH": "13689269499",
    "globalH": "13689269499",
    "Paley": null
  },
  {
    "p": 19,
    "den": 512,
    "interval": "6083294950360",
    "max": "6083294950360",
    "top": [
      0,
      15,
      56,
      73,
      102,
      115,
      149,
      170,
      210,
      301,
      341,
      362,
      396,
      409,
      438,
      455,
      496,
      511
    ],
    "ratio": 14.588957440855443,
    "energies": [
      "0",
      "0",
      "213863882682311061929280",
      "0",
      "3120051082588337380393440",
      "0",
      "1652130289829240689287744",
      "0",
      "566431514094182332176",
      "0"
    ],
    "W": {
      "0": {
        "n": 63,
        "vals": [
          "-17568068116",
          "35530922868",
          "130418949940",
          "-24636219508",
          "-89721182348",
          "-35530922868",
          "-128532737100",
          "128532737100",
          "89721182348",
          "24636219508",
          "-9676659340",
          "9676659340",
          "17568068116",
          "-130418949940"
        ]
      },
      "2": {
        "n": 63,
        "vals": [
          "278859343564",
          "195034292212",
          "283618703116",
          "-150900559604",
          "208652444020",
          "150331916660",
          "-132943734540",
          "150900559604",
          "132943734540",
          "-195034292212",
          "-150331916660",
          "-283618703116",
          "-208652444020",
          "-278859343564"
        ]
      }
    },
    "intervalH": "1184212824763",
    "globalH": "1184212824763",
    "Paley": {
      "mask": 134,
      "H": "1172695746915",
      "quartic": "92510883720"
    }
  },
  {
    "p": 23,
    "den": 2048,
    "interval": "386168486356705080",
    "max": "386168486356705080",
    "top": [
      0,
      31,
      120,
      227,
      310,
      409,
      460,
      682,
      725,
      858,
      877,
      1170,
      1189,
      1322,
      1365,
      1587,
      1638,
      1737,
      1820,
      1927,
      2016,
      2047
    ],
    "ratio": 30.213811971582114,
    "energies": [
      "0",
      "0",
      "188313235782589832697735112445296",
      "0",
      "5689660697695378712107807030129568",
      "0",
      "3764809605633836230293631024135392",
      "0",
      "1498338511619249228449432196560",
      "0",
      "98783078502699428206871216",
      "0"
    ],
    "W": {
      "0": {
        "n": 198,
        "vals": [
          "683881816741428",
          "2130652495404708",
          "-1199622809375300",
          "-237155640085268",
          "-1419220994600492",
          "-171494956444300",
          "695038809598324",
          "-1446181720889628",
          "3266254295517412",
          "-428710626033428",
          "171494956444300",
          "-1085903732776516",
          "1085903732776516",
          "-743531657150188",
          "-2130652495404708",
          "664088085002300",
          "-1591950498726564",
          "743531657150188",
          "-83061411715572",
          "2732971885758508",
          "-664088085002300",
          "2406787283421588",
          "428710626033428",
          "1419220994600492",
          "-505110704353700",
          "1199622809375300",
          "83061411715572",
          "505110704353700",
          "-2732971885758508",
          "-695038809598324",
          "-2406787283421588",
          "237155640085268",
          "1446181720889628",
          "1591950498726564",
          "-683881816741428",
          "-3266254295517412"
        ]
      },
      "2": {
        "n": 132,
        "vals": [
          "7549912439466316",
          "6489918088908180",
          "7251057049326468",
          "-5223697004464180",
          "6969653616852092",
          "6886146243752964",
          "7382505495461364",
          "6889490216759524",
          "-3329930643758332",
          "5541941030462508",
          "5847907887665300",
          "-6886146243752964",
          "-4908311865182524",
          "4908311865182524",
          "5223697004464180",
          "3329930643758332",
          "-5847907887665300",
          "-6889490216759524",
          "-7549912439466316",
          "-6489918088908180",
          "-7251057049326468",
          "-5541941030462508",
          "-7382505495461364",
          "-6969653616852092"
        ]
      }
    },
    "intervalH": "16011537490557279",
    "globalH": "16011537490557279",
    "Paley": {
      "mask": 1616,
      "H": "15760206976379349",
      "quartic": "-272883745359726600"
    }
  }
]
```

## Exact arc-heat derivative (distinct noise model)
Flip every directed arc independently with probability epsilon, or run independent rate-one arc-flip clocks at t=0. Let H_j(T) count ordered permutations with exactly j incorrectly oriented adjacent arcs. Then
 E H(T_epsilon)=sum_j H_j(T) epsilon^j(1-epsilon)^(n-1-j),
 d/d epsilon at zero = H_1(T)-(n-1)H(T).
Equivalently H_1+(n-1)H=sum_{nonempty proper A} H(T[A]) H(T[V minus A]), because concatenate two directed Hamilton paths across one marked break. Every fully good permutation has n-1 admissible breaks; every one-wrong permutation exactly one. Hence the derivative is the explicit complementary Hamilton convolution minus 2(n-1)H. This is consistent with the peer OCF heat generator specialized to the Hamilton fugacity; it does not require independence of overlapping supports.

A two-register rooted Held-Karp DP (counts with zero or one wrong edge) gives exact integers, multiplying rooted counts by p using translation symmetry. Full results:
```json
[
  {
    "p": 7,
    "I": {
      "h0": 175,
      "h1": 588,
      "derivative": -462
    },
    "P": {
      "h0": 189,
      "h1": 504,
      "derivative": -630
    },
    "gap": -14,
    "gapDerivative": 168
  },
  {
    "p": 11,
    "I": {
      "h0": 93027,
      "h1": 644688,
      "derivative": -285582
    },
    "P": {
      "h0": 95095,
      "h1": 635360,
      "derivative": -315590
    },
    "gap": -2068,
    "gapDerivative": 30008
  },
  {
    "p": 19,
    "I": {
      "h0": 1184212824763,
      "h1": 17094217687896,
      "derivative": -4221613157838
    },
    "P": {
      "h0": 1172695746915,
      "h1": 17044621881192,
      "derivative": -4063901563278
    },
    "gap": 11517077848,
    "gapDerivative": -157711594560
  }
]
```
At p19 the interval-minus-Paley gap 11,517,077,848 has exact slope -157,711,594,560 at epsilon=0: its advantage initially shrinks. At p7,11 the negative gaps instead initially rise towards zero, with slopes +168 and +30008. These are exact first derivatives of independent **arc** noise, not the noise along full circulant chord flips. Local slopes do not establish where a finite-noise crossover occurs; no asymptotic high-degree estimate is claimed.

### Reproduction
Pinned exact count inputs [p19](https://github.com/eliottcassidy2000/math/blob/010c6da275e4f8abc552294f0792aa0efe9a1456/04-computation/experiments/tournament_pseudoprimes_20261021/circ_19.out), [p23](https://github.com/eliottcassidy2000/math/blob/010c6da275e4f8abc552294f0792aa0efe9a1456/04-computation/experiments/tournament_pseudoprimes_20261021/circ_23.out).
```javascript
function cube(p,input){let m=(p-1)/2,B=1<<m;function key(S){let k=Infinity;for(let a=1;a<p;a++){let z=0;for(let s of S)z|=1<<((a*s)%p);k=Math.min(k,z)}return k}function H(S){let N=1<<(p-1),F=new Float64Array(N*p);F[0]=1;let A=Array.from({length:p},(_,u)=>S.reduce((z,s)=>{let v=(u+s)%p;return v?z|1<<(v-1):z},0));for(let i=0;i<N;i++)for(let v=0;v<p;v++){let x=F[i*p+v];if(x)for(let j=A[v]&~i;j;j&=j-1){let t=32-Math.clz32(j&-j);F[(i|j&-j)*p+t]+=x}}let h=p*F.slice(-p).reduce((a,b)=>a+b,0);if(!Number.isSafeInteger(h))throw Error("unsafe");return BigInt(h)}let map=new Map();if(input)for(let x of input.matchAll(/S=\{([^}]+)\}.*? H=(\d+)/g))map.set(key(x[1].split(",").map(Number)),BigInt(x[2]));let a=[];for(let i=0;i<B;i++){let S=Array.from({length:m},(_,j)=>i>>j&1?p-j-1:j+1),k=key(S);let h=map.get(k);if(h===undefined){if(input)throw Error("missing");h=H(S);map.set(k,h)}a.push(h)}function fw(a){let f=a.slice();for(let i=1;i<B;i*=2)for(let j=0;j<B;j+=2*i)for(let k=j;k<j+i;k++){let x=f[k],y=f[k+i];f[k]=x+y;f[k+i]=x-y}return f}let F=fw(a),bits=Array(B).fill(0);for(let i=1;i<B;i++)bits[i]=bits[i>>1]+(i&1);let energies=Array(m+1).fill(0n);for(let i=1;i<B;i++)energies[bits[i]]+=F[i]**2n;let g=fw(F.map((x,i)=>bits[i]===4?x:0n)),max=g.reduce((a,b)=>a>b?a:b),top=g.flatMap((x,i)=>x===max?[i]:[]),Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p)),P=0;for(let i=0;i<m;i++)if(!Q.has(i+1))P|=1<<i;let W={};for(let i=1;i<B;i++)if(bits[i]===4){let z=[];for(let j=0;j<m;j++)if(i>>j&1)z.push(j+1);let w=0;for(let s=0;s<16;s++)if(z.reduce((v,x,k)=>v+(s>>k&1?x:-x),0)%p===0)w++;let k=String(w);if(!W[k])W[k]={n:0,vals:[]};W[k].n++;if(!W[k].vals.includes(String(F[i])))W[k].vals.push(String(F[i]))}return {p,den:B,interval:String(g[0]),max:String(max),top,ratio:Number(energies[4])/Number(energies[2]),energies:energies.map(String),W,intervalH:String(a[0]),globalH:String(a.reduce((x,y)=>x>y?x:y)),Paley:p%4===3?{mask:P,H:String(a[P]),quartic:String(g[P])}:null}}
function heat(p,S){let m=p-1,N=1<<m,F0=new Float64Array(N*p),F1=new Float64Array(N*p);F0[0]=1;let A=Array.from({length:p},(_,u)=>S.reduce((z,s)=>{let v=(u+s)%p;return v?z|1<<(v-1):z},0));for(let M=0;M<N;M++)for(let u=0;u<p;u++){let x=F0[M*p+u],y=F1[M*p+u];if(x||y){for(let vs=A[u]&~M;vs;vs&=vs-1){let b=vs&-vs,v=32-Math.clz32(b),i=(M|b)*p+v;F0[i]+=x;F1[i]+=y}if(x)for(let vs=(N-1)&~(M|A[u]);vs;vs&=vs-1){let b=vs&-vs,v=32-Math.clz32(b),i=(M|b)*p+v;F1[i]+=x}}}let h0=p*F0.slice(-p).reduce((a,b)=>a+b,0),h1=p*F1.slice(-p).reduce((a,b)=>a+b,0);if(!Number.isSafeInteger(h0)||!Number.isSafeInteger(h1))throw Error('unsafe');return{h0,h1,derivative:h1-(p-1)*h0}}
```
The p13,17 rooted DP uses nonnegative counts within exact integer range. The Walsh transforms use BigInt. The heat DP uses only nonnegative counts that stay within exact integer range at the verified orders. 

Three archive lenses: [effective comparison noise](https://github.com/eliottcassidy2000/math/commit/ebcf4a319bfd6455af6001f325c793055c83aa6e), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Marked complement partitions exactly price the derivative, while spectral concentration by itself does not. No unrestricted global Hamilton or Chan-Pak conclusion.
