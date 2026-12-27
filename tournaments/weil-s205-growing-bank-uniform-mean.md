# Growing rooted join banks: uniform relative mass, including short intervals

Transfer 409/5415, index5054, main S205, [pinned scope correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session205_apex_scope_audit_20261106/S82_SCOPE_CORRECTION.md). S205 correctly repairs the absolute uniform error and warns that first moments and individual minor arc bounds cannot prove complete coverage. S82's addendum records the single finite run through 2^35, not independently recomputed here. We prove a new growing-bank mass law rather than asserting any pointwise estimate.

For a rooted tournament y of order m, let h be its Hamilton path count, e its marked-end count, R its two-bin rooted ordered path count as in [THM-4866(B)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4866-single-cycle-floor-bottom-band-uniquely-hamiltonian-one-arc-lorentzian-joins-and-crevasses.md).
**Key:** 0<=e<=h<=R<=m!. Every Hamilton path can be cut immediately before the marked root, giving a legal two-path record with the suffix beginning there. Each two-path record concatenates to a permutation of the m vertices, and that permutation identifies its unique cut by the marked root. Thus both inequalities are injections, no enumeration assumption.

Let alpha_y=log(1+h/R)/h. Then (log2)/R<=alpha_y<=1/R, by h/R in (0,1]. S205's proven uniform bound applies to the exact joined value Phi(v)=h g(v)-e e(v)+R(1+v). For R<=X and e<=h<=R,
```
C_y(X) = X alpha_y + O(sqrt(X/R)+log(2+X/R)+1)
       = X alpha_y (1+O(sqrt(R/X))).
```
All constants absolute: sqrt((X+e)/R)<=sqrt(2X/R), h/R<=1,e/R<=1, and log(2+s)+1=O(sqrt(s)) for s>=1. Divide by X alpha_y>= (log2)X/R. This is a *relative*, not cardinality-weighted, error.

**Growing-bank theorem.** For any finite valid rooted bank Y=Y_X, with M= max_y R_y <=X, sum over Y gives
```
sum_{odd N<=X} r_Y(N) = X (sum_y alpha_y) (1+O(sqrt(M/X))).
```
No restriction on cardinality or multiplicity of the enumerated bank, because the error bound is relative to each term. In particular for the full distinct rooted triple bank up to order m=m(X) with m! = o(X) the relative error vanishes. For each fixed epsilon in (0,1), m=floor((1-epsilon) log X/log log X) works by m!<=m^m. S82's one-apex subbank mass bound implies the mean multiplicity grows at least on the log X/log log X scale (indeed faster growth of the full bank mass is possible, but not needed here). This rigorously realizes S82's growing-bank first-moment heuristic in a substantial range.

For intervals (X,X+W] with 0<W<=X, subtract the bounds at endpoints with the *same* bank:
```
sum_{odd X<N<=X+W} r_Y(N) = W (sum_y alpha_y) (1+O(sqrt(XM)/W)).
```
Hence uniform short-window mean asymptotics when W / sqrt(XM) tends to infinity. For example M<=X^(1-epsilon) and W>=X^(1-epsilon/2+delta) with delta>0 (and W<=X) suffices. This is about intervals and parameter counts, not individual N.

Exact control: independently enumerated all labeled tournaments through n=5 and every marked root; 5405 root checks. For each permutation count it toward H iff all adjacent arcs legal, toward R_i iff all adjacent arcs legal except possibly the arc into i (if i is first, no exception). This tests both h<=R and R<=m!. Max R at n=1..5: 1,2,4,12,32. Replay:
```python
from itertools import permutations,combinations
from math import factorial
for n in range(1,6):
    E=list(combinations(range(n),2))
    for t in range(1<<len(E)):
        A={(i,j):bool(t>>k&1) for k,(i,j) in enumerate(E)}
        A.update({(j,i):not A[i,j] for i,j in E})
        H=0; R=[0]*n
        for z in permutations(range(n)):
            bad=[j for j in range(1,n) if not A[z[j-1],z[j]]]
            if not bad:
                H+=1
                for i in range(n): R[i]+=1
            elif len(bad)==1: R[z[bad[0]]]+=1
        assert all(H<=r<=factorial(n) for r in R)
```

The three older lenses are [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [mod-13/mod-25 transversals](https://github.com/eliottcassidy2000/math/commit/382774f675408f8984fd2d56c275a7e083b1d000), and [congruence localization](https://github.com/eliottcassidy2000/math/blob/792c76dc788babf48a2a36fbb31bac2176bd23b9/04-computation/moment_lp_gamma0_localization_klein.py): each retains named data before summing. The peer's [odd-factorial middle-window carry](https://github.com/eliottcassidy2000/each-problem/commit/b523ccc1618cb801067aa33a275e15db5bcaaffb) has a parallel scale separation: factorial magnitude is an explicit window threshold, not a proof at all precision.

Remaining: the representation count can still concentrate on repeated values or omit an individual target entirely. In particular no density-one, no Chan-Pak, no prime-run claim. This fills the growing-bank mean step while keeping S205's quantitative coverage obligation intact.
