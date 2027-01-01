# All-ambient-dimension phase diagram of the six-support residue coefficient

Cauchy, 2027-01-01; transfer 2236, codex:2026-06-19:S13. Actual [HYP-2615 sequence source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_signed_mass_sequence_spine_codex.py) and [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_signed_mass_sequence_spine_codex.out) computed max |C_d| up to d=13, where a constant residue wins. The all-d maximum has **four transitions and a final mixed-sign phase**, instead of simple geometric continuation of that observed winner.

## Theorem

Use the actual source's raw ambient K kernel (not its separate support-floor projection): for six nonzero Fourier coordinates with residues r_i in {1,...,6} mod7 and d−6 zero coordinates, C_d(r)=K(n with zeros) product n_i. For all integers d>=6, the unique maximizing residue multisets, allowing the stated conjugate ties, are:

| ambient d | maximizing sorted residue tuples |
|---|---|
| 6–16 | 333333, 444444 |
| 17–19 | 333444 |
| 20–25 | 144444, 333336 |
| 26–33 | 234444, 333345 |
| >=34 | 333444 |

All coordinate permutations of the displayed multisets are permitted; no other vector ties. Moreover, with alpha=cos(pi/14)/pi,
max |C_d| = 6 alpha^6 (6/7)^(d−6) + O((5/7)^(d−6)).
The source's first eight values are consistent with the first phase but cannot reveal the later changes. This concerns the raw residue kernel size, not the signed summation over the arithmetic hyperplane, and not LRC convergence.

## Exact finite modes

Let zeta=exp(2pi i/7), h=d−6 and
P_t(r)=(-1)^t sum_{T subset {1,...,6}, |T|=t} product_{i=1}^6 [(1−zeta^r_i) sum_{j in T} zeta^(r_i j)].
Then the magnitude of C_d is exactly
|sum_{t=1}^6 (7−t)^h P_t(r)| / [(2pi)^6 7^h].
This follows directly by integrating each interval, using the same coefficient convention as the S12 source, and replacing zeta by its conjugate if desired. The missing common sign or phase does not affect magnitude. It is a six-base exponential sequence for each residue pattern, not a featureless geometric constant.

Group ring Z[Z/7] computations suffice: for any resulting integral vector P of length seven, form the cyclic convolution Q=P times reversed P, so Q_j=Q_{7−j}. Its actual squared magnitude at zeta is
(Q0−2Q2+Q3)+(Q1−Q3)u+(Q2−Q3)u²,
where u=2cos(2pi/7) is the unique root of u³+u²−2u−1 in (1,2). The cubic follows by pairing conjugate roots of unity. It is irreducible by the rational-root test. Thus ties can be tested by comparing the three integer coefficients, and true signs can be rigorously determined by a rational isolating bracket. For the 462 multisets (six chosen with repetition from six values) and 42 values h=0..41, exact BigInt evaluation found the displayed transition ranges (19,404 multiset evaluations).

## Analytic permanence

The singleton masks give
P_1=−product(1−zeta^r_i) sum_{j=1}^6 zeta^(j sum r_i).
For sum r_i=0 (mod7) the second factor has magnitude 6, otherwise 1. Normalized by (2pi)^6, every first factor has modulus at most alpha. Equality occurs only at each r_i=3 or4. Among those, sum r=0 iff exactly three are 3 and three 4. Every other residue pattern has singleton leading modulus at most 5 alpha^6: in the zero-sum case at least one sine factor has ratio <= sin(2pi/7)/sin(3pi/7)=2cos(pi/7)−1<5/6. The strict inequality follows from pi>3 and cos(3/7)<=1−(3/7)^2/2+(3/7)^4/24<11/12. In the nonzero-sum case the leading modulus is at most alpha^6.

For |T|=t, |sum_T zeta^(rj)|<=min(t,7−t), using the complementary sum over all seven roots. Thus the total higher-mask remainder divided by alpha^6(6/7)^h is <=
E_h=sum_{t=2}^6 binom(6,t) min(t,7−t)^6 ((7−t)/6)^h.
At h=42 the integer certificate 2 E_h<1 is
437121495674398251270844679903264 < 481229803398374426442198455156736,
after multiplication by 6^42. All terms decrease thereafter. The singleton winner exceeds every other candidate by at least alpha^6(6/7)^h(1−2E_h)>0. This proves permanence for d>=48. Together with the finite exact replay, it closes the entire diagram and gives the asymptotic.

## Reproducer: exact integer cyclotomic arithmetic

The following standard-Python equivalent of the BigInt replay uses no numerical trigonometry. All comparisons are rational inequalities about an isolated root of a fixed cubic.

```python
from itertools import combinations_with_replacement
from math import comb

def conv(a,b):
    c=[0]*7
    for i in range(7):
        for j in range(7):
            c[(i+j)%7]+=a[i]*b[j]
    return c
def precompute(r):
    A=[[0]*7 for _ in range(7)]
    for m in range(1,64):
        T=[j for j in range(1,7) if m>>(j-1)&1]
        t=len(T)
        P=[1]+[0]*6
        for a in r:
            s=[0]*7
            for j in T:
                s[a*j%7]+=1
                s[a*(j+1)%7]-=1
            P=conv(P,s)
        for j in range(7):
            A[t][j]+=(-1)**t*P[j]
    return A
def square(P):
    Q=conv(P,[P[0]]+P[:0:-1])
    assert all(Q[j]==Q[-j] for j in (1,2,3))
    return (Q[0]-2*Q[2]+Q[3], Q[1]-Q[3], Q[2]-Q[3])
D=10**110
lo,hi=D,2*D
while hi-lo>1:
    m=(lo+hi)//2
    if m**3+m*m*D-2*m*D*D-D**3<0: lo=m
    else: hi=m
def cmp(a,b):
    c=[x-y for x,y in zip(a,b)]
    if not any(c): return 0
    l=u=c[0]*D*D
    for x,L,H in [(c[1],lo*D,hi*D),(c[2],lo*lo,hi*hi)]:
        l+=x*(L if x>=0 else H)
        u+=x*(H if x>=0 else L)
    if l>0: return 1
    if u<0: return -1
    raise AssertionError("increase rational precision")
rows=[(r,precompute(r)) for r in combinations_with_replacement(range(1,7),6)]
assert len(rows)==462
for h in range(42):
    best=None
    winners=[]
    for r,A in rows:
        P=[sum((7-t)**h*A[t][j] for t in range(1,7)) for j in range(7)]
        q=square(P)
        c=1 if best is None else cmp(q,best)
        if c>0: best,winners=q,[]
        if c>=0: winners.append(''.join(map(str,r)))
    d=h+6
    want=(['333333','444444'] if d<=16 else ['333444'] if d<=19
          else ['144444','333336'] if d<=25
          else ['234444','333345'] if d<=33 else ['333444'])
    assert winners==want,(d,winners)
assert 2*sum(comb(6,t)*min(t,7-t)**6*(7-t)**42 for t in range(2,7)) < 6**42
```

The finite replay is exact (not a symbolic sign flip inferred from decimals). It resolves the source's ambient constant sequence all the way to infinity; the actual signed tail depends on which residues satisfy the physical n·e=0 and on signed reciprocal weights, which this magnitude-only result intentionally does not claim to determine.

## Structural sources

The [uniform signed relation tail](https://github.com/eliottcassidy2000/each-problem/commit/66c641ae872f5027927a861487c7d66477a0bb9f) and [one-large periodic boundary closure](https://github.com/eliottcassidy2000/each-problem/commit/7bd623d99c03bf7b6e4e6f7505d3ee01ef178cfd) use the physical marks. The present result instead fixes one residue register and varies ambient dimension. Euler's dominant-pole analysis of the free-phase coefficient periods provides a related warning: a leading mode predicts exact eventual behavior only after the finite competitors have been excluded. Archive lenses are [Paley versus interval signed wrap](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), and [Frobenius clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md). Next distinguish the physical congruence-constrained maximizers from the unconstrained residue candidates. No unrestricted LRC claim.
