# S277 / transfer 647 — compact strong increment window: exact linear mass and unavoidable collisions

Source stable session S243, 2026-11-10, chronological index 5294 in the frozen 5,415-session rotation (647th contiguous transfer, unchanged anchor S124). Historical source pinned at 7aa86d85a019c1b5744e217af7c38e608234b470: [THM-5112](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5112-compact-strong-vertex-increments-and-endpoint-gap-compiler.md), [S243 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session243_prime_gap_bridges_20261110/SYNTHESIS.md). Read THM-5110/5111 as well. The inherited physical pair is strong, one vertex deletion relates the graphs, and the difference is 2N. We only count that fixed constructor, not arbitrary tournaments.

## Theorem

Write L(N)=D(N)+2N, R(N)=D(N)+4N (D(1)=1), the source's actual compact outputs. For a=2,4 define the number of parameter occurrences (not distinct values)
A_a(X)= #{N>=1 : D(N)+aN<=X}.
Then
A_a(X) = X log((a+1)/a) + O(sqrt(X)).
In particular the two lists together have log(15/8) X + O(sqrt(X)) occurrences. Since every output is odd, at least (log(15/8)-1/2)X-O(sqrt(X))=0.128608659...X-O(sqrt(X)) of the occurrences must be repetitions past the first occurrence of each value. This is an unconditional linear collision tariff for the physical pair family. It neither bounds a specified point's occupancy nor proves Chan–Pak.

## 1. Binary transfer, directly from physical states

For N>=2, n=N-1=2^k+u (0<=u<2^k). Read the k lower bits of n, most significant first. At the rooted edge, U=2,D=1,E=0. A digit 1 appends O and a digit 0 appends Z (since U-1 doubles and adds 1 or 0). After either move E=0 or 1 respectively, so a zero digit at position i contributes floor(n/2^(i+1))+b_(i+1) to D, with b_i the bits of n. Therefore
D=1+sum_{i=0}^{k-1}(1-b_i)(floor(n/2^(i+1))+b_(i+1)).
In particular D is odd (the previous bit gives the parity of the prefix), consistent with source.
Let y= sum_{i=0}^{k-1}(1-b_i)2^(-i-1) = (2^k-1-rev_k(u))/2^k.
Then 1-k/2 <= D-ny <= 1+k. Indeed, for each selected zero position the fractional part of n/2^(i+1) is less than 1/2, and b_(i+1) is 0 or 1.
The upper output uses the same D and actual N=n+1, not a second choice of digits.

## 2. Digital rectangle tiling and a curved boundary count

Set x=n/2^k in [1,2). The 2^k points (x,y) occupy exactly one point in each rectangle of the partition with 2^floor(k/2) equal columns and 2^ceil(k/2) equal rows, because the first floor(k/2) binary bits of u and the first ceil(k/2) reversed-complement bits together fix all k bits. This is a literal named grid identity.

On this block the scaled count H_a/2^k differs from (a+y)x by O((k+1)/2^k), uniformly (a is fixed). Let F_a(t) be the area of {(x,y) in [1,2]×[0,1] : (a+y)x<=t}. The boundary is monotone; it intersects at most O(2^ceil(k/2)) grid cells, regardless of t, also when it is empty or hits the edge. Thus the grid count differs from 2^k F_a(t) by O(2^(k/2)). Allowing a shifted threshold t±O((k+1)/2^k) introduces at most O(k+1) additional error in the area count: integrating first along x gives a Lipschitz constant ≤1/a for F_a. Consequently the block contributes
2^k F_a(X/2^k)+O(2^(k/2)+k+1).
This is an all-threshold bound.

## 3. No dyadic oscillation in the leading coefficient

Summing the block area terms exactly, before the error estimates, is crucial:
sum_{k>=0} 2^k F_a(X/2^k)
= integral_{0<=y<=1} integral_{n>=1} 1[(a+y)n<=X] dn dy
= X log((a+1)/a) - 1 for X>=a+1.
Only blocks with 2^k=O(X) contribute, hence summed discrepancy O(sqrt(X)+log²X)=O(sqrt(X)). Add the special N=1 physical pair. This proves the theorem. Integrating the two sides separately and treating the paired outputs as independently selected would miss the fixed difference and the collision tariff.

## 4. Pair ratio distribution

Within complete dyadic blocks the empirical measure of (N/2^k,D/N) tends to uniform on [1,2]×[0,1] by the same grid and error. Hence R/L=(4+y)/(2+y)+o(1), with support [5/3,2], CDF at q in that interval equal to 1-(4-2q)/(q-1), and mean 1+2 log(3/2). This is the simultaneous joint observer, not a prime-pair prediction.

## Replay

Computed D via D(2j)=D(j), D(2j-1)=D(j)+j-(j mod 2), for j>=2, plus D(1)=D(2)=1. Independent bit-formula and error checks for all 1,048,575 N in [2,2^20]. Counted all parameter occurrences and distinct union for cutoffs:
[
  {
    "X": 1024,
    "L": 416,
    "R": 229,
    "distinct": 241,
    "duplicates": 404,
    "Lerr": 0.8037292972396699,
    "Rerr": 0.5010034542492008
  },
  {
    "X": 16384,
    "L": 6646,
    "R": 3659,
    "distinct": 3636,
    "duplicates": 6669,
    "Lerr": 2.8596687558347185,
    "Rerr": 3.0160552679872126
  },
  {
    "X": 262144,
    "L": 106306,
    "R": 58500,
    "distinct": 56752,
    "duplicates": 108054,
    "Lerr": 15.754700093355495,
    "Rerr": 4.256884287795401
  },
  {
    "X": 1048576,
    "L": 425181,
    "R": 233993,
    "distinct": 225636,
    "duplicates": 433538,
    "Lerr": 20.018800373421982,
    "Rerr": 10.027537151181605
  }
]

Reference pseudocode for exact integer replay:
```
D[1]=D[2]=1
for N=3..limit:
    j=(N+1)//2
    D[N]=D[N//2] if N is even else D[j]+j-(j%2)
for N=2..limit:
    n=N-1
    k=bit_length(n)-1
    W=0
    A=1
    for i=0..k-1:
        if bit(n,i)==0:
            W+=2^(k-1-i)
            A+=(n>>(i+1))+bit(n,i+1)
    assert A==D[N]
    assert (2-k)*2^k <= 2*(D[N]*2^k-n*W) <=(2+2*k)*2^k
for X in cutoffs:
    L=[D[N]+2*N for 1<=N<=X//2 if D[N]+2*N<=X]
    R=[D[N]+4*N for 1<=N<=X//2 if D[N]+4*N<=X]
    print(len(L),len(R),len(set(L+R)))
```
Archived mechanisms: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [physical interval preservation](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312). More particularly, compare the peer's [golden inverse-boundary orbit](https://github.com/eliottcassidy2000/each-problem/commit/ee6c3105d7c9d0201395d71702a8be7d61f971c2): finite addresses determine a tile only when both embedding marks are retained. Here two binary address halves, one reversed, give the exact rectangular observer. Neither computation supplies pointwise Hamilton-number coverage.
