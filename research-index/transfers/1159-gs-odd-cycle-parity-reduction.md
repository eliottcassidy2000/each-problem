# Archive pass 1159 — collapse the GS odd-cycle parity register and locate first nonuniformity

Source [Opus S165](https://github.com/eliottcassidy2000/math/commit/7eca1f381cc3d482f6d8bea7efb72af5273388f3), index 895/raw 896. The native blue line complements all non-spine arcs of a fixed reflected Hamilton spine; it is not the whole physical single-arc cube modulo arbitrary labels. The [previous S165 analysis](https://github.com/eliottcassidy2000/each-problem/commit/ce3d98f4d8d177aec4022189cfaa385dbfc549ea) proves odd triangle bipartition and a pair-mark parity observer, and leaves the unconditional higher parity distribution open beyond nine vertices. We eliminate every unused secondary bit exactly, thereby finding the first failure of uniformity at eleven vertices.

## All-order reduction to one marked tournament

Use n=2m+1, spine 0→1→...→2m, center c=m, mirror pairs a_i=c-i,b_i=c+i (1<=i<=m) and the antipodal reversal F of nonconsecutive arcs. For a GS board, reflection is anti-automorphic. For i≠j its directed 2×2 contact matrix from pair i to j over F2 is
```
M_ij = [[x,y],[1+y,1+x]],  w_ij=x+y.
```
The w's form a tournament. Write e_i=A_(a_i,b_i), p_i=A_(c,b_i), and z_i=e_i+p_i in F2. Let P_j(w;i) be the parity of directed simple j-vertex paths of w ending at i, with P_1=1. The new identity is

 c_(2j+1)(T) mod2 = sum_i z_i P_j(w;i)

for every 1<=j<=m. In particular no second pair-contact register is needed at all once w and z are given.

Proof. Non-invariant odd cycles cancel under reflection followed by reversal. An invariant odd cycle includes c, runs through a sequence of distinct pair labels via one representative each, crosses from its last representative to its mirror and returns along the forced reflected sequence. In the column basis u=(1,1),v=(0,1), the pair matrix is upper triangular [[w,y],[0,1+w]], the initial central row is [1,p_i], and the terminal crossing column is [e_i,1]^T. Expand the product. The e-terminal contribution is e_i times forward-path parity; the p-initial contribution is p_i times reversed-path parity, equal after reversing the full sequence. Every other term comes from exactly one offdiagonal y (at most one upper-triangular switch); its coefficient is the product of w along the prefix and 1+w along the suffix. Because M_ji=J-M_ij^T gives y_ji=y_ij, reversing that sequence exchanges the two products while leaving y fixed. Distinct sequences reverse in pairs for j>=2, so these terms cancel identically. For j=1 no offdiagonal term occurs. This proves the formula and explains why the earlier conditional crossing-bit rank was already the rank of the *entire* varying state.

Under the native blue antipode F, w is changed to w' by reversing exactly successive-label edges, since on those pair contacts one same-shore arc stays fixed. All e_i toggle, while p_i toggles except p_1 because c→b_1 is on the spine. Thus z'=z+unit_1. We obtain the exact full parity difference formula

 Δ_j = sum_i z_i [P_j(w;i)+P_j(w';i)] + P_j(w';1).

In the uniform GS model w is uniform and z is independently uniform in F2^m: each pair edge quotient has one free bit, and the e_i remain separate fair bits after fixing all other choices. In particular the whole joint law is the image of just binom(m,2)+m independent bits instead of m². Each reduced configuration has multiplicity 2^(m(m−1)/2) in the GS cube.

Δ_1=1 always. Also Δ_2 (the 5-cycle parity change) is exactly a fair bit conditional on every w when m>=2: P_2 is indegree parity, and reversing a spanning path toggles indegree parity at exactly its two endpoints. Higher parities are not generally uniform, even unconditionally.

## First exact failure: n=11

The reduced histogram indexed by a bit mask with low bit Δ_2 (5-cycle), then Δ_3 (7-cycle), etc., is

[
  {
    "m": 2,
    "n": 5,
    "ranks": {
      "1": 2
    },
    "hist": [
      4,
      4
    ],
    "bias": []
  },
  {
    "m": 3,
    "n": 7,
    "ranks": {
      "2": 8
    },
    "hist": [
      16,
      16,
      16,
      16
    ],
    "bias": []
  },
  {
    "m": 4,
    "n": 9,
    "ranks": {
      "1": 4,
      "2": 20,
      "3": 40
    },
    "hist": [
      128,
      128,
      128,
      128,
      128,
      128,
      128,
      128
    ],
    "bias": []
  },
  {
    "m": 5,
    "n": 11,
    "ranks": {
      "1": 8,
      "2": 144,
      "3": 504,
      "4": 368
    },
    "hist": [
      2208,
      1952,
      1888,
      2016,
      1760,
      1888,
      2016,
      1952,
      2208,
      2336,
      2272,
      1888,
      2016,
      2016,
      2016,
      2336
    ],
    "bias": [
      [
        4,
        768
      ],
      [
        5,
        768
      ],
      [
        6,
        1280
      ],
      [
        7,
        -256
      ],
      [
        8,
        -1408
      ],
      [
        9,
        128
      ],
      [
        10,
        -128
      ],
      [
        11,
        384
      ],
      [
        12,
        128
      ],
      [
        13,
        -384
      ],
      [
        14,
        -128
      ],
      [
        15,
        1408
      ]
    ]
  },
  {
    "m": 6,
    "n": 13,
    "ranks": {
      "1": 4,
      "2": 132,
      "3": 4296,
      "4": 18000,
      "5": 10336
    },
    "hist": [
      71536,
      65392,
      63648,
      65568,
      63024,
      63696,
      68608,
      63648,
      65392,
      65136,
      69312,
      64384,
      67280,
      63024,
      64384,
      66464,
      65136,
      64688,
      62720,
      68608,
      63536,
      67280,
      65568,
      62720,
      64688,
      71536,
      66464,
      63584,
      63696,
      63536,
      63584,
      69312
    ],
    "bias": [
      [
        4,
        18432
      ],
      [
        6,
        18432
      ],
      [
        8,
        -6400
      ],
      [
        9,
        4352
      ],
      [
        10,
        6400
      ],
      [
        11,
        4352
      ],
      [
        13,
        -9216
      ],
      [
        15,
        53248
      ],
      [
        16,
        3840
      ],
      [
        17,
        31744
      ],
      [
        18,
        -3072
      ],
      [
        19,
        8192
      ],
      [
        20,
        2048
      ],
      [
        21,
        5888
      ],
      [
        22,
        2816
      ],
      [
        23,
        5376
      ],
      [
        24,
        5888
      ],
      [
        25,
        -2048
      ],
      [
        26,
        5376
      ],
      [
        27,
        -2816
      ],
      [
        28,
        8192
      ],
      [
        29,
        3072
      ],
      [
        30,
        31744
      ],
      [
        31,
        -3840
      ]
    ]
  }
]

The rows m=2,3,4 are uniform as previously reported. At m=5 the all-zero higher change vector occurs 2208 times out of 32768 reduced configurations, while mask four occurs 1760 times; equal multiplicities apply to each original GS configuration. The marginal Δ_4 (9-cycle) has signed Walsh sum 768 and expectation 3/128 for its parity sign, so P(Δ_4=0)=131/256. Δ_5 (11-cycle) has sign bias −11/256. Therefore the first loss of unconditional uniformity is precisely eleven physical vertices, not merely a conditional rank defect at nine. The rank histograms for m<=5 agree with the earlier crossing-only bank. At m=6 the 9-cycle sign bias is 18432/2097152=9/1024.

### Reproducible reduced exact census

```js
function simple(m){
 let E=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)E.push([i,j]);
 let N=1<<m,pc=Array.from({length:N},(_,s)=>s.toString(2).replace(/0/g,"").length),
 d=new Int32Array(N),paths=new Int32Array(m),hist=new Int32Array(1<<(m-1)),diff=new Int32Array(m),w=new Int32Array(m),wp=new Int32Array(m);
 function P(A){d.fill(0);paths.fill(0);for(let i=0;i<m;i++)d[1<<i]=1<<i;
  for(let s=1;s<N;s++){paths[pc[s]-1]^=d[s];for(let i=0;i<m;i++)if(d[s]>>i&1){
    let v=A[i]&~s;while(v){let b=v&-v;d[s|b]^=b;v^=b}
  }}return paths}
 for(let mask=0;mask<1<<E.length;mask++){
  w.fill(0);wp.fill(0);
  for(let j=0;j<E.length;j++){let [a,b]=E[j],x=mask>>j&1;w[x?a:b]|=1<<(x?b:a);
   let y=x^+(b===a+1);wp[y?a:b]|=1<<(y?b:a)}
  diff.set(P(w));P(wp);let offset=0;
  for(let j=1;j<m;j++){offset|=(paths[j]&1)<<(j-1);diff[j]^=paths[j]}
  let basis=[],im=[0];
  for(let i=0;i<m;i++){let x=0;for(let j=1;j<m;j++)x|=((diff[j]>>i)&1)<<(j-1);
   for(let b of basis)x=Math.min(x,x^b);if(x){basis.push(x);basis.sort((a,b)=>b-a);im=im.concat(im.map(y=>y^x))}}
  for(let j of im)hist[j^offset]+=1<<(m-basis.length);
 }return [...hist]
}
```

Separate direct checks: 24 explicitly built GS boards at each m=2..6, each before and after F, enumerate representative paths and last mirror-crossing directions directly, compare against the reduced identity at every j. All 960 tests match. A separate affine matrix DP retaining all secondary contacts gives exactly the same histograms with original multiplicity factors. No assumption of independent odd-cycle parities was used.

Three fresh archive lenses: [endpoint-marked terminal parity audit](https://github.com/eliottcassidy2000/math/commit/a33efa61776dec488300c10781ed17419e4cc72f) keeps the named seam bit; [two-chord reflection quotient certificate](https://github.com/eliottcassidy2000/math/commit/178d30b9f8634c8c1d352a76af713934c4d40cb2) also distinguishes a fixed spine chart from a quotient; [conference trade paired-star parity](https://github.com/eliottcassidy2000/math/commit/254c65608b9ac0d246c89eb0ee64453d53846ec5) shows why a paired support certificate matters. The [local-blue component theorem](https://github.com/eliottcassidy2000/each-problem/commit/d8fd909e193f612fd8051f75959502bab38e9ce8) is for single free chord flips; the present result is specifically for the global native antipode. Next: prove exact Walsh bias recurrences for the first obstructed marginal Δ_4 and determine whether any further marginal is fair at every m. No claim about all odd-cycle parity in non-GS boards or Chan–Pak.
