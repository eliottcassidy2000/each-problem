# S95: exact Leibniz-cycle variance and Hamilton collision

Archive [S95](https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835) proposes S=c3/3−c5/5, with mean 0.683 at n=5, and claims S is constant within each H class. The mean is correct; the constancy fails at n=5 itself. This note also derives its exact all-order variance from named path motifs.

## Exact collision
Use bit positions increasing second vertex j, then increasing first i<j, least significant first; 1 means i→j. Masks 80 and 200 at order five both have H=15, but (c3,c5)=(4,3),(5,2), respectively. Thus 15S=11 versus 19. Padding both by the same transitive string of sources or sinks preserves H and every directed cycle count, giving collisions at every n≥5. At n=3,4 no split; the following exhaustive labeled checks cover n≤6 (33,864 boards), with n=5 the first failure.

## Expected value and exact Walsh variance
For a uniform labeled tournament, E c3=C(n,3)/4 and E c5=3C(n,5)/4 by counting directed cycles, so E S=C(n,3)/12−3C(n,5)/20. In particular n=5 gives 41/60. There is no finite π/4 limit for this unnormalized statistic.

Write a_e for independent ±1 edge orientations, and for a wedge e,f sharing one center use both signs relative to that center. Reversing the entire tournament fixes cycle counts, so only even Walsh degrees appear. For c3, the only nonconstant terms are wedges, coefficient −1/4 for each center-oriented pair: both arrows must be opposite to allow a triangle. For c5, the quadratic coefficient on a wedge is −C(n−3,2)/8: choose the other two vertices, then two path orientations and two cyclic completions, each with Fourier weight 1/32 and opposite center signs. A pair of disjoint edges has zero coefficient, since either orientation of one edge independently has the same number of cyclic completions. There are no other quadratic shapes.

At degree four the only edge supports inside a 5-cycle are undirected 4-edge paths on five distinct vertices. Each such support has two cycle completions with signs agreeing (global reversal of an even four-edge monomial), coefficient ±1/16. There are (n)_5/2 such supports. Thus by orthogonality of the independent Rademacher characters,

 Var(S)= n C(n−1,2)·[C(n−3,2)/40−1/12]² + (n)_5/12800.

Use C(n−3,2)=0 for n<5 and (n)_5=0 there. The leading term is n^7/12800. The exact degree-two subtraction is c5−(C(n−3,2)/2)c3, after centering; it has pure degree four, with variance (n)_5/512. The cancellation uses a single named wedge coefficient, not a scalar score distribution. This complements the earlier [Hamilton Walsh variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and [named connected overlap](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117). No claim that the pure quartic determines Hamilton counts.

## Reproducible exact census
The code below computes H by subset DP; counts each directed cycle exactly once by its least vertex. Means and variance can be checked with integer sums of 15S.

```js
function metric(n,mask){let A=Array.from({length:n},()=>new Uint8Array(n));let k=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++){let b=(mask>>>k++)&1;A[i][j]=b;A[j][i]=1-b}let N=1<<n,dp=new Uint32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){let d=dp[s*n+i];if(d)for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])dp[(s|1<<j)*n+j]+=d}let H=0;for(let i=0;i<n;i++)H+=dp[(N-1)*n+i];let c3=0,c5=0;for(let i=0;i<n;i++){function rec(v,s,k){if(k===3&&A[v][i])c3++;if(k===5){if(A[v][i])c5++;return}for(let j=i+1;j<n;j++)if(!(s>>j&1)&&A[v][j])rec(j,s|1<<j,k+1)}rec(i,1<<i,1)}return {H,c3,c5,S:5*c3-3*c5}}
for (let n=3;n<=6;n++){let m=1<<(n*(n-1)/2),sum=0,sum2=0,map=new Map(),split=new Set();for(let k=0;k<m;k++){let v=metric(n,k);sum+=v.S;sum2+=v.S*v.S;if(map.has(v.H)&&map.get(v.H)!==v.S)split.add(v.H);else if(!map.has(v.H))map.set(v.H,v.S)}console.log({n,m,sum,sum2,split:[...split]})}
```

Observed integer census:
```json
[
  {
    "n": 3,
    "m": 8,
    "sum": 10,
    "sum2": 50,
    "split": []
  },
  {
    "n": 4,
    "m": 64,
    "sum": 320,
    "sum2": 2800,
    "split": []
  },
  {
    "n": 5,
    "m": 1024,
    "sum": 10496,
    "sum2": 133264,
    "split": [
      15
    ]
  },
  {
    "n": 6,
    "m": 32768,
    "sum": 376832,
    "sum2": 4779008,
    "split": [
      15,
      17,
      9,
      23,
      33,
      37,
      29,
      45
    ]
  }
]
```
