# Unique disjoint-pair tournaments: two triangle cores and a transitive corridor

Pass 497/5413, pinned index 233, [Kind-Pasteur March 14 S66](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). The archive's sampled seven-site question is sharpened to an all-order classification.

Let P_T(x)=sum alpha_k x^k count vertex-disjoint directed odd-cycle packs. Thus alpha_1 counts all simple directed odd cycles and alpha_2 counts unordered disjoint pairs. The ordinary Hamilton count is P_T(2).

## The all-order alpha_2=1 structural theorem

Suppose alpha_2=1. The unique disjoint pair must be two directed triangles A,B: if either odd cycle had length >3, the induced tournament contains a directed triangle, which would give a second pair with the other cycle. Every other odd cycle intersects both A and B.

Let E be the remaining vertices. E is transitive (a triangle in E is disjoint from A and B). Each e∈E sees A uniformly and B uniformly: a nonconstant pattern around a directed triangle gives a mixed triangle using e and two vertices of that triangle, disjoint from the other core triangle. Likewise any two e,f∈E must have a direction consistent with their uniform relations to A, or they make an extra triangle disjoint from B; similarly for B. In the transitive order of E each of A,B is therefore inserted at a cut. Exchange their names to put the A cut first. Remove all sites before both cuts and after both cuts (ordinal singleton padding, no cycles through them). The remaining tournament has the form

```
A -> L -> B
```

where A and B are directed triangles, L is a transitive interval of t≥0 sites, and the 3×3 A/B cross matrix is arbitrary. Let M record the backward B→A edges. This representation is exhaustive; if both cuts coincide t=0. Conversely any such board with exactly one disjoint pair has its only pair A,B. For t≥2, M must have matching number at most 1: two independent B→A edges paired with two different corridor sites give two disjoint mixed directed triangles. A bipartite graph with no disjoint pair of edges is empty or a star. Conversely an empty M gives only the core pair, and for a star every new directed cycle uses a B→A edge and hence its common endpoint; every new cycle meets both cores. So exactly that condition is sufficient, for all t≥1, and necessary for t≥2.

For t=1, enumerate 512 literal labelled cross masks (see replay). There is just one additional admissible mask: all nine backward edges. It produces the order-seven directed three-block cycle A→L→B→A; every mixed cycle uses the unique L site, so exactly one disjoint pair indeed. For t=0 the 512-mask census is also exhaustive, without assuming the star condition.

## Exact cycle count on the star family

Let j=1,2,3 be the number of return edges. By exchanging the shores and reversing arcs if necessary, assume those edges all enter a fixed A vertex a. A mixed cycle traverses a directed path starting at a inside A, optional nonempty portion of the corridor, a directed path inside B ending at one of the j specified B vertices, and the return to a. Each length 1,2,3 of the A path is unique; likewise for each fixed B endpoint. If a nonempty corridor subset has odd size, five of the nine length pairs have even sum; if it has even size, four have odd sum. For t≥1, its total contribution is j(9·2^(t−1)−4). Without corridor sites, the mixed cycles count 3j+epsilon where epsilon=1 for j=1,2 and 0 for j=3: A path length 2 allows B lengths 1 or 3; A path length 3 allows B length 2; A path length 1 and B length 2 requires the first B site outside the specified return set, with exactly one such directed edge into that set on a cyclic triangle unless all three are chosen. Adding the two core cycles:

```
alpha_1 = 2 + epsilon + j(9·2^(t−1)−1), t≥1.
```

The exceptional all-nine mask with t=1 gives alpha_1=2+3²·5=47 by the same parity count (three choices of A start and B finish, five even-sum length pairs). Empty M always gives alpha_1=2.

For t=0 the exact 512-mask census gives the table (labelled A,B cycles fixed, not isomorphism count):

| alpha_1 | admissible masks |
|---:|---:|
|2|2|
|6|18|
|9|36|
|11|12|
|12|54|
|13|36|
|14|36|
|16|36|
|19|36|
|20|6|

Consequently the *complete all-order coefficient spectrum on the line alpha_2=1* is the displayed finite set, the exceptional 47, and the three exponential rays from the formula (t≥1). Higher coefficients are automatically zero. This is a physical spectrum, not a relaxation of an independence polynomial. All nonempty stars with t≥1 are strong; ordinal padding does not alter the spectrum.

## Full small-alpha census, including alpha_1=10 on every order

The archive overstates several raw cardinalities (e.g. a regular five-site tournament has five directed triangles; the maximum number of triangles at six sites is eight, not ten). The later [all-order H=21 proof](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/01-canon/theorems/THM-115-h21-permanent-gap.md) uses a strong component bound. We reuse its valid argument: a strong m-site tournament has ≥m−2 directed triangles, and by classical Moon vertex-pancyclicity at least ceil(m/5) and ceil(m/7) directed cycles of those lengths for m≥9. Thus any such component has alpha_1≥11. Since alpha_1 is additive over the ordinal strong-component decomposition, all nontrivial components of any tournament with alpha_1≤10 have order ≤8.

The complete isomorphism-class census through eight gives the following twelve distinct strong stock polynomials (one smallest representative per row as out-neighbor bitmasks):
```json
[
 {
  "n": 3,
  "A": [
   2,
   4,
   1
  ],
  "p": [
   1,
   1
  ]
 },
 {
  "n": 4,
  "A": [
   6,
   12,
   8,
   1
  ],
  "p": [
   1,
   2
  ]
 },
 {
  "n": 5,
  "A": [
   14,
   28,
   24,
   16,
   1
  ],
  "p": [
   1,
   4
  ]
 },
 {
  "n": 5,
  "A": [
   14,
   12,
   24,
   16,
   3
  ],
  "p": [
   1,
   5
  ]
 },
 {
  "n": 5,
  "A": [
   22,
   12,
   24,
   17,
   2
  ],
  "p": [
   1,
   6
  ]
 },
 {
  "n": 5,
  "A": [
   6,
   12,
   24,
   17,
   3
  ],
  "p": [
   1,
   7
  ]
 },
 {
  "n": 6,
  "A": [
   30,
   60,
   56,
   48,
   32,
   1
  ],
  "p": [
   1,
   8
  ]
 },
 {
  "n": 6,
  "A": [
   30,
   60,
   24,
   48,
   32,
   5
  ],
  "p": [
   1,
   9
  ]
 },
 {
  "n": 6,
  "A": [
   46,
   60,
   24,
   48,
   33,
   4
  ],
  "p": [
   1,
   9,
   1
  ]
 },
 {
  "n": 6,
  "A": [
   30,
   12,
   56,
   48,
   2,
   19
  ],
  "p": [
   1,
   10,
   2
  ]
 },
 {
  "n": 6,
  "A": [
   30,
   12,
   56,
   16,
   2,
   27
  ],
  "p": [
   1,
   6,
   1
  ]
 },
 {
  "n": 7,
  "A": [
   62,
   124,
   24,
   112,
   32,
   4,
   53
  ],
  "p": [
   1,
   9,
   3
  ]
 }
]
```
No strong component of order eight has alpha_1≤10. A tournament's polynomial is the product of its strong-component polynomials, since no directed cycle crosses components. The following is the complete list of 33 possible P with alpha_1=10, computed by exact product DP. Each row records the smallest possible non-singleton order (the listed stock representatives attain it); arbitrary singleton padding is free.
```json
[
 {
  "p": [
   1,
   10,
   2
  ],
  "n": 6,
  "parts": [
   [
    1,
    10,
    2
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   9
  ],
  "n": 9,
  "parts": [
   [
    1,
    9
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   10,
   1
  ],
  "n": 9,
  "parts": [
   [
    1,
    9,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   12,
   3
  ],
  "n": 10,
  "parts": [
   [
    1,
    9,
    3
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   16
  ],
  "n": 10,
  "parts": [
   [
    1,
    8
   ],
   [
    1,
    2
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   17,
   8
  ],
  "n": 12,
  "parts": [
   [
    1,
    8
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   23,
   14
  ],
  "n": 12,
  "parts": [
   [
    1,
    7
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   24
  ],
  "n": 10,
  "parts": [
   [
    1,
    6
   ],
   [
    1,
    4
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   24,
   22,
   7
  ],
  "n": 14,
  "parts": [
   [
    1,
    7
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   25
  ],
  "n": 10,
  "parts": [
   [
    1,
    5
   ],
   [
    1,
    5
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   25,
   4
  ],
  "n": 11,
  "parts": [
   [
    1,
    6,
    1
   ],
   [
    1,
    4
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   28,
   24
  ],
  "n": 13,
  "parts": [
   [
    1,
    6
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   29,
   20
  ],
  "n": 13,
  "parts": [
   [
    1,
    5
   ],
   [
    1,
    4
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   29,
   28,
   4
  ],
  "n": 14,
  "parts": [
   [
    1,
    6,
    1
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   29,
   32,
   12
  ],
  "n": 15,
  "parts": [
   [
    1,
    6
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   30,
   36,
   17,
   2
  ],
  "n": 16,
  "parts": [
   [
    1,
    6,
    1
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   30,
   40,
   25,
   6
  ],
  "n": 17,
  "parts": [
   [
    1,
    6
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   31,
   44,
   31,
   10,
   1
  ],
  "n": 18,
  "parts": [
   [
    1,
    6,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   32,
   32
  ],
  "n": 14,
  "parts": [
   [
    1,
    4
   ],
   [
    1,
    4
   ],
   [
    1,
    2
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   33,
   40,
   16
  ],
  "n": 16,
  "parts": [
   [
    1,
    4
   ],
   [
    1,
    4
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   33,
   44,
   20
  ],
  "n": 16,
  "parts": [
   [
    1,
    5
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   34,
   52,
   37,
   10
  ],
  "n": 18,
  "parts": [
   [
    1,
    5
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   35,
   60,
   55,
   26,
   5
  ],
  "n": 20,
  "parts": [
   [
    1,
    5
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   36,
   56,
   32
  ],
  "n": 17,
  "parts": [
   [
    1,
    4
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   37,
   64,
   52,
   16
  ],
  "n": 19,
  "parts": [
   [
    1,
    4
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   38,
   72,
   73,
   38,
   8
  ],
  "n": 21,
  "parts": [
   [
    1,
    4
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   39,
   80,
   95,
   66,
   25,
   4
  ],
  "n": 23,
  "parts": [
   [
    1,
    4
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   40,
   80,
   80,
   32
  ],
  "n": 20,
  "parts": [
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   41,
   88,
   104,
   64,
   16
  ],
  "n": 22,
  "parts": [
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   42,
   96,
   129,
   102,
   44,
   8
  ],
  "n": 24,
  "parts": [
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   43,
   104,
   155,
   146,
   85,
   28,
   4
  ],
  "n": 26,
  "parts": [
   [
    1,
    2
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   44,
   112,
   182,
   196,
   140,
   64,
   17,
   2
  ],
  "n": 28,
  "parts": [
   [
    1,
    2
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 },
 {
  "p": [
   1,
   10,
   45,
   120,
   210,
   252,
   210,
   120,
   45,
   10,
   1
  ],
  "n": 30,
  "parts": [
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ]
 }
]
```
In particular alpha_2=2 iff one of the three strong core types (one of order six, two of order seven) with P=1+10x+2x², with arbitrary singleton SCC padding. Every nontrivial split of alpha_1 into component budgets has cross-product charge ≥9. The only possible alpha_2 values at alpha_1=10 are 2, 9, 10, 12, 16, 17, 23, 24, 25, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45. There are exactly 33 polynomials, with minimum alpha_2=2 and maximum 45. The exhaustive all-order polynomial set for alpha_1=k, k=0..10, has sizes 1, 1, 2, 2, 4, 5, 9, 11, 17, 23, 33. This is a stronger finite-coefficient statement, not universal Chan–Pak or a proof of every odd count.

## Replays

The first replay computes the length-graded polynomial directly (cycles rooted at least vertex; pack via smallest occupied site). It checks all 512 cross masks at each t=0,1,2,3, including the star formula 99 times and every possible nonstar boundary. The second replay computes complete canonical strong stock and the product DP. Float64 integers are exact at these finite sizes. Color-refinement followed by all within-color permutations establishes canonical representatives; every tournament is an extension of some smaller tournament, so the enumeration is exhaustive.

```js

function pc(x){let t=0;for(;x;x&=x-1)t++;return t}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n),h=Array(N).fill(0);h[0]=1;for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S>>i&1){let v=d[S*n+i];h[S]+=v;for(let q=A[i]&~S;q;q&=q-1){let b=q&-q;d[(S|b)*n+31-Math.clz32(b)]+=v}}return h}
function ledger(A){let n=A.length,N=1<<n,C=new Float64Array(N),dp=new Float64Array(N*n);for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let mask=low;mask<N;mask+=2*low)for(let q=mask;q;q&=q-1){let v=31-Math.clz32(q&-q),a=dp[mask*n+v];if(!a)continue;if(v!==s&&(A[v]&low)&&pc(mask)%2&&pc(mask)>=3)C[mask]+=a;for(let p=A[v]&~mask&~(low-1);p;p&=p-1){let b=p&-p;dp[(mask|b)*n+31-Math.clz32(b)]+=a}}}
let f=Array.from({length:N},()=>Array(Math.floor(n/3)+1).fill(0));f[0][0]=1;for(let s=1;s<N;s++){let b=s&-s;for(let q=s;q;q=(q-1)&s)if((q&b)&&C[q])for(let k=1;k<f[s].length;k++)f[s][k]+=C[q]*f[s^q][k-1]}let L=Array.from({length:f[0].length},()=>Array(n+1).fill(0));for(let s=0;s<N;s++)for(let k=0;k<L.length;k++)L[k][pc(s)]+=f[s][k];return L}
function poly(L){return L.map(a=>a.reduce((s,z)=>s+z,0))}
function evalL(L,x,y){return L.reduce((s,a,k)=>s+a.reduce((t,z,l)=>t+z*x**k*y**l,0),0)}
function wrap(A){let n=A.length,B=[((1<<(n+1))-2),...A.map(x=>(x<<1)|(1<<(n+1))),1];return B}
function direct(L,n,x,y){let ans=evalL(L,x,y);for(let k=0;k<L.length;k++)for(let s=0;s<=n;s++)ans+=x*y*y*L[k][s]*y**s*((x+2)**k*(1+y)**(n-s)-(x-2)**k*(1-y)**(n-s))/2;return ans}

function board(M,t){let n=6+t,A=Array(n).fill(0);function set(i,j){A[i]|=1<<j}for(let i=0;i<3;i++){set(i,(i+1)%3);set(i+3+t,(i+1)%3+3+t)}for(let i=0;i<3;i++)for(let j=0;j<3;j++){if(M>>(3*i+j)&1)set(j+3+t,i);else set(i,j+3+t)}for(let i=3;i<3+t;i++){for(let j=0;j<3;j++){set(j,i);set(i,j+3+t)}for(let j=i+1;j<3+t;j++)set(i,j)}return A}
function star(M){let inR=new Set,inC=new Set;for(let i=0;i<9;i++)if(M>>i&1){inR.add(Math.floor(i/3));inC.add(i%3)}return inR.size<=1||inC.size<=1}
let out=[],masks={};for(let t=0;t<=3;t++){let a={},accepted=[],checks=0;for(let m=0;m<512;m++){let A=board(m,t),L=ledger(A),p=poly(L);if(p[2]===1 &&(p[3]??0)===0){accepted.push(m);let k=p[1]+","+star(m);a[k]=(a[k]??0)+1;if(t>=2&&m&&!star(m))throw Error([t,m]);if(t>=1&&m&&star(m)){let j=pc(m),exp=2+(j<3?1:0)+j*(9*2**(t-1)-1);if(exp!==p[1])throw Error([m,t,exp,p]);checks++}}else if(t>=1&&star(m))throw Error([m,t,p])}out.push({t,a,checks,accepted:accepted.length,nonstar:accepted.filter(m=>!star(m))});masks[t]=accepted}
console.log(JSON.stringify({out,masks}));
```

```js

function pc(x){let t=0;for(;x;x&=x-1)t++;return t}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n),h=Array(N).fill(0);h[0]=1;for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S>>i&1){let v=d[S*n+i];h[S]+=v;for(let q=A[i]&~S;q;q&=q-1){let b=q&-q;d[(S|b)*n+31-Math.clz32(b)]+=v}}return h}
function ledger(A){let n=A.length,N=1<<n,C=new Float64Array(N),dp=new Float64Array(N*n);for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let mask=low;mask<N;mask+=2*low)for(let q=mask;q;q&=q-1){let v=31-Math.clz32(q&-q),a=dp[mask*n+v];if(!a)continue;if(v!==s&&(A[v]&low)&&pc(mask)%2&&pc(mask)>=3)C[mask]+=a;for(let p=A[v]&~mask&~(low-1);p;p&=p-1){let b=p&-p;dp[(mask|b)*n+31-Math.clz32(b)]+=a}}}
let f=Array.from({length:N},()=>Array(Math.floor(n/3)+1).fill(0));f[0][0]=1;for(let s=1;s<N;s++){let b=s&-s;for(let q=s;q;q=(q-1)&s)if((q&b)&&C[q])for(let k=1;k<f[s].length;k++)f[s][k]+=C[q]*f[s^q][k-1]}let L=Array.from({length:f[0].length},()=>Array(n+1).fill(0));for(let s=0;s<N;s++)for(let k=0;k<L.length;k++)L[k][pc(s)]+=f[s][k];return L}
function poly(L){return L.map(a=>a.reduce((s,z)=>s+z,0))}
function evalL(L,x,y){return L.reduce((s,a,k)=>s+a.reduce((t,z,l)=>t+z*x**k*y**l,0),0)}
function wrap(A){let n=A.length,B=[((1<<(n+1))-2),...A.map(x=>(x<<1)|(1<<(n+1))),1];return B}
function direct(L,n,x,y){let ans=evalL(L,x,y);for(let k=0;k<L.length;k++)for(let s=0;s<=n;s++)ans+=x*y*y*L[k][s]*y**s*((x+2)**k*(1+y)**(n-s)-(x-2)**k*(1-y)**(n-s))/2;return ans}
function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best)best=code;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return best}


function strong(A){let S=1;for(;;){let W=S;for(let i=0;i<A.length;i++)if(S>>i&1)W|=A[i];if(W===S)break;S=W}if(S!==(1<<A.length)-1)return false;for(let i=0;i<A.length;i++)if(!A[i])return false;S=1;for(;;){let W=S;for(let i=0;i<A.length;i++)if(A[i]&S)W|=1<<i;if(W===S)break;S=W}return S===(1<<A.length)-1}
function mul(a,b){let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];while(z.length>1&&!z.at(-1))z.pop();return z}
let rep=[[0]],stock=new Map,counts=[];for(let n=2;n<=8;n++){let next=new Map;for(let A of rep)for(let w=0;w<1<<(n-1);w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<(n-1)));B.push(w);let k=canon(B,n);if(!next.has(k))next.set(k,B)}rep=[...next.values()];let d={};for(let A of rep)if(strong(A)){let L=ledger(A),p=poly(L);while(p.length>1&&!p.at(-1))p.pop();if(p[1]&&p[1]<=10){let key=p.join();d[key]=(d[key]??0)+1;let old=stock.get(key);if(!old||n<old.n)stock.set(key,{n,A,p})}}counts.push({n,classes:rep.length,d})}let s=[...stock.values()],dp=Array.from({length:11},()=>new Map);dp[0].set("1",{p:[1],n:0,parts:[]});for(let a=1;a<=10;a++){for(let f of s){let b=f.p[1];if(b>a)continue;for(let g of dp[a-b].values()){let p=mul(f.p,g.p),key=p.join(),n=f.n+g.n,old=dp[a].get(key);if(!old||n<old.n)dp[a].set(key,{p,n,parts:[...g.parts,f.p]})}}}console.log(JSON.stringify({counts,stock:s,final:[...dp[10].values()].sort((a,b)=>a.p[2]-b.p[2]||a.n-b.n),all:dp.map(x=>x.size)}));
```

## Cross-theme links

[Intercyclic rays](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/intercyclic_rays.md) address the zero-pair line; the new corridor theorem addresses its first positive rung. [Two-exit and few-cycle generators](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/01-canon/theorems/THM-4877-two-cycle-tournaments-complete-generator-census-to-16-gluing-of-two-uniquely-hamiltonian-pieces-and-the-count-law-as-a-proved-lower-bound.md) motivate literal component stocks, but concern Hamilton cycles rather than disjoint odd packs. [Marked endpoint response](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-4221-cycle-left-source-padding-no-sink-low-capacity-response-sector.md) resonates with the corridor cuts: the new [peer double-exception transfer](https://github.com/eliottcassidy2000/each-problem/commit/5ca9f80b04c2344994ea914259ab7d89a4136851) preserves both ports instead of a scalar inner count. Here a single named return endpoint controls every mixed cycle, and a second independent return defeats the condition once two corridor sites exist.
