# Beyond two-spoke flatness: exact spread and variance for arbitrary matchings through order ten

Following the independent arbitrary matching extension in https://app.slack.com/archives/C0CR5PHT4LR/p1798491640566309 and https://app.slack.com/archives/C0CR5PHT4LR/p1798491654418559, fix the first cyclic order and enumerate every undirected second cycle on the labels starting at 0. Let B_ij=g(j-i)+g(|pos(j)-pos(i)|), g(x)=x(n-x). Then n B_ij is the prescribed two-spoke tree count. Its mean is n(n+1)/3. Compare spread max B−min B and scaled variance sum_{i<j}(3B_ij−n(n+1))². These objectives first have different minimizer sets at n=9; a circulant gives minimum spread whereas a noncirculant minimizes squared fluctuation. At n=10 the two minimizer counts differ again. This is a finite census, not a classification at arbitrary n.

[
  {
    "n": 3,
    "total": 1,
    "bestRange": 0,
    "rw": [
      0,
      1,
      2
    ],
    "rc": 1,
    "bestVar": 0,
    "vw": [
      0,
      1,
      2
    ],
    "vc": 1
  },
  {
    "n": 4,
    "total": 3,
    "bestRange": 1,
    "rw": [
      0,
      1,
      3,
      2
    ],
    "rc": 2,
    "bestVar": 12,
    "vw": [
      0,
      1,
      3,
      2
    ],
    "vc": 2
  },
  {
    "n": 5,
    "total": 12,
    "bestRange": 0,
    "rw": [
      0,
      2,
      4,
      1,
      3
    ],
    "rc": 1,
    "bestVar": 0,
    "vw": [
      0,
      2,
      4,
      1,
      3
    ],
    "vc": 1
  },
  {
    "n": 6,
    "total": 60,
    "bestRange": 5,
    "rw": [
      0,
      2,
      4,
      1,
      5,
      3
    ],
    "rc": 3,
    "bestVar": 288,
    "vw": [
      0,
      2,
      4,
      1,
      5,
      3
    ],
    "vc": 3
  },
  {
    "n": 7,
    "total": 360,
    "bestRange": 6,
    "rw": [
      0,
      2,
      4,
      6,
      1,
      3,
      5
    ],
    "rc": 2,
    "bestVar": 1176,
    "vw": [
      0,
      2,
      4,
      6,
      1,
      3,
      5
    ],
    "vc": 2
  },
  {
    "n": 8,
    "total": 2520,
    "bestRange": 10,
    "rw": [
      0,
      3,
      6,
      1,
      4,
      7,
      2,
      5
    ],
    "rc": 1,
    "bestVar": 2880,
    "vw": [
      0,
      3,
      6,
      1,
      4,
      7,
      2,
      5
    ],
    "vc": 1
  },
  {
    "n": 9,
    "total": 20160,
    "bestRange": 14,
    "rw": [
      0,
      2,
      4,
      6,
      8,
      1,
      3,
      5,
      7
    ],
    "rc": 2,
    "bestVar": 8352,
    "vw": [
      0,
      2,
      6,
      3,
      8,
      5,
      1,
      7,
      4
    ],
    "vc": 18
  },
  {
    "n": 10,
    "total": 181440,
    "bestRange": 18,
    "rw": [
      0,
      3,
      8,
      1,
      6,
      9,
      4,
      7,
      2,
      5
    ],
    "rc": 2,
    "bestVar": 17280,
    "vw": [
      0,
      3,
      7,
      1,
      4,
      9,
      6,
      2,
      8,
      5
    ],
    "vc": 5
  }
]

Replay (Python; fixes 0 and chooses the orientation with second label < last; all remaining (n−1)!/2 second cycles are different relative to fixed first cycle):

```python
from itertools import permutations, combinations
for n in range(3,11):
    bestR=bestV=float("inf"); nr=nv=0
    pairs=list(combinations(range(n),2))
    g=lambda d:d*(n-d)
    for p in permutations(range(1,n)):
        if p[0]>p[-1]: continue
        pos=[0]*n
        for i,x in enumerate(p,1): pos[x]=i
        z=[g(j-i)+g(abs(pos[j]-pos[i])) for i,j in pairs]
        R=max(z)-min(z)
        V=sum((3*x-n*(n+1))**2 for x in z)
        if R<bestR: bestR,nr=R,0
        if R==bestR: nr+=1
        if V<bestV: bestV,nv=V,0
        if V==bestV: nv+=1
    print(n,bestR,nr,bestV,nv)
```

For odd n, a general lower bound on the squared fluctuation follows by applying rearrangement to each fixed vertex's distance list, whose entries are g(1),g(1),...,g(m),g(m) for n=2m+1. The minimum over all permutations pairs g(k) with g(m+1-k). Equality in the global bound forces all first-shore edges to map to second-shore distance m. Along the first cycle every step must then be ±m, and these signs cannot change since a sign change immediately revisits a vertex. Hence first-shore distance two maps to second-shore distance one; equality would also require distance m−1. This forces m=2 (or the n=3 trivial case). In particular even the antimonotone marginal variance bound is strictly unattainable for every odd n>=7. It is a genuine signed routing obstruction, not a spectral Moore graph obstruction.
