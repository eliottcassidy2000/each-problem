# Tournament information ladder: actual resolved classes versus rank, and quadratic-size typical hidden fibers

Chronological transfer 981: [opus S112](https://github.com/eliottcassidy2000/math/commit/dbc49c96f096c539e04aa2fdb614cd873c4ed683). The archive defines an isomorphism information ladder through n6. Three distinct metrics must not be confused: number of statistic buckets, number of singleton isomorphism classes, and labeled probability of a singleton bucket. The projection on functions constant across buckets has rank B and kernel dimension A−B (A classes total), but B is NOT the number of identified individual classes, and the Hamilton variance score is a different observable entirely.

## Exact finite ladder through eight

The six banks in the table are: score S; S+c5; S+H; S+H+c4+c5; S+H+all simple cycle counts; last bank plus |Aut|. c3 is redundant because S determines it. All 6,880 classes at n8 are covered using [exact orbit augmentation](https://github.com/eliottcassidy2000/each-problem/commit/dbec61b3d609f1961bfce6e4693f961b9c51b4df9). For each class, count simple directed cycles by starting each DFS at its minimum vertex and count Hamilton words by subset DP. Singleton labeled mass uses n!/|Aut| weights.

At n6 score alone has 22 buckets but only 11 singleton classes (labeled mass 4,208/32,768). Adding c5 yields 39 buckets, not the archived 27, and 26 singleton classes. S+H has 40 buckets but only 26 singleton classes. At n8 S+H+all cycle counts gives 5,661 buckets and 4,546 singleton classes out of 6,880; adding Aut gives 5,662 buckets but does not increase the singleton count. The maximum surviving fiber even then contains six distinct tournament types.

```json
[
  {
    "n": 3,
    "reps": 2,
    "SC": 2,
    "autHist": {
      "1": 1,
      "3": 1
    },
    "stats": [
      {
        "buckets": 2,
        "singleton": 2,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "8",
        "den": "8"
      },
      {
        "buckets": 2,
        "singleton": 2,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "8",
        "den": "8"
      },
      {
        "buckets": 2,
        "singleton": 2,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "8",
        "den": "8"
      },
      {
        "buckets": 2,
        "singleton": 2,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "8",
        "den": "8"
      },
      {
        "buckets": 2,
        "singleton": 2,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "8",
        "den": "8"
      },
      {
        "buckets": 2,
        "singleton": 2,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "8",
        "den": "8"
      }
    ]
  },
  {
    "n": 4,
    "reps": 4,
    "SC": 2,
    "autHist": {
      "1": 2,
      "3": 2
    },
    "stats": [
      {
        "buckets": 4,
        "singleton": 4,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "64",
        "den": "64"
      },
      {
        "buckets": 4,
        "singleton": 4,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "64",
        "den": "64"
      },
      {
        "buckets": 4,
        "singleton": 4,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "64",
        "den": "64"
      },
      {
        "buckets": 4,
        "singleton": 4,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "64",
        "den": "64"
      },
      {
        "buckets": 4,
        "singleton": 4,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "64",
        "den": "64"
      },
      {
        "buckets": 4,
        "singleton": 4,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "64",
        "den": "64"
      }
    ]
  },
  {
    "n": 5,
    "reps": 12,
    "SC": 8,
    "autHist": {
      "1": 7,
      "3": 4,
      "5": 1
    },
    "stats": [
      {
        "buckets": 9,
        "singleton": 7,
        "excess": 3,
        "maximum": 3,
        "singletonLabeledMass": "504",
        "den": "1024"
      },
      {
        "buckets": 11,
        "singleton": 10,
        "excess": 1,
        "maximum": 2,
        "singletonLabeledMass": "784",
        "den": "1024"
      },
      {
        "buckets": 11,
        "singleton": 10,
        "excess": 1,
        "maximum": 2,
        "singletonLabeledMass": "784",
        "den": "1024"
      },
      {
        "buckets": 12,
        "singleton": 12,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "1024",
        "den": "1024"
      },
      {
        "buckets": 12,
        "singleton": 12,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "1024",
        "den": "1024"
      },
      {
        "buckets": 12,
        "singleton": 12,
        "excess": 0,
        "maximum": 1,
        "singletonLabeledMass": "1024",
        "den": "1024"
      }
    ]
  },
  {
    "n": 6,
    "reps": 56,
    "SC": 12,
    "autHist": {
      "1": 41,
      "3": 12,
      "5": 2,
      "9": 1
    },
    "stats": [
      {
        "buckets": 22,
        "singleton": 11,
        "excess": 34,
        "maximum": 12,
        "singletonLabeledMass": "4208",
        "den": "32768"
      },
      {
        "buckets": 39,
        "singleton": 26,
        "excess": 17,
        "maximum": 6,
        "singletonLabeledMass": "12128",
        "den": "32768"
      },
      {
        "buckets": 40,
        "singleton": 26,
        "excess": 16,
        "maximum": 4,
        "singletonLabeledMass": "13088",
        "den": "32768"
      },
      {
        "buckets": 50,
        "singleton": 44,
        "excess": 6,
        "maximum": 2,
        "singletonLabeledMass": "24128",
        "den": "32768"
      },
      {
        "buckets": 50,
        "singleton": 44,
        "excess": 6,
        "maximum": 2,
        "singletonLabeledMass": "24128",
        "den": "32768"
      },
      {
        "buckets": 50,
        "singleton": 44,
        "excess": 6,
        "maximum": 2,
        "singletonLabeledMass": "24128",
        "den": "32768"
      }
    ]
  },
  {
    "n": 7,
    "reps": 456,
    "SC": 88,
    "autHist": {
      "1": 399,
      "3": 47,
      "5": 4,
      "7": 1,
      "9": 4,
      "21": 1
    },
    "stats": [
      {
        "buckets": 59,
        "singleton": 18,
        "excess": 397,
        "maximum": 47,
        "singletonLabeledMass": "41664",
        "den": "2097152"
      },
      {
        "buckets": 184,
        "singleton": 91,
        "excess": 272,
        "maximum": 19,
        "singletonLabeledMass": "332592",
        "den": "2097152"
      },
      {
        "buckets": 242,
        "singleton": 135,
        "excess": 214,
        "maximum": 8,
        "singletonLabeledMass": "539792",
        "den": "2097152"
      },
      {
        "buckets": 371,
        "singleton": 295,
        "excess": 85,
        "maximum": 4,
        "singletonLabeledMass": "1292432",
        "den": "2097152"
      },
      {
        "buckets": 378,
        "singleton": 308,
        "excess": 78,
        "maximum": 4,
        "singletonLabeledMass": "1357952",
        "den": "2097152"
      },
      {
        "buckets": 378,
        "singleton": 308,
        "excess": 78,
        "maximum": 4,
        "singletonLabeledMass": "1357952",
        "den": "2097152"
      }
    ]
  },
  {
    "n": 8,
    "reps": 6880,
    "SC": 176,
    "autHist": {
      "1": 6556,
      "3": 292,
      "5": 10,
      "7": 2,
      "9": 16,
      "15": 2,
      "21": 2
    },
    "stats": [
      {
        "buckets": 167,
        "singleton": 31,
        "excess": 6713,
        "maximum": 577,
        "singletonLabeledMass": "508032",
        "den": "268435456"
      },
      {
        "buckets": 1060,
        "singleton": 368,
        "excess": 5820,
        "maximum": 112,
        "singletonLabeledMass": "11471616",
        "den": "268435456"
      },
      {
        "buckets": 2413,
        "singleton": 1035,
        "excess": 4467,
        "maximum": 32,
        "singletonLabeledMass": "36969088",
        "den": "268435456"
      },
      {
        "buckets": 5372,
        "singleton": 4102,
        "excess": 1508,
        "maximum": 12,
        "singletonLabeledMass": "157277696",
        "den": "268435456"
      },
      {
        "buckets": 5661,
        "singleton": 4546,
        "excess": 1219,
        "maximum": 6,
        "singletonLabeledMass": "175179776",
        "den": "268435456"
      },
      {
        "buckets": 5662,
        "singleton": 4546,
        "excess": 1218,
        "maximum": 6,
        "singletonLabeledMass": "175179776",
        "den": "268435456"
      }
    ]
  }
]
```

## General information theorem

Let Φ_n be any isomorphism-invariant read taking at most B_n values, with log₂ B_n=o(n²). Then its largest fiber contains 2^((1/2−o(1))n²) distinct tournament isomorphism classes. More strongly, for every fixed ε>0 the probability under either the uniform labeled or uniform class ensemble that the observed fiber has at most 2^((1/2−ε)n²) classes is 2^(−Ω(n²)).

Proof: there are 2^binom(n,2) labeled tournaments. Each isomorphism class carries at most n! labelings, so the number of classes is at least 2^binom(n,2)/n!. A largest fiber contains at least that lower bound divided by B_n classes. The union of fibers of size <=L contains at most B_n L classes, hence at most B_n L n! labeled tournaments. Divide by the full labeled count; for uniform classes divide the same class count by the lower bound on the number of classes. For L=2^((1/2−ε)n²), log₂ n!=o(n²) gives the asserted exponential rate. Thus an observer may approximate one chosen statistic very accurately while usually leaving almost the entire isomorphism-space information unresolved.

### Two concrete bank sizes

- Complete sorted score vector, H, |Aut| and simple-cycle counts through K=o(n/sqrt(log n)): the score multiset has at most binom(2n−1,n) choices; H and |Aut| at most n! each; cycle count c_k<=n^k. Therefore log₂ B=O(n log n+K² log n)=o(n²). This is a joint growing register, not merely fixed finitely many observables.
- Full unmarked induced tournament deck on r sites with r<=2 sqrt(log₂ n), even augmented by the above score/cycle bank. The number of possible r-isomorphism types is bounded by 2^binom(r,2). Each deck count is at most binom(n,r), so log₂ B_deck <= 2^binom(r,2) log₂(1+binom(n,r)). With L=log₂ n and r<=2 sqrt L, binom(r,2)<=2L−sqrt L. Thus the bound is O(n² 2^(-sqrt L) L^(3/2))=o(n²). Lower unmarked deck counts are already determined by the r-deck by double counting cards containing a fixed smaller card. This proves typical enormous ambiguity all the way through the stated growing deck depth. It is not a reconstruction threshold or a constructive counterexample pair beyond the stated bank.

The theorem is a direct counting barrier, not a claim about dependent marked reads, vertex-deleted decks near n, or a specific adversarial collision.

## Archive & peer lenses
- [Deck derivative carrier](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/tournament-deck-derivative-carrier-s660.md) treats deck reconstruction as projection; the theorem distinguishes its rank from the number of individually identified objects.
- [Higher-order subset faces and Kneser duality](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/tournament-subset-decks-higher-order-faces-and-kneser-middle-duality-codex-20260821.md) notes order-seven reconstruction by the six-deck as a nonlinear fact, rather than equating rank with reconstruction.
- [Staircase tomography and entropy](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/littlewood_archive_staircase_tomography_and_entropy_20261211.md) distinguishes field dimension from binary-mark observability; here the class-fiber rank, singleton count and weighted regression must likewise be kept separate.
- Lagrange's [weighted subsequence deck dictionary](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/lagrange_tournament_weighted_subsequence_deck_dictionary_20261212.md) constructs specific blind pairs at growing depth; the present count concerns overwhelmingly typical huge fibers without prescribing the pair structure.

Standalone JS replay:
```js

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function frac(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}
function plus(x,y){return frac(x[0]*y[1]+x[1]*y[0],x[1]*y[1])}
function minus(x,y){return plus(x,[-y[0],y[1]])}
function ratio(x,y){return frac(x[0]*y[1],x[1]*y[0])}
function fmt(x){return x.map(String).join("/")}
function factorial(n){let a=1;for(let j=2;j<=n;j++)a*=j;return a}
function pop(x){let a=0;while(x){x&=x-1;a++}return a}
function canon(A,n){let by=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)by[pop(A[i])].push(i);let groups=by.filter(x=>x.length);let p=[],best=Infinity,aut=0;function recurse(g,k){if(g===groups.length){let w=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)w=2*w+((A[p[i]]>>p[j])&1);if(w<best){best=w;aut=1}else if(w===best)aut++;return}let h=groups[g];if(k===h.length){recurse(g+1,0);return}for(let j=k;j<h.length;j++){[h[k],h[j]]=[h[j],h[k]];p.push(h[k]);recurse(g,k+1);p.pop();[h[k],h[j]]=[h[j],h[k]]}}
recurse(0,0);return [best,aut]}
function decode(w,n){let A=Array(n).fill(0);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(w%2)A[i]|=1<<j;else A[j]|=1<<i;w=Math.floor(w/2)}return A}
function hamilton(A,n){let dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++)for(let t=m;t;t&=t-1){let e=t&-t,i=31-Math.clz32(e),h=dp[m*n+i];if(h)for(let r=A[i]&~m;r;r&=r-1){let b=r&-r,j=31-Math.clz32(b);dp[(m|b)*n+j]+=h}}let H=0;for(let j=0;j<n;j++)H+=dp[((1<<n)-1)*n+j];return H}

function cyc(A,n){let c=[0,0,0,0,0,0,0,0,0];for(let i=0;i<n;i++){let a=1<<i;function f(m,j,k){if(k>=3&&(A[j]&a))c[k]++;if(k===n)return;for(let r=A[j]&~m&~(a-1);r;r&=r-1){let b=r&-r;f(m|b,31-Math.clz32(b),k+1)}}f(a,i,1)}return c}
let reps=new Map([[0,1]]),out=[];for(let n=2;n<=8;n++){let next=new Map;for(let w of reps.keys()){let A=decode(w,n-1);for(let s=0;s<1<<(n-1);s++){let B=A.slice();B.push(s);for(let i=0;i<n-1;i++)if(!(s>>i&1))B[i]|=1<<(n-1);let [z,aut]=canon(B,n);next.set(z,aut)}}reps=next;if(n<3)continue;let banks=Array.from({length:6},()=>new Map),autHist={},SC=0,N=1n<<BigInt(n*(n-1)/2);for(let [w,aut] of reps){let A=decode(w,n),c=cyc(A,n),h=hamilton(A,n),s=A.map(pop).sort((a,b)=>a-b).join(","),weights=BigInt(factorial(n)/aut),keys=[s,s+":"+c[5],s+":"+h,s+":"+h+":"+c[4]+":"+c[5],s+":"+h+":"+c.slice(3,n+1).join(","),s+":"+h+":"+c.slice(3,n+1).join(",")+":"+aut];for(let i=0;i<banks.length;i++){let b=banks[i],k=keys[i],old=b.get(k)||[0,0n];old[0]++;old[1]+=weights;b.set(k,old)}autHist[aut]=(autHist[aut]||0)+1;let B=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[j]>>i&1)B[i]|=1<<j;if(canon(B,n)[0]===w)SC++}
let stats=banks.map(b=>{let singleton=0,mass=0n,max=0;for(let [k,[count,w]] of b){if(count===1){singleton++;mass+=w}max=Math.max(max,count)}return {buckets:b.size,singleton,excess:reps.size-b.size,maximum:max,singletonLabeledMass:String(mass),den:String(N)}});let row={n,reps:reps.size,SC,autHist,stats};out.push(row);console.log(row)}

```

No unrestricted conjecture claimed solved.
