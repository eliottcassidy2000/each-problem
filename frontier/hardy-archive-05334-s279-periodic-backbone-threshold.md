# S279 extension — exact periodic first failure of the shifted Burnside certificate

Source: [S279 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/cross/PROOF.md). Rotation index 5334/5413.

Let the exact backbone contain every odd length below an odd integer a (singletons neutral). For a residual multiset w, retain positive d_ij=min(w_i,w_j)-gcd(w_i,w_j) and R=#edges strictly above their positive minimum (R=0 if empty). Let N(a) be the least total residual length with R>=5. This is the first order at which the relaxed rational degree-four shifted moment interval has positive width. It is not a claim that the integer interval fails there, or an algorithmic lower bound for A000568.

**Theorem.** For every odd a>=29, N(a)=4a+Delta(a mod 3465), where Delta is an exactly computable finite table with values and multiplicities:
 
| Delta | odd representatives in one period |
|---:|---:|
|12|1155|
|16|462|
|18|462|
|20|792|
|22|99|
|24|99|
|26|132|
|28|264|

Proof. Choose the smallest odd multiple b of 3 >=a, so b-a<=4. The four distinct lengths b,b+2,b+4,b+6 have a unique minimum defect b-3 (edge b,b+6); every other defect exceeds it. Thus N<=4a+28. Five or more residual cycles cost at least 5a>4a+28. Three or fewer have at most three edges, and four with repetition have at most five positive edges, of which one disappears in the shift. Thus exactly four distinct lengths a+t_i with 0<=t_0<t_1<t_2<t_3 even, sum t_i<=28 suffice. There are precisely 53 such tuples. All six edges are positive: every difference <=22 is smaller than a. The defect minus a is t_i-gcd(a+t_i,t_j-t_i), depending only on a modulo the odd part of the difference. Each such odd part divides 3465=lcm(1,3,5,7,9,11). R=5 iff the minimum is unique. Minimize sum t_i among the 53 candidates with that property; this proves periodicity and the finite table algorithm. A positive active Bernoulli law on 0..5 has all six atoms positive, so perturbing by +/-epsilon*(-1)^k binom(5,k) preserves four moments and changes the zero atom. Other sectors can be held fixed. Below N every sector has R<=4 and inversion is exact. Singleton padding preserves the obstruction thereafter.

Exact finite controls for a=3,5,...,27 give N=29,39,48,48,69,70,72,92,96,96,110,116,120; bounded multiset search (each found witness below 4a+29), not extrapolation. In particular the archived backbone through11 corresponds to a=13 and N=70.

Reproducible Python:
```python
from math import gcd
from itertools import combinations
from collections import Counter
def rank(w):
    d=[x-gcd(x,y) for x,y in combinations(w,2) if x>gcd(x,y)]
    return sum(v>min(d) for v in d) if d else 0
T=sorted((t for t in combinations(range(0,29,2),4) if sum(t)<=28),key=sum)
assert len(T)==53
H=Counter(sum(next(t for t in T if rank([a+x for x in t])==5))
          for a in range(31,31+6930,2))
assert H=={12:1155,16:462,18:462,20:792,22:99,24:99,26:132,28:264}
def small(a):
    best=4*a+29
    def rec(w,s,lo):
        nonlocal best
        if rank(w)>=5:
            best=min(best,s); return
        for v in range(lo,best-s,2):
            if s+v<best: rec(w+[v],s+v,v)
    rec([],0,a)
    return best
assert [small(a) for a in range(3,28,2)]==[29,39,48,48,69,70,72,92,96,96,110,116,120]
```

Three connections: S278 signed defect gas supplies the positive edge energy; reversed-peel THM-2210 turns low moments into an LP; THM-2237's parity top atom gives the exact nonidentifiability. Cauchy's small-core trimming is a related finite obstruction strategy; here the 53 cores and residue clock make the certificate threshold eventually periodic. Littlewood's S211 near-twin ball bound is another example of extracting the sharp first-order coefficient from a small physical core rather than global enumeration. The target is generation of the stratified moments without enumerating all partitions; this does not settle Chan–Pak.
