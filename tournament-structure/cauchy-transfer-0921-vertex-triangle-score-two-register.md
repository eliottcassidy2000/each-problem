# Transfer 921: the joint vertex score/triangle register has a sharp six-site threshold

Historical source: [S18, six abstract patterns](https://github.com/eliottcassidy2000/math/commit/35709e9cd15868e49d970a727877aaacc6fe516a). Its dual-habitation and profile-determinacy themes suggest retaining the joint root/vertex information rather than the marginal histogram.

## Exact all-order two-register identity
Let S be the skew adjacency, s=S1, d_i=(n−1+s_i)/2 the outdegree, and t_i the number of directed triangles containing vertex i. Put c=sum t_i/3 and C_n=n(n²−1)(n²−9)/160. Define
```
R(T)=1+2c+4 binom(c,2)−4 sum_i binom(t_i,2)
     +2C_n+[sum_i (4t_i−(n²−1−s_i²)/2)²−(n²−6)sum_i s_i²]/16.
```
Then
```
R(T)=1+2(c3+c5)+4d3
```
where c3,c5 are directed cycle counts and d3 counts unordered disjoint triangle pairs. Thus for n<=6, H=R(T), and for n=7 the only missing term is H−R(T)=2c7. In particular the unmarked multiset of paired readings (d_i,t_i) determines H through order six. No arc-wise triangle profile or full spectrum is needed. It does not suffice at order seven.

Proof: if O is the out-shore of i, triangle completions are exactly arcs from O to the in-shore. Hence
```
t_i = sum_{u in O} d_u−binom(d_i,2)
    = (n²−1−s_i²+2(Ss)_i)/8.
```
Inclusion-exclusion on triangle pairs gives d3=binom(c,2)−sum binom(t_i,2)+o2, where o2 counts pairs sharing an edge. Combining with the earlier [all-order irregular trace correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832),
```
c5+2o2=C_n+(||Ss||²−(n²−6)||s||²)/32,
```
proves the formula. The odd-cycle packing identity then gives the claimed H thresholds by physical vertex budget. At n=7 there is room for a single 7-cycle, but not a disjoint triangle plus 5-cycle.

## Both sharp failures
For n=5, take upper-triangular masks 40 and 41 (a set bit points from smaller to larger vertex, lexicographic pair order). Their separate degree and vertex-triangle histograms both match:
```
degrees sorted: 1,2,2,2,3
triangle incidence sorted: 2,2,2,3,3
mask 40: d=(1,2,2,2,3), t=(3,2,2,2,3), H=15
mask 41: d=(2,1,2,2,3), t=(3,2,2,3,2), H=13.
```
The *pairing* of readings is essential. Exhaustive controls through n=4 find no such failure. At n=7 even the joint named score/triangle vectors agree on the two circulant tournaments with steps {1,2,3} and {1,2,4}: regular degree 3, t_i=6 everywhere. The Hamilton counts are 175 and 189 and c7=17 and 24, respectively. This is exactly the new seven-site term, not the first appearance of disjoint triangle pairs.

## Two further corrections to the reflection
The graph of orthogonal standard A-type roots is indeed KG(n,2) on unoriented root lines, but when shared endpoints conflict, a simultaneous wireless round is a *clique* of KG(n,2), or independent set of its complement J(n,2). The least rounds for all unordered pairs is the edge chromatic index of K_n: n−1 for even n, n for odd n, by the elementary round-robin factorization and the per-round matching capacity. The Kneser chromatic number n−2 solves a different problem here. Also the skew generator E_ij−E_ji has a natural *index bijection* with the positive root e_i−e_j; it is not literally a positive-root vector in the standard Cartan decomposition of sl(n). These distinctions preserve the useful geometric correspondence without transferring a false scheduling or Lie-algebra assertion.

## Exact replay
```python
from itertools import combinations
from collections import defaultdict
from fractions import Fraction
def H(A):
    n=len(A); D=[[0]*n for _ in range(1<<n)]
    for i in range(n): D[1<<i][i]=1
    for mask in range(1,1<<n):
        for i in range(n):
            if D[mask][i]:
                for j in range(n):
                    if A[i][j] and not mask>>j&1:
                        D[mask|1<<j][j]+=D[mask][i]
    return sum(D[-1])
def board(n,m):
    A=[[0]*n for _ in range(n)]
    for q,(i,j) in enumerate(combinations(range(n),2)):
        if not m>>q&1: i,j=j,i
        A[i][j]=1
    return A
count=0
for n in range(3,7):
    E=n*(n-1)//2; hist=defaultdict(set)
    for m in range(1<<E):
        A=board(n,m); d=list(map(sum,A)); s=[2*x-n+1 for x in d]
        v=[sum((A[i][j]-A[j][i])*s[j] for j in range(n)) for i in range(n)]
        t=[(n*n-1-s[i]**2+2*v[i])//8 for i in range(n)]
        c=sum(t)//3
        Q=Fraction(n*(n*n-1)*(n*n-9),160)+Fraction(sum(x*x for x in v)-(n*n-6)*sum(x*x for x in s),32)
        h=H(A)
        assert h==1+2*c+2*c*(c-1)-2*sum(x*(x-1) for x in t)+2*Q
        hist[tuple(sorted(d)),tuple(sorted(t))].add(h); count+=1
    if n<=4: assert all(len(v)==1 for v in hist.values())
    if n==5: assert hist[(1,2,2,2,3),(2,2,2,3,3)] >= {13,15}
assert count==33864
for steps,expected in [({1,2,3},175),({1,2,4},189)]:
    A=[[int((j-i)%7 in steps) for j in range(7)] for i in range(7)]
    assert H(A)==expected
```
Exactly 33,864 labeled orientations through n=6, plus two named seven-site controls. The sharp threshold concerns the low-order Hamilton register, not a general solution of Chan–Pak.
