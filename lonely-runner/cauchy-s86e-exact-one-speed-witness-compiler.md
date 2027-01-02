# S86e: exact eventual-periodic one-speed witness compiler

Read actual [S86e](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50465), [event bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCEventMeasureBridge.lean), [concrete floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessFloorConcrete.lean) and [GOOD definition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean). These make the Bonferroni carrier concrete. The following is a sharper exact extension of that carrier for one remaining arbitrary integer speed, not a Lean replay.

**Theorem.** Let B be any finite union of intervals in one period with rational endpoints (isolated points are immaterial for measure), total length b, and common endpoint denominator D. For p>0 integer put W(p)=measure(B intersect {||px||>=1/14}). Let F(t) be the periodic primitive of the centered safe indicator on [0,1], with F(0)=0,
F(t)=(min(t,13/14)-1/14)_+ -(6/7)t.
For disjoint intervals [a_j,b_j] the exact law is
W(p)=(6/7)b + C(p mod D)/p,
C(r)=sum_j [F({r b_j})-F({r a_j})].
Proof by substitution in the integral, primitive periodicity and rational endpoints. For each residue r, the infimum across admissible positive p=r mod D is at its smallest admissible p if C(r)<0, and is 6b/7 in the limit if C(r)>=0. Since C(0)=0, the overall minimum is attained by one of the least positive representatives not in the finite forbidden bank, or by a multiple of D. Distinct additional speed may be required; forbidden P0 is simply skipped. A finite search over D residues gives the exact all-speed minimum, with no approximation and no upper bound on the new speed. If B is symmetric or r is negated, F(-t)=-F(t), so C(-r)=-C(r); this pairs the residual corrections and cuts the residue search nearly in half. Notice that this concerns measures, not pointwise boundary safety.

For B = GOOD(E) intersect safeSet(P0), compute its intervals by sorting cuts j/(7d) for nonzero absolute differences d of E and j/(14p) for p in P0. Midpoint evaluation identifies the correct cells; join adjacent accepted cells, reduce common denominator. On the normalized integer grid z mod D, 98D F(z/D)=7(max(0,min(14z,13D)-D))-84z. This exact tariff retains endpoint orientation rather than just number of components.

Examples: E={0,...,k-1}, P0={1,...,max(0,12-k)}. The following are complete all-p minima for p positive, outside P0. k=13 row is illustrative extra-speed test, not a 13-moving-speed configuration. All 6 residue ledgers scanned; independently integrated 1,212 actual appended-speed intersections via literal clipping, zero differences.

```json
[
  {
    "k": 8,
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "P0": [
      1,
      2,
      3,
      4
    ],
    "D": 5880,
    "components": 10,
    "len": 3288,
    "B": [
      [
        420,
        720
      ],
      [
        840,
        1365
      ],
      [
        1575,
        1820
      ],
      [
        2100,
        2184
      ],
      [
        2240,
        2730
      ],
      [
        3150,
        3640
      ],
      [
        3696,
        3780
      ],
      [
        4060,
        4305
      ],
      [
        4515,
        5040
      ],
      [
        5160,
        5460
      ]
    ],
    "bp": 11,
    "C": -296268,
    "min": [
      4663,
      10780
    ],
    "gcdSafeBase": 0.5591836734693878,
    "probes": 5880
  },
  {
    "k": 9,
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8
    ],
    "P0": [
      1,
      2,
      3
    ],
    "D": 2940,
    "components": 12,
    "len": 1560,
    "B": [
      [
        210,
        315
      ],
      [
        420,
        630
      ],
      [
        672,
        910
      ],
      [
        1050,
        1092
      ],
      [
        1120,
        1260
      ],
      [
        1320,
        1365
      ],
      [
        1575,
        1620
      ],
      [
        1680,
        1820
      ],
      [
        1848,
        1890
      ],
      [
        2030,
        2268
      ],
      [
        2310,
        2520
      ],
      [
        2625,
        2730
      ]
    ],
    "bp": 11,
    "C": -165480,
    "min": [
      31,
      77
    ],
    "gcdSafeBase": 0.5306122448979592,
    "probes": 2940
  },
  {
    "k": 10,
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
    ],
    "P0": [
      1,
      2
    ],
    "D": 2940,
    "components": 12,
    "len": 1650,
    "B": [
      [
        210,
        280
      ],
      [
        420,
        630
      ],
      [
        672,
        840
      ],
      [
        900,
        1092
      ],
      [
        1120,
        1260
      ],
      [
        1320,
        1365
      ],
      [
        1575,
        1620
      ],
      [
        1680,
        1820
      ],
      [
        1848,
        2040
      ],
      [
        2100,
        2268
      ],
      [
        2310,
        2520
      ],
      [
        2660,
        2730
      ]
    ],
    "bp": 11,
    "C": -137900,
    "min": [
      1415,
      3234
    ],
    "gcdSafeBase": 0.5612244897959183,
    "probes": 2940
  },
  {
    "k": 11,
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "P0": [
      1
    ],
    "D": 4410,
    "components": 13,
    "len": 2132,
    "B": [
      [
        315,
        378
      ],
      [
        630,
        756
      ],
      [
        840,
        945
      ],
      [
        1008,
        1170
      ],
      [
        1350,
        1575
      ],
      [
        1680,
        1890
      ],
      [
        2030,
        2380
      ],
      [
        2520,
        2730
      ],
      [
        2835,
        3060
      ],
      [
        3240,
        3402
      ],
      [
        3465,
        3570
      ],
      [
        3654,
        3780
      ],
      [
        4032,
        4095
      ]
    ],
    "bp": 12,
    "C": -271572,
    "min": [
      3193,
      8820
    ],
    "gcdSafeBase": 0.4834467120181406,
    "probes": 4410
  },
  {
    "k": 12,
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "P0": [],
    "D": 48510,
    "components": 13,
    "len": 27646,
    "B": [
      [
        0,
        3780
      ],
      [
        6930,
        8316
      ],
      [
        9240,
        10395
      ],
      [
        11088,
        12870
      ],
      [
        14850,
        17325
      ],
      [
        18480,
        19800
      ],
      [
        22330,
        26180
      ],
      [
        28710,
        30030
      ],
      [
        31185,
        33660
      ],
      [
        35640,
        37422
      ],
      [
        38115,
        39270
      ],
      [
        40194,
        41580
      ],
      [
        44730,
        48510
      ]
    ],
    "bp": 1,
    "C": -292096,
    "min": [
      10358,
      24255
    ],
    "gcdSafeBase": 0.5699031127602556,
    "probes": 48510
  },
  {
    "k": 13,
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "P0": [],
    "D": 32340,
    "components": 13,
    "len": 14310,
    "B": [
      [
        0,
        2310
      ],
      [
        5280,
        5544
      ],
      [
        6160,
        6930
      ],
      [
        7700,
        8580
      ],
      [
        10164,
        11550
      ],
      [
        12705,
        13200
      ],
      [
        15120,
        17220
      ],
      [
        19140,
        19635
      ],
      [
        20790,
        22176
      ],
      [
        23760,
        24640
      ],
      [
        25410,
        26180
      ],
      [
        26796,
        27060
      ],
      [
        30030,
        32340
      ]
    ],
    "bp": 1,
    "C": -252420,
    "min": [
      323,
      1078
    ],
    "gcdSafeBase": 0.4424860853432282,
    "probes": 32340
  }
]
```

Archive cross-connections: [reverse triangle grid-witness extraction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19280), [signed antipodal cycle index](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36751), [rapidity/topological lens](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63241). The [exact vs noisy trace concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) separates a marked endpoint read from error-only bounds. No arbitrary E or P minimum is asserted, and no general LRC conclusion follows.

## Runnable exact JavaScript
```js
console.log((function(){
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function lcm(a,b){return a/gcd(a,b)*b}
let ans=[];
for(let k=8;k<=13;k++){let E=Array.from({length:k},(_,i)=>i),P0=Array.from({length:12-k},(_,i)=>i+1);if(12-k<0)P0=[];
let W=Math.max(...E,...P0),D=14;for(let i=1;i<=W;i++)D=lcm(D,14*i);let cuts=new Set([0,D]);for(let d=1;d<=W;d++)for(let j=0;j<=14*d;j++)cuts.add(j*D/(14*d));let c=[...cuts].sort((a,b)=>a-b),B=[];
for(let i=0;i+1<c.length;i++){let t=c[i]+c[i+1],M=2*D;let y=E.map(e=>e*t%M).sort((a,b)=>a-b),gap=M-y.at(-1);for(let j=1;j<y.length;j++)gap=Math.max(gap,y[j]-y[j-1]);if(gap*7<=M||P0.some(p=>{let z=p*t%M;return 14*z<M||14*z>13*M}))continue;
if(B.length&&B.at(-1)[1]===c[i])B.at(-1)[1]=c[i+1];else B.push([c[i],c[i+1]])}
let g=B.flat().reduce((a,b)=>gcd(a,b),D);D/=g;B=B.map(x=>x.map(y=>y/g));let len=B.reduce((s,[a,b])=>s+b-a,0);
function F(z){return 7*Math.max(0,Math.min(14*z,13*D)-D)-84*z}
function C(p){let t=0;for(let [a,b] of B)t+=F(p*b%D)-F(p*a%D);return t}
let best=0,bp=D;
for(let r=1;r<=D;r++){let p=r;while(P0.includes(p))p+=D;let z=C(r);if(z*bp<best*p){best=z;bp=p}}
let num=84*len*bp+best,den=98*D*bp,gg=gcd(num,den);
ans.push({k,E,P0,D,components:B.length,len,B,bp,C:best,min:[num/gg,den/gg],gcdSafeBase:len/D,probes:D})}
return ans
})());
```
