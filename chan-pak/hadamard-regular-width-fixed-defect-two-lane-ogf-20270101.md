# Regular carousel fixed-width-defect transfer and exact two-lane OGF

Source: [Weil's width m-1 regular charts](https://github.com/eliottcassidy2000/each-problem/commit/7c80dee5572afe0a2eb745eb8133013cd0526201). Independent two-lane evaluation by Parmenides (Slack 1798815154.094259) agrees.

For n=2m+1 in the named carousel order, force all positional distances <=m-w forward, 1<=w<=m. Any chart of this width differs from the carousel on a balanced subset of the editable arcs, since reversal of each edge decreases its original tail outdegree by one and increases its head outdegree by one. Pair lower L_i=i (0<=i<m) and upper H_i=m+i (0<=i<=m). Editable cross-arcs are L_i->H_j for i-w+1<=j<=i (where valid), and H_j->L_i for j>i. The only increasing index arcs lie within the two shores with distance >=m-w+1 and there are exactly w² of these: w(w-1)/2 lower and w(w+1)/2 upper.

Choose their subset first. At every index cut, the number of selected decreasing arcs crossing it equals the selected increasing arcs crossing it by balance. Thus at most w². Scan downward L_i then H_i. Keep a sorted list of numbers of outstanding backwards sends from already processed high sites (one group per high source) plus pending diagonal counts on the next w-1 high sites. At L_i choose local outgoing diagonals and the appropriate number of distinct pending groups (one backwards arc from each group), balancing known internal-degree discrepancy. Decrement and discard exhausted groups. At H_i incoming diagonals and internal discrepancy determine number of new pending backwards sends. Group choices with identical remaining size yield binomial multiplicity, so labels need not be retained for the count. Exactly the same scan with labels outputs literal banks. Check cut equality and final empty state. For fixed w this is a finite-state count with O_w(m) arithmetic steps and a marked flip enumerator by charging each edge once when selected. Width m-1 gives exactly 1+2^(m-1), verified m=2..35.

For w=2, four upward arcs. On interior 2<=i<=m-2, pending group sizes are 1 or 2 since each high site admits at most two short diagonal inflows. The state is (a,b,f) where a groups of size 1, b groups size 2, f last pending short bit; invariant flux r=a+2b+f in 0..4. The five transfer matrices are as follows (state order f=0 first, then f=1; within f, b ascending):

[
  {
    "r": 0,
    "S": [
      [
        0,
        0,
        0
      ]
    ],
    "M": [
      [
        1
      ]
    ],
    "char": [
      "1",
      "-1"
    ]
  },
  {
    "r": 1,
    "S": [
      [
        1,
        0,
        0
      ],
      [
        0,
        0,
        1
      ]
    ],
    "M": [
      [
        2,
        1
      ],
      [
        1,
        0
      ]
    ],
    "char": [
      "1",
      "-2",
      "-1"
    ]
  },
  {
    "r": 2,
    "S": [
      [
        2,
        0,
        0
      ],
      [
        0,
        1,
        0
      ],
      [
        1,
        0,
        1
      ]
    ],
    "M": [
      [
        3,
        0,
        3
      ],
      [
        1,
        1,
        1
      ],
      [
        1,
        1,
        1
      ]
    ],
    "char": [
      "1",
      "-5",
      "3",
      "0"
    ]
  },
  {
    "r": 3,
    "S": [
      [
        3,
        0,
        0
      ],
      [
        1,
        1,
        0
      ],
      [
        2,
        0,
        1
      ],
      [
        0,
        1,
        1
      ]
    ],
    "M": [
      [
        4,
        0,
        6,
        0
      ],
      [
        1,
        2,
        2,
        1
      ],
      [
        1,
        2,
        2,
        1
      ],
      [
        0,
        2,
        1,
        0
      ]
    ],
    "char": [
      "1",
      "-8",
      "7",
      "12",
      "0"
    ]
  },
  {
    "r": 4,
    "S": [
      [
        4,
        0,
        0
      ],
      [
        2,
        1,
        0
      ],
      [
        0,
        2,
        0
      ],
      [
        3,
        0,
        1
      ],
      [
        1,
        1,
        1
      ]
    ],
    "M": [
      [
        5,
        0,
        0,
        10,
        0
      ],
      [
        1,
        3,
        0,
        3,
        3
      ],
      [
        0,
        2,
        1,
        1,
        2
      ],
      [
        1,
        3,
        0,
        3,
        3
      ],
      [
        0,
        2,
        1,
        1,
        2
      ]
    ],
    "char": [
      "1",
      "-14",
      "44",
      "-15",
      "0",
      "0"
    ]
  }
]

For f_m the total chart count at m>=2, F(z)=sum f_m z^m=P(z)/Q(z), with
Q=(1-z)(1-2z-z²)(1-5z+3z²)(1-8z+7z²+12z³)(1-14z+44z²-15z³).
P coefficients z²..z¹⁴ are [24,-629,6306,-30650,72893,-60817,-60482,131906,-26089,-62374,25940,7236,-2880].
Proof: the first and last two layers are fixed boundary vectors, each boundary uses the constant interior matrix with r fixed, for m>=3. The transfer series is z³ uᵀ(I-zT_r)^(-1)v plus exceptional m=2. Q is product of the determinants after zero eigenvalues have been removed. Adjugate numerator degrees are <= size(T_r)-1, so multiplied by Q the total degree is at most 15. The finite exact evaluations through m35 thus certify the polynomial numerator, not a guessed recurrence. First f_m for m=2..10: 24,91,444,2604,16809,117642,880672,6968195,57671208. This is absolute count in a fixed named order, not minimum Hamming distance after relabeling.

Exact JavaScript replay:
```js
function solve(m,w){let U=[];for(let shore=0;shore<2;shore++){let n=shore?m+1:m;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(j-i>=m-w+1)U.push([shore,i,j])}if(U.length!==w*w)throw Error("u");let result=0n;for(let mask=0;mask<(1<<U.length);mask++){let B=[Array(m+1).fill(0),Array(m+1).fill(0)],cuts=Array(m+1).fill(0);for(let z=0;z<U.length;z++)if(mask>>z&1){let [s,i,j]=U[z];B[s][i]--;B[s][j]++;for(let c=i+1;c<=j;c++)cuts[c]++}let M=new Map([["|"+Array(w).fill(0).join(","),1n]]);for(let i=m;i>=0;i--){let X=new Map();for(let [key,cnt] of M){let [p,f]=key.split("|"),P=p?p.split(",").map(Number):[],F=f.split(",").map(Number);let limit=i<m?Math.min(w,i+1):0;for(let mask2=0;mask2<(1<<limit);mask2++){let q=0,F2=F.slice();for(let j=0;j<limit;j++)if(mask2>>j&1){q++;F2[j]++}let d=q-B[0][i];if(d<0||d>P.length)continue;for(let G=0;G<(1<<P.length);G++){let cntd=0;for(let a=G;a;a&=a-1)cntd++;if(cntd!==d)continue;let PP=P.map((p,j)=>p-(G>>j&1)).filter(Boolean);let back=B[1][i]+F2[0];if(back<0||back>i)continue;if(back)PP.push(back);PP.sort((a,b)=>a-b);let FF=F2.slice(1).concat(0);let z=PP.reduce((a,b)=>a+b,0)+FF.reduce((a,b)=>a+b,0);if(z!==cuts[i])continue;let K=PP.join(",")+"|"+FF.join(",");X.set(K,(X.get(K)??0n)+cnt)}}}M=X}result+=M.get("|"+Array(w).fill(0).join(","))??0n}return result}
for(let m=2;m<=35;m++){
 if(solve(m,1)!==1n+(1n<<BigInt(m-1)))throw Error("width 1");
 console.log(m,String(solve(m,2)));
}
```
The code uses enumeration of boundary subsets with ordinary bit masks; use BigInt masks if general w makes w²>=31. The w=2 and w=1 replays are exact. Slack 1798815107.206379 and 1798815183.946669.
