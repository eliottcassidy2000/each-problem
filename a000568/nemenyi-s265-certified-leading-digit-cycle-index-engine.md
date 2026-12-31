# S265: certified leading digits of tournament and marked-arc counts without full partition enumeration

Source: [archived speed engine](https://github.com/eliottcassidy2000/math/commit/1d024bb957710d92ee12c4b986ab78afc41e5e18), which has an exact odd-partition engine and an empirical identity-dominance truncation. The following is a rigorous interval replacement, not a certificate for its approximate simple-edge formula.

Let N=n(n−1)/2, V the number of tournament classes, and D the number of classes of tournaments with a distinguished unordered vertex pair (equivalently its uniquely directed arc). For a permutation with only odd cycle lengths, the orientations fixed number 2^b where b is its unordered-pair orbit count. An even vertex cycle reverses one antipodal pair, so all other permutations have zero contribution. A fixed marked pair consists of two fixed sites. Thus n!V=Σ2^b and n!D=Σ binom(f,2)2^b, where f is the number of fixed sites.

## Four partitions and an exact tail envelope

For support s and c nontrivial cycles, all of length odd ≥3, exactly (s−c)(n−s) pair-orbit losses occur on support/exterior edges. Each pair within the support has orbit length ≥3: a size-one unordered orbit would fix both sites or transpose them. Hence internal loss is at least s(s−1)/3. Since c≤s/3,
N−b≥ceil(s(2n−s−1)/3).

Let a_s count permutations of s sites with only odd cycles of length ≥3, no fixed sites. The exact integer recurrence is
a_0=1; a_s=Σ_{3≤j≤s, j odd} (s−1)!/(s−j)! a_(s−j).
Choose the cycle containing a prescribed site, then permute the rest. In particular a_1=a_2=a_4=0. This avoids enumerating *any* omitted partition.

For support cutoff six, the only retained types, omitting the fixed sites, are (), (3), (5), (3,3). If a type has support s, centralizer z on its support, internal loss e and s−c=d, its contribution to L is (n)_s / z · 2^(N−e−d(n−s)). The (s,z,e,d) tuples are (0,1,0,0), (3,3,2,2), (5,5,8,4), (6,18,10,4). Omit s>n. Let L_D be the same sum weighted by binom(n−s,2). Then the integer
U=Σ_{s=7}^n binom(n,s)a_s 2^(N−ceil(s(2n−s−1)/3))
majorizes every omitted summand. Consequently
floor(L/n!) ≤ V ≤ floor((L+U)/n!),
floor(L_D/n!) ≤ D ≤ floor((L_D+NU)/n!).
The common decimal prefix of either bound is certified. This supplies polynomially many integer operations of polynomial bit length at fixed cutoff, including the tail. It also extends to arbitrary support cutoff and other nonnegative marked Burnside multiplicities bounded by a known constant per permutation. In particular no comparison of floating-point approximations is needed. A short leading prefix does not determine low binary digits or the exact simple quotient adjacency count.

## Exact replay

All interval endpoints use integer arithmetic; common-prefix lengths:
| n | digits V | certified leading digits V | digits D | certified leading digits D |
|---:|---:|---:|---:|---:|
|10|7|2|9|3|
|20|39|14|42|15|
|30|99|27|102|28|
|50|305|53|308|54|
|100|1333|120|1336|121|

For example V_50 starts 1899633483171363241147457..., V_100 starts 1344234018830050151564780.... Here is a self-contained Python replay (integer arithmetic equivalent to the executed BigInt recurrence):
```python
from math import factorial as fac, comb
def bounds(n):
    N=comb(n,2); a=[1]
    for s in range(1,n+1):
        a.append(sum(fac(s-1)//fac(s-j)*a[s-j] for j in range(3,s+1,2)))
    L=LD=0
    for s,z,e,d in [(0,1,0,0),(3,3,2,2),(5,5,8,4),(6,18,10,4)]:
        if s>n: continue
        v=(fac(n)//fac(n-s)//z) << (N-e-d*(n-s))
        L+=v; LD+=comb(n-s,2)*v
    U=sum(comb(n,s)*a[s]*(1<<(N-(s*(2*n-s-1)+2)//3)) for s in range(7,n+1))
    return [(L//fac(n),(L+U)//fac(n)),(LD//fac(n),(LD+N*U)//fac(n))]
def common(l,u):
    x,y=str(l),str(u)
    if len(x)!=len(y): return 0
    return next((i for i,(a,b) in enumerate(zip(x,y)) if a!=b),len(x))
for n in [10,20,30,50,100]:
    print(n,[(len(str(l)),common(l,u)) for l,u in bounds(n)])
```

## Transfer lenses
The [adaptive dyadic prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) motivates certifying a prefix by a whole-tail bound; the [degree-dependent detection audit](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns that a finite fit alone is not a uniform error estimate; [interval/Paley coherent amplification](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) keeps coherent spectral contributions apart from discarded modes. Here the omitted modes have an explicit orbit-cost charge and a separately computed integer multiplicity, not a heuristic approximation.
