# A finite CRT upper bound for ordinary join-free Collatz ascents

The peer's [first-drop landing-root method in Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798294436553989) obtains the stronger 30.797685% upper bound via a weighted inverse-tail integral. Here is a distinct, wholly finite forward-and-inverse residue test: it yields **limsup J(X)/(X/2) <= 5685685087319405/18260173718028288 < 31.138%**, including all unresolved forward prefixes. No infinite inverse union, tail approximation, or interchange of ordinary density and Haar measure is needed. This is an independent finite bound, not an improvement on the peer's numeric record. J counts odd positive starts with a finite first descent and no smaller positive starter visiting ANY ordinary vertex before that drop, including the initial vertex and raw 3x+1 landings.

## Inverse bank

At an ordinary vertex y, each reverse odd step is
```
y -> (2^e*y-1)/3
```
where the first e is at least 0 for even y and at least 1 for odd y, and every subsequent e is at least 1. After h inverse odds, the proposed odd starter is (2^E*y-C)/3^h, E=sum e, C'=2^e*C+3^h at the next step (starting C=0). The exact feasibility congruence is 2^E*y=C mod 3^h. It implies every earlier divisibility by induction, and each inverse numerator is odd by the parity convention. All intermediate points are positive for sufficiently large y for each fixed word. We only need words with h<=R and 2^E<3^h: no leading multiplier >=1 could certify a strictly smaller start on a predescent vertex with leading height >=1. Enumerate all such words, *including words whose earlier inverse-prefix slope exceeds one*. Cap E by floor(log2(3^R)), and compute the full C (not a truncated residue at intermediate depths). For each target parity and residue mod 3^R, retain the smallest feasible slope 2^E/3^h, or 1 if none. The bank contains 241,927 words at R=12, including both parities.

## Forward guard

Write a shortcut receipt at time j as x=(3^a*n+C_f)/2^j. C_f updates to 3C_f+2^j for an odd edge and stays unchanged for an even edge. Before first descent, the leading height 3^a/2^j >= 1; for any fixed K and sufficiently large n, the first actual strict drop agrees with the first strict leading drop (2^j and 3^a cannot be equal except at the initial state). At every surviving vertex, reject if its inverse bank minimum multiplier times its leading height is strictly <1. If the next shortcut edge is odd, also check its raw landing 3x+1=2*x_next; its leading multiplier is twice that of the next shortcut receipt. This check is essential for ordinary rather than shortcut blindness. Every rejected cylinder has a valid smaller positive odd starter for sufficiently large n. Equal slopes are NOT rejected.

Branch on the forward parity bits to depth K, the first one fixed odd. For each branch, retain the surviving source residue counts mod 3^R. The complete Chinese-remainder bank consists of 2^(K-1)*3^R equally frequent odd residue classes; accept every surviving class that stops by K and EVERY class still unresolved at K. Thus the fraction is a rigorous limsup bound for actual finite join-free ascents, even if every unresolved cylinder were join-free. No premise of general convergence is used.

## Compression

When a<R, x mod 3^R depends only on n mod 3^(R-a). At each new odd step, aggregate the three classes with equal low R-a trits, preserving their exact multiplicity. Once a>=R, every remaining n maps to one x residue; later forward guard decisions depend only on (j,a,C_f mod3^R). Memoize the number of surviving binary continuations per one such residue. At a leading drop, all remaining binary continuations count; at the time cap each surviving leaf counts once. This is a forward residue weight register, not multiplying independent probabilities. All slope comparisons are integer-exponent comparisons.

## Exact replay counts

```json
[
  {
    "R": 10,
    "K": 32,
    "cap": 15,
    "words": 21369,
    "nodes": 695,
    "calls": 1063577,
    "cacheHits": 267671,
    "memo": 582380,
    "accepted": "39900024441639",
    "full": "126806761930752",
    "notdrop": "745944356451",
    "ratio": 0.3146521828499022,
    "tail": 0.005882528227148906
  },
  {
    "R": 12,
    "K": 32,
    "cap": 19,
    "words": 241927,
    "nodes": 3796,
    "calls": 3828742,
    "cacheHits": 758854,
    "memo": 2110318,
    "accepted": "356678949595182",
    "full": "1141260857376768",
    "notdrop": "6488235331268",
    "ratio": 0.312530607958484,
    "tail": 0.005685146642268498
  },
  {
    "R": 12,
    "K": 36,
    "cap": 19,
    "words": 241927,
    "nodes": 3796,
    "calls": 9283505,
    "cacheHits": 2398038,
    "memo": 5080134,
    "accepted": "5685685087319405",
    "full": "18260173718028288",
    "notdrop": "78463904074079",
    "ratio": 0.3113708103283772,
    "tail": 0.004296996583149234
  }
]
```
R12,K36: 5,685,685,087,319,405 accepted classes (including 78,463,904,074,079 unresolved classes) out of 18,260,173,718,028,288, so the bound is 31.13708103283772%. The same calculation at R12,K32 gives 31.2530607958484%, just above 5/16. Independent direct CRT enumeration over R2/K6, R3/K8, R4/K10 matched the compressed algorithm exactly: 125/288, 1395/3456, 15312/41472; unresolved 35,270,2288 respectively. In each brute check choose a sufficiently high representative of each class and evaluate exact BigInt inverse congruences and strict slopes on the literal forward trajectory.

## Executable JavaScript (Node or modern JS)

```js
function run(R,K){
const mod=3**R,inv2=(mod+1)/2,ip=[1],pow2=[1],pow3=[1];for(let i=1;i<=K+R+4;i++){ip.push(ip[i-1]*inv2%mod);pow2.push(pow2[i-1]*2);pow3.push(pow3[i-1]*3)}
const bestE=[new Int8Array(mod),new Int8Array(mod)],bestR=[new Int8Array(mod),new Int8Array(mod)];let words=0,cap=0;while(2**(cap+1)<mod)cap++;
function record(par,r,E,C,mp){if(2**E>=mp)return;let iv=1;for(let k=0;k<E;k++)iv=iv*((mp+1)/2)%mp;let z=(C%mp)*iv%mp;for(let x=z;x<mod;x+=mp)if(2**E*3**bestR[par][x]<2**bestE[par][x]*mp){bestE[par][x]=E;bestR[par][x]=r}words++}
function walk(par,r,E,C,mp){if(r)record(par,r,E,C,mp);if(r===R)return;for(let e=r===0?par:1;E+e<=cap;e++){let EE=E+e,CC=2**e*C+mp;if(!Number.isSafeInteger(CC))throw Error("carry");walk(par,r+1,EE,CC,mp*3)}}
walk(0,0,0,0,1);walk(1,0,0,0,1);
let lt=Array.from({length:2*(K+R+5)},()=>new Uint8Array(2*(K+R+5)));let B=K+R+5;
for(let i=-B;i<B;i++)for(let j=-B;j<B;j++){let x=(1n<<BigInt(Math.max(0,i)))*3n**BigInt(Math.max(0,-j)),y=(1n<<BigInt(Math.max(0,-i)))*3n**BigInt(Math.max(0,j));lt[i+B][j+B]=x<y?1:0}

let nodes=0,calls=0,cacheHits=0;const memo=new Map;
function reject(y,j,a,par,raw){return lt[bestE[par][y]-j+(raw===2?1:0)+B][bestR[par][y]-a+B]===1}
function g(j,a,c){calls++;if(j>0&&lt[-j+B][-a+B]===1)return [2**(K-j),0];if(j===K)return [1,1];let key=(j*(K+1)+a)*mod+c;if(memo.has(key)){cacheHits++;return memo.get(key)}let tot=0,tail=0,y=c*ip[j]%mod;
for(let p=0;p<2;p++){if(reject(y,j,a,p,1))continue;let aa=a+p,cc=p?(3*c+pow2[j])%mod:c;if(p&&reject(2*cc*ip[j+1]%mod,j+1,aa,0,2))continue;let [x,z]=g(j+1,aa,cc);tot+=x;tail+=z}
let val=[tot,tail];memo.set(key,val);return val;}
function filtHistogram(A,j,a,c,par,raw=1){let H=new Uint32Array(A.length),total=0;for(let n=0;n<A.length;n++){if(!A[n])continue;let y=raw*((pow3[a]*n+c)%mod)*ip[j]%mod;if(!reject(y,j,a,par,raw)){H[n]=A[n];total+=A[n]}}return [H,total]}
function collapse(A){let k=A.length/3,H=new Uint32Array(k);for(let i=0;i<k;i++)H[i]=A[i]+A[i+k]+A[i+2*k];return H}
function go(j,a,c,A,total){nodes++;if(!total)return [0n,0n];
if(j>0&&lt[-j+B][-a+B]===1)return [BigInt(total)*(1n<<BigInt(K-j)),0n];if(j===K)return [BigInt(total),BigInt(total)];
if(a>=R){let [x,z]=g(j,a,c);return [BigInt(x)*BigInt(total),BigInt(z)*BigInt(total)]}
let tot=0n,tail=0n;
for(let p of j===0?[1]:[0,1]){let [F,weight]=filtHistogram(A,j,a,c,p);if(!weight)continue;let aa=a+p,cc=p?(3*c+pow2[j])%mod:c;if(p){F=collapse(F);if(aa>=R){if(reject(2*cc*ip[j+1]%mod,j+1,aa,0,2))weight=0}else [F,weight]=filtHistogram(F,j+1,aa,cc,0,2)}
if(weight){let [x,z]=go(j+1,aa,cc,F,weight);tot+=x;tail+=z}}return [tot,tail]}
let [acc,nd]=go(0,0,0,new Uint32Array(mod).fill(1),mod);let den=BigInt(mod)*(1n<<BigInt(K-1));return {R,K,cap,words,nodes,calls,cacheHits,memo:memo.size,accepted:acc.toString(),full:den.toString(),notdrop:nd.toString(),ratio:Number(acc)/Number(den),tail:Number(nd)/Number(den)}}
console.log(run(12,36));
```

## Archive crosswalk

The unsuffixed Kind-Pasteur S128 on July19 is an umbrella record; a distinct unsuffixed substantive commit for that date was not located. The earlier [S128 Bernoulli/Dedekind exact periodic edge form](https://github.com/eliottcassidy2000/math/commit/0d575427b5402e54ed9f700c34489d23938d6e42) was already transferred. The periodic bank philosophy applies here as an exact CRT acceptance count rather than a limiting integral. [Literal signed endpoint folding](https://github.com/eliottcassidy2000/each-problem/commit/b96f31e5b76b7946d862dc9825c936c174bc40f0) is the earlier observer upgrade. [Signed-rail first descent](https://github.com/eliottcassidy2000/each-problem/commit/a9ada175cf0a02eec8d6d1ab37ddff162a8d8632) supplies the raw landing marks, and [conditional residue law](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/hardy-rule126-column-counts-dyadic-residue-limiting-law.md) supplies a distinct analogy to discarding high trits only when their effect is gone. No proof of the existence of an asymptotic density, no lower density bound, and no Collatz convergence conclusion.
