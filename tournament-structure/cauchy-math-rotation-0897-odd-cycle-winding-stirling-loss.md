# S92s transfer — exact multiplicity of odd cycle supports in transitive triangle inflations

**Proved, scoped.** Source: [S92s](https://github.com/eliottcassidy2000/math/commit/d59a767c0503139ca1a7705dbae5125ba4c593ef) discovers a genuine bug: recording an odd cycle as a vertex set deletes its multiplicity. Its phrase “contains K3” must mean the entire conflict graph equals K3 if H=7; a subgraph alone is insufficient. This note quantifies the loss on an infinite structured family. It does not settle Chan–Pak.

## 1. Marked winding gives the missing register

Take transitive fibers of sizes a,b,c>0 oriented cyclically A→B→C→A. On any fixed support with a',b',c' positive named vertices, a simple directed cycle winds j times about the quotient. Its consecutive runs in each fiber, with the cyclic cut immediately before an A-run, form an ordered partition into j nonempty sets. Inside each run the direction forces the unique increasing order. There are j! S(a',j) choices on the first fiber, and similarly on the other two, with S the Stirling number of the second kind. The same unrooted directed cycle has exactly j choices of the cut (one for each A-run). Consequently its multiplicity is

    M(a',b',c') = sum_{j=1}^{min(a',b',c')} (j!)^3 S(a',j) S(b',j) S(c',j)/j.

The support has no cycle if a fiber is absent. The j=1 term is always one; j=2 occurs iff all three multiplicities reach two. An odd support with multiple cycles therefore first appears at seven vertices, with multiplicities (3,2,2) in any order. The exact number there is 1+12=13, not one. Thus a cycle-support observer for the odd-cycle packing polynomial is exact iff min(a,b,c)=1 or (a,b,c)=(2,2,2).

Write H_support for the weighted independence polynomial formed by using only one vertex per odd cycle support, at activity 2, and H for actual Hamilton paths (the usual directed-odd-cycle packing identity). The exact loss bound is

    H-H_support >= 24 [C(a,3) C(b,2) C(c,2)
                     + C(a,2) C(b,3) C(c,2)
                     + C(a,2) C(b,2) C(c,3)].

Indeed, the one-cycle packs on these seven-site supports each lose twelve cycles of weight two. Every other loss is nonnegative; full multiplicity is a product over disjoint supports. If loss occurs, equality holds exactly when a+b+c<=8: at size 9 or more, there is also a nine-site support with at least two vertices in each fiber and hence more than one winding. At size seven or eight the only possible repeated odd supports have size seven, and no such support can pair with another odd cycle. At (3,2,2), the difference is exactly 24.

## 2. General determinant from the compressed word

For any fixed quotient tournament A with adjacency entries 0/1, put D=diag(e^{x_i}-1), D_-=diag(e^{-x_i}-1), and let the variables mark the actual fiber sizes. The full exponential generating function for the paths of its transitive-fiber blowups (include the empty word) is

    F(x)=1+1^T D(I-A D)^(-1)1
        = exp(sum_i x_i) det(I-A D_-)/det(I-A D).

The first expression follows by collapsing maximal runs of one label: a directed quotient word determines the order of runs; each nonempty run has exponential generating function e^{x_i}-1 because its internal order is forced. For the second, the matrix determinant lemma gives numerator det(I-AD+JD)=det(I+(I+A^T)D), since A+A^T=J-I. Factor I+D on the right and use D(I+D)^(-1)=-D_-, transpose and det(I+UV)=det(I+VU). All identities hold formally (constant denominators one).

This also follows from the exact winding register: -log det(I-AD) counts closed quotient words with the run multiplicity, and the odd-size part is half the difference of its evaluations at x and -x. The exponential of twice that odd part, times the unused labeled vertices, gives the same ratio. This makes explicit why the support-only logarithm fails.

For the cyclic triangle set P=(e^x-1)(e^y-1)(e^z-1). Then

    F=(e^{x+y+z}+P)/(1-P),
    H(a,b,c)=sum_{j>=0} (j!)^3 [
        S(a+1,j+1) S(b+1,j+1) S(c+1,j+1)
        + S(a,j) S(b,j) S(c,j)].

Use e^x(e^x-1)^j as the exponential generating function of j! S(a+1,j+1). This is a positive all-winding compiler, no unlabeled support collapse. In particular H(2,2,2)=45, H(3,2,2)=137. If all sizes >=2 then H>=45 termwise (monotonic Stirling numbers); if one is 1 then H=2+(2^b-1)(2^c-1). Thus neither 7 nor 21 occurs in this family. Modulo 8, H=2+product_i(2^{a_i}-1), since every j>=2 term contains (j!)^3. This is a sharp structural restriction on the transitive-triangle compiler, not a global count-spectrum obstruction.

## 3. Replay and provenance

Exact independent subset Hamilton-path DP and anchored cycle DP checked all 115 ordered triples 1<=a,b,c<=5 with a+b+c<=12, matching both formulas. Recreate the test using:

```python
from math import factorial
from functools import lru_cache
@lru_cache(None)
def S(n,k):
    if n==0:return int(k==0)
    if k<=0 or k>n:return 0
    return S(n-1,k-1)+k*S(n-1,k)
for a in range(1,6):
 for b in range(1,6):
  for c in range(1,6):
   n=a+b+c
   if n>12:continue
   L=[0]*a+[1]*b+[2]*c
   A=[[((i<j) if L[i]==L[j] else (L[j]-L[i])%3==1) for j in range(n)] for i in range(n)]
   @lru_cache(None)
   def paths(m,i):
    if m==1<<i:return 1
    return sum(paths(m^(1<<i),j) for j in range(n) if j!=i and (m>>j)&1 and A[j][i])
   @lru_cache(None)
   def anchored(m,i):
    if i==0:return int(m==1)
    if not m&1:return 0
    return sum(anchored(m^(1<<i),j) for j in range(n) if j!=i and (m>>j)&1 and A[j][i])
   full=(1<<n)-1
   assert sum(paths(full,i) for i in range(n))==sum(factorial(j)**3*(S(a+1,j+1)*S(b+1,j+1)*S(c+1,j+1)+S(a,j)*S(b,j)*S(c,j)) for j in range(min(a,b,c)+1))
   assert sum(anchored(full,i) for i in range(n) if A[i][0])==sum(factorial(j)**3*S(a,j)*S(b,j)*S(c,j)//j for j in range(1,min(a,b,c)+1))
```

Related archive mechanisms (distinct from the new winding loss): [Q4 paired-owner Stirling compiler](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/tournament_q4_paired_owner_stirling_compiler_thm3248.py), whose walk rational function is a special case of the determinant calculation; [permanent extraction from top run count](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/tournament_count_permanent_eth_20261130/README.md), where slot order is indispensable; [ordered Pisot substitution](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session128_triadic_pisot_feedback_20261031/pisot/README.md), where equal incidence spectra lose ordered words. [Lagrange's repeat-budget](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/lagrange-linear-repeat-budget-transitive-tournament-inflation.md) similarly keeps repeated ordered blocks for a dyadic truncation, whereas the present formula resolves all winding lengths exactly. 
