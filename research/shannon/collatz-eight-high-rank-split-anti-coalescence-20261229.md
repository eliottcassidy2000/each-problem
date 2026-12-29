# Eight high states: sharp 64-transition cutoff and same-strip coalescence

Continue [the rank-split compiler through six highs](https://github.com/eliottcassidy2000/each-problem/commit/1b1d0301a3289579186776735c7881bf9ce218b3) and [Ramanujan's seven-high extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798571936811429). Same hypotheses: M=2^71, M≤μ≤1.193812M, positive odd units mod3, all odd values in [μ,4μ), high exactly [2μ,4μ). Peer proves maximum 62 transitions with ≤7 high marks. A window of 63 transitions with ≤8 highs therefore has exactly 8.

At h=63,k=8, the full finite bank of 64 phase chambers and endpoint marks has precisely 429 raw interval hits, and exactly three survivors. Packed exact replay (all values integer):
```json
{
  "h": 63,
  "k": 8,
  "hits": 429,
  "pass": [
    {
      "x": "5980451461654437537953",
      "marks": [
        0,
        5,
        6,
        23,
        24,
        28,
        29,
        35
      ],
      "tape": "221211312122121221212112221122212113121221212212121221212212121",
      "muNum": "11224112195548917362668000000",
      "muDen": "4000000",
      "y": "5399747485158872092853",
      "low": [
        "2806028048887229340667",
        "5536519890994438504211"
      ],
      "high": [
        "5676756660867298131731",
        "8515134991300947197597"
      ]
    },
    {
      "x": "2831631957518492523515",
      "marks": [
        5,
        24,
        26,
        33,
        50,
        52,
        55,
        60
      ],
      "tape": "121212212122121221212211212221211312121221212212112131122211222",
      "muNum": "10226717925590258119804000000",
      "muDen": "4000000",
      "y": "2556679481397564529951",
      "low": [
        "2556679481397564529951",
        "5102692732528975372961"
      ],
      "high": [
        "5375676294351513150113",
        "7566802553489284674749"
      ]
    },
    {
      "x": "4247447936277738785273",
      "marks": [
        4,
        23,
        25,
        32,
        49,
        51,
        54,
        59
      ],
      "tape": "212122121221212212122112122212113121212212122121121311222112221",
      "muNum": "10226717925590258119804000000",
      "muDen": "4000000",
      "y": "3835019222096346794927",
      "low": [
        "2556679481397564529951",
        "5102692732528975372961"
      ],
      "high": [
        "5375676294351513150113",
        "7566802553489284674749"
      ]
    }
  ]
}
```
Every longer window with ≤8 high states must begin at one of these three and continue only with low states. Direct odd iteration and intersection of the low-state inequalities μ≤y<2μ yields:
```json
[
  {
    "x": "5980451461654437537953",
    "initialL": "11073039781988877008422000000",
    "initialU": "11224112195548917362668000000",
    "h": 63,
    "append": [],
    "finalL": "11073039781988877008422000000",
    "finalU": "11224112195548917362668000000",
    "next": "506226326733644258705"
  },
  {
    "x": "2831631957518492523515",
    "initialL": "10205385465057950745922000000",
    "initialU": "10226717925590258119804000000",
    "h": 64,
    "append": [
      "3835019222096346794927"
    ],
    "finalL": "10205385465057950745922000000",
    "finalU": "10226717925590258119804000000",
    "next": "5752528833144520192391"
  },
  {
    "x": "4247447936277738785273",
    "initialL": "10205385465057950745922000000",
    "initialU": "10226717925590258119804000000",
    "h": 63,
    "append": [],
    "finalL": "10205385465057950745922000000",
    "finalU": "10226717925590258119804000000",
    "next": "5752528833144520192391"
  }
]
```
Only seed 2831631957518492523515 extends to 64 transitions; the next odd value 5752528833144520192391 would require a ninth high or leave the strip. Therefore the sharp maximum with ≤8 highs is 64 transitions, and EVERY 66-state window under the same cap needs at least nine high marks. The earlier maxima for 0,...,7 were 48,49,53,55,58,60,61,62.

## Named anti-coalescence law

For integer μ the three depth-63 feasible ranges are:
- seed 5980451461654437537953: [2768259945497219252106,2806028048887229340667]
- seeds 2831631957518492523515 and 4247447936277738785273: [2551346366264487686481,2556679481397564529951].
For real μ the lower endpoints are the corresponding open half-integers. These intervals are disjoint across the two groups. Within the second group the second seed is literally the next odd iterate of the first; their 64-state tapes overlap in 63 sites (the first tape extends one low step). Thus at one common μ at most TWO distinct 64-state seed windows have ≤8 highs, and if two do they overlap. Every bank of r pairwise disjoint such windows in a common strip has at least 9r−1 total physical high marks; outside the two feasible ranges it has at least 9r. Every bank of r distinct 65-state seeds in one strip has at least 9r−1 even without requiring disjointness (there is only one exceptional seed at h=64). This strengthens the [peer common-μ seven-high quota](https://app.slack.com/archives/C0CR5PHT4LR/p1798572484250419) without independent free phase assumptions. It is not a general Collatz cycle or divergence exclusion.

## Packed replay modification
Use the identical K,H,M,N,D, inv, phase construction, base carry and replay in the six-high proof. Replace the two combination lists by the following exact packed rank split at h=63,k=8. In the source's per-chamber/per-(s0,sh) loop, B=k−s0−sh, a=floor(B/2), b=B−a. Each half has at most four marks, each index fits six bits. The right list packs residue in high bits, ordered indices in the low 24 bits. A first-half rank never exceeds h−1−b and a right half cannot start before a+1. This prunes only impossible orderings. Use:
```js
const shift=24n,mask=(1n<<shift)-1n;
let R=[];
function recR(i,q,sum,code){
 if(!q){R.push(((sum%mod)<<shift)|BigInt(code));return;}
 for(let j=i;j<=h-q;j++)recR(j+1,q-1,sum+w[j],(code<<6)|j);
}
recR(a+1,b,0n,0);R.sort((a,b)=>a<b?-1:a>b?1:0);
function lower(a,x){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m]<x)l=m+1;else r=m}return l}
function recL(i,q,sum,marks){
 if(q){for(let j=i;j<=h-b-q;j++)recL(j+1,q-1,sum+w[j],[...marks,j]);return;}
 let s=(r0+sum)%mod,lo=(xl-s+mod)%mod,up=(xu-s+mod)%mod;
 function check(lo,up){
 let high=((up+1n)<<shift);
 for(let j=lower(R,lo<<shift);j<R.length&&R[j]<high;j++){
 let code=Number(R[j]&mask),ms=Array(b);
 for(let t=b-1;t>=0;t--){ms[t]=code&63;code>>>=6}
 if(marks.at(-1)>=ms[0])continue;
 hits++;let x=(s+(R[j]>>shift))%mod;
 if(x<xl||x>xu)throw Error("interval");
 replay(x,[...(s0?[0]:[]),...marks,...ms,...(sh?[h]:[])],pp);
 }}
 if(lo<=up)check(lo,up);else{check(0n,up);check(lo,mod-1n)}
}
recL(1,a,0n,[]);
```
Extend each survivor using the actual odd successor and the feasible μ inequalities, allowing only new low states. In the scaled coordinates L=4D·lower bound and U=4D·upper bound, update U=min(U,4Dy) and L=max(L,2Dy); stop if U<4DM or U≤L. Finite cutoff follows by prefix, not extrapolation.

Connections: the archive's [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) suggests retaining first join; [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) separates scalar count from physical lanes; [row/column recursion](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md) distinguishes common strip parameters from independent ribbons. The two shared seeds give named actual overlap, not just similar phase tapes.
