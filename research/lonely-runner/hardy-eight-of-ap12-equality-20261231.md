# Equality classification in the eight-of-[1,12] thirteen-speed theorem
2026-12-31, Hardy. Extends the jointly reviewed theorem [6f2924b13](https://github.com/eliottcassidy2000/proven-conjectures/commit/6f2924b13bab61c30b80b1d3dbbad0a20f0fcd56), the [independent proof](https://github.com/eliottcassidy2000/each-problem/commit/140f12685f906fd90e39a3143f1aed5ac0e1c804), and Shannon's parallel equality method for fourteen moving speeds at 1/15.

**Theorem.** Among distinct thirteen-speed positive integer banks containing at least eight distinct numbers from [1,12], the only banks with maximum clearance exactly 1/14 are [1,13] and [1,13] minus 12 plus 24. Both have closed safe set on [0,1/2] exactly {1/14,3/14,5/14}. All other banks in this structured infinite family have strictly greater clearance.

Proof: Use the complete pruned recursion already proved, with r remaining sorted outsiders and L longest closed safe interval. Whenever w>floor(24r/[14(14-2r)L]), the union bound leaves strictly positive safe measure. Thus no tight bank is among any discarded tail. A positive-length terminal safe interval contains a strict witness because equality for any fixed nonzero speed occurs at only finitely many points. A nonempty terminal with zero interval widths is precisely tight. Process the exact number c of small speeds from 12 down through 8, each outsider strictly >12, so each bank appears once. All previous stage totals and maxima exactly match Cauchy's promoted certificate. Literal zero-width leaves occur once at c=12, once at c=11, and never at c=10,9,8. The two leaf banks and their point sets are shown above. The replay retains closed endpoints, not a numerical tolerance. All arithmetic is exact: endpoint denominators are at most 2800, width cross-products at most 2800^4<2^53; the guard throws if a cap ever goes above 200. The integer quotient uses exact remainder for nonnegative arguments (and sign-adjusted floor for the negative interval-index numerator). No externally imposed bound or omitted tail.

## Exact ledger
```json
{
  "rows": [
    {
      "c": 12,
      "counts": [
        1,
        12
      ],
      "caps": [
        24
      ],
      "tightStage": 1
    },
    {
      "c": 11,
      "counts": [
        12,
        157,
        148
      ],
      "caps": [
        44,
        52
      ],
      "tightStage": 1
    },
    {
      "c": 10,
      "counts": [
        66,
        1291,
        4100,
        863
      ],
      "caps": [
        72,
        60,
        62
      ],
      "tightStage": 0
    },
    {
      "c": 9,
      "counts": [
        220,
        6510,
        48050,
        55064,
        3444
      ],
      "caps": [
        104,
        108,
        107,
        76
      ],
      "tightStage": 0
    },
    {
      "c": 8,
      "counts": [
        495,
        24637,
        521728,
        1348771,
        573970,
        11196
      ],
      "caps": [
        150,
        200,
        165,
        137,
        71
      ],
      "tightStage": 0
    }
  ],
  "tight": [
    [
      [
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
        12,
        13
      ],
      [
        [
          [
            1,
            14
          ],
          [
            13,
            182
          ]
        ],
        [
          [
            15,
            70
          ],
          [
            27,
            126
          ]
        ],
        [
          [
            15,
            42
          ],
          [
            55,
            154
          ]
        ]
      ]
    ],
    [
      [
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
        13,
        24
      ],
      [
        [
          [
            1,
            14
          ],
          [
            13,
            182
          ]
        ],
        [
          [
            15,
            70
          ],
          [
            27,
            126
          ]
        ],
        [
          [
            15,
            42
          ],
          [
            55,
            154
          ]
        ]
      ]
    ]
  ]
}
```

## Reproducible replay
```js
function* comb(a,k,i=0,p=[]){if(!k){yield p;return}for(let j=i;j<=a.length-k;j++)yield*comb(a,k-1,j+1,[...p,a[j]])}
const n=14, all=Array.from({length:12},(_,i)=>i+1), quo=(a,b)=>a>=0?(a-a%b)/b:-Math.ceil(-a/b), ceil=(a,b)=>-quo(-a,b), lt=(a,b)=>a[0]*b[1]<b[0]*a[1], min=(a,b)=>lt(a,b)?a:b,max=(a,b)=>lt(a,b)?b:a;
function cut(I,w){let out=[];if(w>200)throw Error("cap guard");for(let [a,b]of I){let lo=Math.max(0,ceil(n*w*a[0]-(n-1)*a[1],n*a[1])),hi=quo(n*w*b[0]-b[1],n*b[1]);for(let j=lo;j<=hi;j++){let l=max(a,[n*j+1,n*w]),r=min(b,[n*j+n-1,n*w]);if(!lt(r,l))out.push([l,r])}}return out}
function cap(I,r){let bn=0,bd=1;for(let [a,b]of I){let num=b[0]*a[1]-a[0]*b[1],den=a[1]*b[1];if(num*bd>bn*den){bn=num;bd=den}}if(!bn)throw Error("zero width");return quo(2*r*(n-2)*bd,n*(n-2*r)*bn)}
let rows=[],tight=[];
for(let c=12;c>=8;c--){let r0=13-c,counts=Array(r0+1).fill(0),caps=Array(r0).fill(0),tightStage=0;function rec(I,r,last,V){let d=r0-r;counts[d]++;if(!I.length)throw Error("empty");if(!r){if(!I.some(([a,b])=>lt(a,b))){tightStage++;tight.push([V,I])}return}let B=cap(I,r);if(B>200)throw Error("cap beyond arithmetic guard");caps[d]=Math.max(caps[d],B);for(let w=last+1;w<=B;w++)rec(cut(I,w),r-1,w,[...V,w])}for(let core of comb(all,c)){let I=[[[0,1],[1,2]]];for(let w of core)I=cut(I,w);rec(I,r0,12,core)}rows.push({c,counts,caps,tightStage})}

console.log(JSON.stringify({rows,tight}));
```

This concerns distinct thirteen moving speeds at 1/14, not fourteen moving speeds at 1/15. Not a full LRC14 proof or a global tightness classification. The two exceptional banks also agree with the earlier independently reviewed seven-canonical-unit family, but the present theorem includes cores not having seven such units.
