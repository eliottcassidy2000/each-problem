# Universal positive-unit inverse budget by a finite amortized potential

This directly extends [L199's block-optimal inverse costs](https://github.com/eliottcassidy2000/each-problem/commit/68d6a50e92550e8fcff2034e9a9981a2222403e4) and answers the request for a deeper min-plus clock. The exact certificate below proves that for **every positive integer unit v modulo 3 and every r>=0** there is a positive-unit backward chain of r odd inverses of total shortcut cost
```
E <= floor((13r+47)/6).
```
This improves the guaranteed asymptotic average from 31/13 to 13/6, and the endpoint-depth coefficient from (13/31)log2(3) to (6/13)log2(3) ≈ 0.7315211541789951. It is a constructive endpoint reachability statement, not descent from every integer.

## Finite adversarial-lift certificate

Use M=3^13, m=M/3. The positive-unit input class v mod M is known. An inverse odd step e>=1 is legal when 2^e v≡1 mod3; its child is (2^e v−1)/3 and must remain a unit. Knowing v mod M determines the child only modulo m: let y=(2^e v mod M−1)/3. The three possible classes modulo M are y,y+m,y+2m; all have the same unit status. This is why ordinary dense min-plus on a fixed horizon is not sufficient to prove an indefinitely reusable local policy.

We construct an integer potential P(v), 0<=P<=47 on all unit classes modulo M, with the literal inequality
```
6e−13 + max(P(y), P(y+m), P(y+2m)) <= P(v)
```
for at least one legal e in 1..22 at each v. Thus the same decision is valid whatever next trit is revealed, not just for one preferred extension. Positivity is automatic for positive unit input and integral inverse. Summing along the actual chosen chain telescopes:
```
6E−13r <= P(v_0)−P(v_r) <=47 .
```
No randomness, no independence assumption, and no bound on the size of actual integers is used. The independently verified deterministic policy uses e at most 8; e=7 and e=8 are each needed by 13 classes under the chosen least-legal-exponent policy.

## Certificate computation

Start P=0 and apply the monotone update
P(v):=max(0,min_e(6e−13+G(y))), where G(y) is the maximum potential of the three lifts. Increasing a unit potential changes only its residue group's maximum. If group y increases, reschedule all possible predecessor classes v=(3y+1)2^(-e) mod M for e<=22. At queue exhaustion every constraint holds. Most importantly the replay then **independently verifies the inequality for all 1,062,882 unit classes**, regardless of how P was found, choosing one explicit legal e and checking against all three lifts. Thus the certificate is an exact finite table, not a statement inferred from solver convergence or a sample.

```json
{
  "k": 13,
  "c": 13,
  "d": 6,
  "Emax": 22,
  "op": 33576718,
  "updates": 6235006,
  "groupUpdates": 2586779,
  "max": 47,
  "maxe": 8,
  "checked": 1062882,
  "hist": {
    "0": 116015,
    "1": 14711,
    "2": 17893,
    "3": 15878,
    "4": 21739,
    "5": 41647,
    "6": 28407,
    "7": 25627,
    "8": 29490,
    "9": 25748,
    "10": 31660,
    "11": 50295,
    "12": 38510,
    "13": 33500,
    "14": 36306,
    "15": 30182,
    "16": 37164,
    "17": 48428,
    "18": 39115,
    "19": 32454,
    "20": 33281,
    "21": 25875,
    "22": 29667,
    "23": 43438,
    "24": 30812,
    "25": 24602,
    "26": 24176,
    "27": 18551,
    "28": 18530,
    "29": 15550,
    "30": 17544,
    "31": 13189,
    "32": 11727,
    "33": 8492,
    "34": 7530,
    "35": 6499,
    "36": 6227,
    "37": 4120,
    "38": 2979,
    "39": 1851,
    "40": 1177,
    "41": 1077,
    "42": 684,
    "43": 310,
    "44": 135,
    "45": 62,
    "46": 23,
    "47": 5
  },
  "eh": {
    "1": 287006,
    "2": 287006,
    "3": 177147,
    "4": 177147,
    "5": 67275,
    "6": 67275,
    "7": 13,
    "8": 13
  }
}
```
Other exact potential certificates: at modulus 3^9, rate 9/4 with scaled maximum 35; at 3^10 the same rate with max27; at 3^11 rate11/5 with max44; at 3^12 rate13/6 with max66. The 3^13 version above reduces the latter to47. No rate below13/6 is claimed. A separate ordinary min-plus DAG using min-plus closure of y->4y+1 reproduces the peer table through r13 and extends actual max C_14=33, C_15=35 (not a proof of linearity). The potential is stronger because it is a size-fixed adversarial-lift certificate for all depths.

## Horizon endpoint

For a desired shortcut horizon k sufficiently large, put r=floor((6k−47)/13), then E<=k. Define D=floor(log2(3^r))−2 by the exact power threshold. In the interval [5·3^r/4,2·3^r), every residue mod2^D has at least three successive representatives, one a unit mod3. Choose that positive y, and construct the r odd-inverse steps with the above potential. The telescoped affine inverse gives x/2^E=y/3^r−carry with 0<=carry<1/4 (the sum of 1/(3^{remaining}2^{cumulative cost}) is bounded by half the geometric sum in 1/3). Therefore 1<x/2^E<2. Prepending k−E initial even halvings, by replacing start x with 2^(k−E)x, gives an actual start in [2^k,2^{k+1}) with T^k(start)=y. The endpoint residue is as requested. The guaranteed binary endpoint address depth is (6 log2(3)/13)k−O(1). No assertion about convergence of these or arbitrary starts after the horizon.

## Standalone exact replay

```js
function cert(k=13,c=13,d=6,Emax=22){
const M=3**k,m=M/3,P=new Uint16Array(M),G=new Uint16Array(m),inq=new Uint8Array(M),queue=new Int32Array(M);let head=0,tail=0,size=0,op=0,updates=0,groupUpdates=0,max=0,pow=[1],inv=[1];
for(let e=1;e<=Emax;e++){pow[e]=pow[e-1]*2%M;inv[e]=inv[e-1]*((M+1)/2)%M}
function enqueue(v){if(inq[v])return;inq[v]=1;queue[tail]=v;tail=(tail+1)%M;size++}
for(let v=1;v<M;v++)if(v%3)enqueue(v);
function best(v){let best=1e9,pick=0;for(let e=v%3===1?2:1;e<=Emax;e+=2){if(d*e-c>=best)break;let y=(pow[e]*v%M-1)/3;if(y%3===0)continue;let z=d*e-c+G[y];if(z<best){best=z;pick=e}}return [best,pick]}
while(size){let v=queue[head];head=(head+1)%M;size--;inq[v]=0;op++;let [b]=best(v),z=Math.max(0,b);if(z<P[v])throw Error("monotonic");if(z===P[v])continue;P[v]=z;updates++;max=Math.max(max,z);if(max>1000||op>200000000)throw Error("cap");let y=v%m;if(z>G[y]){G[y]=z;groupUpdates++;let w=3*y+1;for(let e=1;e<=Emax;e++)enqueue(w*inv[e]%M);}}
let hist={},eh={},maxe=0,checked=0;
// Independently verify every unit, choosing explicit legal exponent.
for(let v=1;v<M;v++)if(v%3){let found=false;
for(let e=v%3===1?2:1;e<=Emax;e+=2){let z=pow[e]*v%M;if(z%3!==1)throw Error("parity");let y=(z-1)/3;if(!y||y%3===0)continue;let w=Math.max(P[y],P[y+m],P[y+2*m]);if(d*e-c+w<=P[v]){found=true;eh[e]=(eh[e]||0)+1;maxe=Math.max(maxe,e);break}}
if(!found)throw Error("bad "+v);checked++;hist[P[v]]=(hist[P[v]]||0)+1;}
return {k,c,d,Emax,op,updates,groupUpdates,max,maxe,checked,hist,eh};
}
console.log(cert());
```

Three archival comparisons: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) keep the actual carrier address; [Pisano–Lie bridge](https://github.com/eliottcassidy2000/math/commit/b72e88b5b36fb530fa92a39a7794705d9ea82) separates a finite clock from its measured limiting rate; [cut/carry endpoint parity](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834300d8378735) motivates the three adversarial lifted endpoints. This is a finite-state certificate of a uniform cost strategy, not an exact optimal rate theorem or a proof of Collatz.
