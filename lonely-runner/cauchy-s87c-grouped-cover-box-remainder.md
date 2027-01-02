# S87c: exact grouped assignment-box Bonferroni and its remainder

Read [S87c checkpoint](https://github.com/eliottcassidy2000/math/commit/80df8573da8497b38941dae0108a73b08bc4da35), underlying commit [a1580cc4](https://github.com/eliottcassidy2000/math/commit/a1580cc4), and actual [LRCCoverBoxes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCCoverBoxes.lean). The actual file and original commit prove assignment-box containment and a loose union bound, not the stronger Vitali/individual-box theorems described in the checkpoint prose. No quasi-independence theorem is assumed.

For a time x let n_j count distinct named speeds in inner sector j (j=1,...,q-1). The source's assignment-box multiplicity is T_0=product_j n_j. It vanishes if any sector empty. Define for r>=0
T_r = [z^r] product_j (((1+z)^{n_j}-1)/z).
If all sectors occupied, T_r counts choices of r EXTRA named witnesses in addition to a nonempty choice per sector, with each subset counted once. (It is not a multiplicity of ordered assignments.) The pointwise exact identity is
1_{all occupied} = sum_r (-1)^r T_r.
For every h>=0 the truncated sum S_h=sum_{r<=h}(-1)^r T_r brackets the indicator from above for h even and from below for h odd. Moreover for occupied sectors,
S_h=1+(-1)^h sum_{0<=i_j<n_j, sum i_j>h} binom(sum i_j-1,h).
Proof: each factor equals sum_{i=0}^{n_j-1}(1+z)^i, hence the product is a sum of binomials (1+z)^{sum i_j}. Evaluate at -1 with only the all-zero i tuple surviving. For a partial sum of binomial coefficients use sum_{r=0}^h(-1)^r binom(s,r)=(-1)^h binom(s-1,h) for h<s and 0 for h>=s>0. An empty sector gives all zero identically. This is a grouped inclusion-exclusion with explicit nonnegative remainder, rather than brute force over intersections of assignment boxes.

If an anchored E has k distinct offsets, the anchor is never in an inner sector, so total extra witness degree is <=k-q. In particular the exact union cover p0 for q=7,k<=13 terminates after at most SIX correction layers. Integrating each T_r gives a rigorous alternating hierarchy on actual slow-time measure; no independence needed. Remainder disappears whenever a cell has at most h extra occupied marks. Raw assignment multiplicity can be exponentially larger than the indicator (product maximization), but grouping sharply prices the overlap rather than treating assignments as separate events.

## Bounded exact census

q=7, all 9,892 primitive anchored E⊂[0,14], sizes 8...13. Exact sector breakpoints and midpoint integration on common denominator D=5,045,040. 4,431,616 shape/cell checks, 748,918 full-cover cells; every pointwise alternating bracket and final integrated equality passes. The raw union bound's maximum excess is large, e.g. k13 an assignment-sum/true-cover ratio >27.2. Intermediate EVEN upper bounds are also genuinely loose: at k13 the maximal h2 upper is HIGHER than the maximal raw bound over the bank (alternating truncation does not guarantee monotonicity among the even truncations); h4 remains loose, and h6 is exact. At k12 and k13 actual cover maximizers are nonconsecutive, consistent with the earlier bounded anchored-grid census. These are bounded-family results, not a proof of the archived universal consecutive extremality claim.

Each maxUpper entry is the maximum unnormalized truncated mass over shapes, initialized at 0 for odd lower sums (so a null witness means all examined values <=0). maxGap is maximum absolute difference from exact cover. All exact mass numerators divide D; maxRatio is descriptive decimal with exact numerator/denominator in ratioE. Results:
```json
{
  "D": 5045040,
  "checks": 4431616,
  "coverCells": 748918,
  "results": {
    "8": {
      "n": 3431,
      "maxCover": 1650792,
      "coverWitness": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "maxUpper": [
        1969968,
        1650792
      ],
      "witness": [
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ]
      ],
      "maxGap": [
        876876,
        0
      ],
      "maxRatio": 2,
      "ratioE": {
        "E": [
          0,
          1,
          3,
          4,
          5,
          6,
          8,
          9
        ],
        "mass": 664664,
        "raw": 1329328
      },
      "rawCoverTotals": 0
    },
    "9": {
      "n": 3003,
      "maxCover": 2099526,
      "coverWitness": [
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
      "maxUpper": [
        4882878,
        1740024,
        2099526
      ],
      "witness": [
        [
          0,
          2,
          3,
          4,
          5,
          6,
          8,
          10,
          12
        ],
        [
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
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ]
      ],
      "maxGap": [
        3405402,
        996996,
        0
      ],
      "maxRatio": 3.9397590361445785,
      "ratioE": {
        "E": [
          0,
          1,
          3,
          5,
          6,
          8,
          12,
          13,
          14
        ],
        "mass": 262944,
        "raw": 1035936
      },
      "rawCoverTotals": 0
    },
    "10": {
      "n": 2002,
      "maxCover": 2545114,
      "coverWitness": [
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
      "maxUpper": [
        11363352,
        294356,
        2966964,
        2545114
      ],
      "witness": [
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          8,
          10,
          12
        ],
        [
          0,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          8,
          10,
          12
        ],
        [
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
        ]
      ],
      "maxGap": [
        9393384,
        5705700,
        996996,
        0
      ],
      "maxRatio": 6.380642296877312,
      "ratioE": {
        "E": [
          0,
          1,
          2,
          3,
          5,
          6,
          10,
          11,
          12,
          13
        ],
        "mass": 1135176,
        "raw": 7243152
      },
      "rawCoverTotals": 0
    },
    "11": {
      "n": 1001,
      "maxCover": 2933502,
      "coverWitness": [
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
      "maxUpper": [
        23991968,
        0,
        9695686,
        2564276,
        2933502
      ],
      "witness": [
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          8,
          9,
          10,
          12
        ],
        null,
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          8,
          9,
          10,
          12
        ],
        [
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
        [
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
        ]
      ],
      "maxGap": [
        21577556,
        20508488,
        7281274,
        917280,
        0
      ],
      "maxRatio": 10.182601466253496,
      "ratioE": {
        "E": [
          0,
          1,
          2,
          3,
          5,
          6,
          8,
          10,
          11,
          12,
          13
        ],
        "mass": 1667106,
        "raw": 16975476
      },
      "rawCoverTotals": 0
    },
    "12": {
      "n": 364,
      "maxCover": 3254966,
      "coverWitness": [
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
        12
      ],
      "maxUpper": [
        46986940,
        0,
        32214546,
        525292,
        3679676,
        3254966
      ],
      "witness": [
        [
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
          12
        ],
        null,
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          8,
          9,
          10,
          11,
          12
        ],
        [
          0,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        [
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
          12
        ],
        [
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
          12
        ]
      ],
      "maxGap": [
        43731974,
        54299518,
        29583554,
        7575022,
        764302,
        0
      ],
      "maxRatio": 16.691615938018817,
      "ratioE": {
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          8,
          9,
          10,
          11,
          12
        ],
        "mass": 2630992,
        "raw": 43915508
      },
      "rawCoverTotals": 0
    },
    "13": {
      "n": 91,
      "maxCover": 3438578,
      "coverWitness": [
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
        12,
        14
      ],
      "maxUpper": [
        81698708,
        0,
        95650226,
        0,
        10190012,
        3211828,
        3438578
      ],
      "witness": [
        [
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
        null,
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        null,
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        [
          0,
          2,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        [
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
          12,
          14
        ]
      ],
      "maxGap": [
        78288626,
        125538266,
        92826328,
        36151752,
        7366114,
        629370,
        0
      ],
      "maxRatio": 27.216566604034565,
      "ratioE": {
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "mass": 2823898,
        "raw": 76856808
      },
      "rawCoverTotals": 0
    }
  }
}
```

Archive lenses: [shift-pigeonhole budget](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28631), [contact graph vs analytic floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40161), [independent hidden cycle rank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67261). The [compactness versus construction concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md) distinguishes existence of cover assignments from a computable quantitative tightening. The grouped remainder supports low-degree moment budgeting but does not establish the required all-offset p0 margin or LRC.

## Exact JS replay
```js
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function binom(n,k){let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
let D=7*720720,M=2*D,br=new Set([0,D]);for(let d=1;d<=14;d++)for(let j=0;j<=7*d;j++)br.add(j*D/(7*d));let b=[...br].sort((a,b)=>a-b),rows=b.slice(0,-1).map((x,j)=>{let t=x+b[j+1];return Array.from({length:15},(_,e)=>Math.floor(7*(e*t%M)/M))});
let results={},checks=0,coverCells=0;
for(let k=8;k<=13;k++){let r=k-7,stats={n:0,maxCover:0,coverWitness:null,maxUpper:Array(r+1).fill(0),witness:Array(r+1).fill(null),maxGap:Array(r+1).fill(0),maxRatio:0,ratioE:null,rawCoverTotals:0};
for(let mask=1;mask<1<<15;mask+=2){let E=[];for(let e=0;e<15;e++)if(mask>>e&1)E.push(e);if(E.length!==k||E.reduce(gcd)!==1)continue;stats.n++;let mass=0,L=Array(r+1).fill(0);
for(let j=0;j<rows.length;j++){let n=Array(7).fill(0);for(let e of E)n[rows[j][e]]++;checks++;if(n.slice(1).some(x=>!x))continue;coverCells++;let w=b[j+1]-b[j];mass+=w;let pol=[1];for(let m of n.slice(1)){let q=Array(pol.length+m-1).fill(0);for(let a=0;a<pol.length;a++)for(let i=0;i<m;i++)q[a+i]+=pol[a]*binom(m,i+1);pol=q}
let v=0;for(let h=0;h<=r;h++){v+=((h%2)?-1:1)*(pol[h]||0);if(h%2===0&&v<1||h%2===1&&v>1)throw Error('wrong bracketing');L[h]+=w*v}
}
if(L[r]!==mass)throw Error('not exact');
if(mass>stats.maxCover){stats.maxCover=mass;stats.coverWitness=E}
for(let h=0;h<=r;h++){let d=Math.abs(L[h]-mass);if(d>stats.maxGap[h])stats.maxGap[h]=d;if(L[h]>stats.maxUpper[h]){stats.maxUpper[h]=L[h];stats.witness[h]=E}}
if(mass&&L[0]*stats.maxRatio<0)throw Error('nonsense');
if(mass&&(!stats.ratioE||L[0]*stats.ratioE.mass>stats.ratioE.raw*mass)){stats.ratioE={E,mass,raw:L[0]};stats.maxRatio=L[0]/mass}
}
results[k]=stats}
return {D,checks,coverCells,results}
})());
```
