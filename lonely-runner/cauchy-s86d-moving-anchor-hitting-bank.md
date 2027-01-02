# Moving anchors recover dense phases, but no proper subbank always suffices

Transfer S86d, 2026-06-22. Actual source [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50505) and [LRCDenseCovers.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCDenseCovers.lean) prove the anchored denseSet inclusion in coverSet and its measure lift. This is an independent exact refinement, not a Lean rerun.

For finite integer E containing 0, let P(x) be its distinct phases mod 1. For e in E, define R_e(x) to mean a phase of E-e lies in [1-1/q,1). Then P(x) is 1/q-dense iff every R_e(x) holds. Indeed R_e is exactly the statement that the positive circular distance from the immediate distinct predecessor of ex to ex is at most 1/q. If there is only one distinct phase the unique circular gap is 1 and all reads fail (q>=2). Coincident labels are kept together, not mistaken for an admissible predecessor. Therefore D(E)=measure(intersection of these one-sector events) on one period. This does not require an independently sampled grid shift. In particular the source's phase-gap complement is also an equality: every named point with a right arc (0,1/q] empty is followed by a positive gap >1/q, including singleton phase sets.

Exact minimization: for each x let F(x) be the set of labels whose predecessor gap exceeds 1/q. A fixed bank B suffices pointwise iff it intersects every nonempty F(x). If E⊂[0,W], the entire collection of F(x) is given by the rational cuts j/(qd), 1≤d≤W, 0≤j≤qd, and the intervening midpoints. This follows because phases can only coincide or have distance 1/q at those cuts. Keep both cuts and midpoints for pointwise equality; for measure equality only midpoints are required. Drop duplicate masks and any mask containing another. The minimum is the literal finite hitting-set optimum.

For q=7, W=14, primitive E containing 0, k=8..13, exact exhaustive result (count by optimal bank size; zeros omitted). There are 9,892 shapes and 896 probes from 449 breakpoints including 1, with 1 identified with 0. 8,863,232 exact integer shape/probe comparisons. Every k admits a shape requiring ALL k labels, as witnessed by singleton failure masks for all of its labels. Some shapes require substantially fewer.

```json
{
  "rows": {
    "8": {
      "cnt": [
        0,
        0,
        0,
        0,
        0,
        32,
        465,
        1608,
        1326
      ],
      "shapes": 3431,
      "max": 8,
      "ex": {
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          7,
          8
        ],
        "solution": [
          0,
          1,
          2,
          3,
          4,
          5,
          7,
          8
        ],
        "minimal": [
          1,
          128,
          4,
          8,
          2,
          16,
          256,
          32
        ]
      }
    },
    "9": {
      "cnt": [
        0,
        0,
        0,
        0,
        0,
        4,
        27,
        254,
        1160,
        1558
      ],
      "shapes": 3003,
      "max": 9,
      "ex": {
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          7,
          8,
          9
        ],
        "solution": [
          0,
          1,
          2,
          3,
          4,
          5,
          7,
          8,
          9
        ],
        "minimal": [
          1,
          128,
          4,
          8,
          512,
          2,
          16,
          256,
          32
        ]
      }
    },
    "10": {
      "cnt": [
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        12,
        118,
        690,
        1181
      ],
      "shapes": 2002,
      "max": 10,
      "ex": {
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
        "solution": [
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
        "minimal": [
          1,
          32,
          8,
          4,
          256,
          2,
          128,
          64,
          16,
          512
        ]
      }
    },
    "11": {
      "cnt": [
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        17,
        61,
        265,
        656
      ],
      "shapes": 1001,
      "max": 11,
      "ex": {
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
          11
        ],
        "solution": [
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
          11
        ],
        "minimal": [
          1,
          2048,
          32,
          8,
          4,
          256,
          2,
          128,
          64,
          16,
          512
        ]
      }
    },
    "12": {
      "cnt": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        6,
        6,
        43,
        66,
        243
      ],
      "shapes": 364,
      "max": 12,
      "ex": {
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
        "solution": [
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
        "minimal": [
          1,
          64,
          256,
          512,
          128,
          1024,
          2,
          16,
          4,
          8,
          32,
          2048
        ]
      }
    },
    "13": {
      "cnt": [
        0,
        0,
        0,
        0,
        0,
        0,
        2,
        0,
        0,
        2,
        5,
        10,
        2,
        70
      ],
      "shapes": 91,
      "max": 13,
      "ex": {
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
          13
        ],
        "solution": [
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
          13
        ],
        "minimal": [
          1,
          64,
          8,
          256,
          512,
          2,
          128,
          1024,
          16,
          4,
          32,
          2048,
          8192
        ]
      }
    }
  },
  "checks": 8863232,
  "breakpoints": 449,
  "probes": 896
}
```

The theorem is all q, E; this census is bounded. Neither it nor source inclusion establishes general LRC.

Archive lenses: [Kronecker discrepancy and isolated tight points](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18132), [14Q apex majority shift](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48612), [Walsh degree / topology and named scopes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65728). [Root-mark concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md): retaining the actual root distinguishes recoverability from a single aggregate. Compare Lagrange's eight fixed shift mask census; the present bank rotates by actual phase labels, not by fixed equally spaced origins.

## Exact replay (JavaScript)
```js
console.log((function(){
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
const D=720720*7;let br=new Set;for(let d=1;d<=14;d++)for(let j=0;j<=7*d;j++)br.add(j*D/(7*d));let b=[...br].sort((a,b)=>a-b);
let probes=[...b.slice(0,-1).map(x=>2*x),...b.slice(0,-1).map((x,i)=>x+b[i+1])];let DD=2*D;
let p=probes.map(x=>Array.from({length:15},(_,e)=>e*x%DD));
let rows={},checks=0,wit={};
for(let k=8;k<=13;k++){let cnt=Array(k+1).fill(0),max=0,ex=null,shapes=0;
for(let mask=1;mask<(1<<15);mask+=2){let E=[];for(let i=0;i<15;i++)if(mask>>i&1)E.push(i);if(E.length!==k)continue;if(E.reduce(gcd)!==1)continue;shapes++;
let fs=new Set;for(let j=0;j<p.length;j++){
let s=E.map(e=>[p[j][e],e]).sort((a,b)=>a[0]-b[0]);let distinct=[];for(let a of s){if(distinct.length&&distinct.at(-1)[0]===a[0])distinct.at(-1)[1]|=1<<a[1];else distinct.push([a[0],1<<a[1]])}
let m=0;for(let i=0;i<distinct.length;i++){let g=distinct[i][0]-distinct[(i+distinct.length-1)%distinct.length][0];if(i===0)g+=DD;if(g*7>DD)m|=distinct[i][1]}
if(m)fs.add(m);checks++;
}
let keep=[...fs].sort((a,b)=>pop(a)-pop(b));let anti=[];for(let x of keep)if(!anti.some(y=>(x&y)===y))anti.push(x);
let n=0,sol;for(let v=1;v<=mask;v++)if((v&mask)===v&&anti.every(a=>a&v)){let c=pop(v);if(sol===undefined||c<n){n=c;sol=v}}
cnt[n]++;if(n>max){max=n;ex={E,solution:E.filter(e=>sol>>e&1),minimal:anti}}}
rows[k]={cnt,shapes,max,ex}}
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
return {rows,checks,breakpoints:b.length,probes:p.length}
})());
```
