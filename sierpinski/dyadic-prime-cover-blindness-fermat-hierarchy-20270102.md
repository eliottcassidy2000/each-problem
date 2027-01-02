# Dyadic prime-cover blindness, with a sharp hierarchy and real Fermat guards (S163)

The source [S163 archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47382-L47394) notes that squarefree weights erase repeated-prime exact periods. The [actual arithmetic code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_analytic_sieve_packet_weights_codex_s163.py) verifies this on its denominator atlas. Here is a physical prime-cover version of the obstruction, using actual prime orders, ordinary positive integer multipliers, and a sharp nested-address hierarchy. This complements the [profinite obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a910fcc36ac8f959db9361a9ad60baaa58cccfb0) without needing infinite banks or profinite multipliers.

## The exact observer and the sharp dyadic collision

For a prime p not dividing k, the exponent guard p | k 2^n + 1 is either empty or one class n = a mod ord_p(2). Fix the seven named primes (3,5,17,257,65537,641,6700417), with respective orders (2,4,8,16,32,64,64). Primality and these orders are verified by the replay. The last two primes are factors of the fifth indexed Fermat number. For any assigned residue a_p, CRT chooses a positive odd k with k = -2^{-a_p} mod p. All exponent guards then agree exactly with the selected classes. The CRT modulus, including parity, is 36893488147419103230.

A full partition is given by the named residues (0,1,3,7,15,31,63), with unique positive odd CRT representative K=12576017419215635147. Every positive exponent is guarded once; K exceeds every prime in the bank, so every term is composite. In particular K is a Sierpiński number.

For 1 ≤ j ≤ 5, observe *every named guard's conditional mean on each residue modulo 2^j* (not just a scalar squarefree statistic). Preserve the residues of guards of order ≤2^j, and set every later guard's residue to 2^j-1. Each named later guard lies in the same coarse cell as before and has the same size, so every observed conditional mean ties. Every guard of small order is unchanged.

The first j guards cover all but the cell n = 2^j-1 mod 2^j. The largest remaining guard has order 2^{j+1}, covering exactly half of that cell. In the modified bank all finer guards are nested inside it. Consequently the precise uncovered class is n = 2^{j+1}-1 mod 2^{j+1}. This is *the largest possible uncovered fraction* under the named conditional-mean match, because the smallest tail order alone covers half the remaining cell. The original disjoint partition attains zero uncovered fraction. At j=5 this ambiguity persists even after retaining all named Fourier modes of order dividing 32, and is just one missing leaf in 64.

| j | Modified odd multiplier | Uncovered class mod 2^{j+1} | Holes per 64 |
|---:|---:|---:|---:|
| 1 | 21521201419327810217 | 3 | 16 |
| 2 | 21060032817485071427 | 7 | 8 |
| 3 | 27562171008907509887 | 15 | 4 |
| 4 | 36893206676737425407 | 31 | 2 |
| 5 | 18446744073709551617 | 63 | 1 |

At the deepest j=5, the modified multiplier is exactly 2^64+1, the next Fermat number. This is a structural identity, not a decimal analogy. The result does not claim that the unguarded values are prime or that any modified multiplier is not a Sierpiński number. It isolates failure of this particular finite prime bank. The conditional data are linear observations, not all joint guard intersections.

## Detector improvement and the five unresolved candidates

When the sum of guard densities is exactly one, completeness of a finite bank is equivalent to pairwise disjointness (a finite union reaches the sum of sizes iff there are no overlaps). For two nonempty guards the overlap condition is exactly a_p = a_q mod gcd(d_p,d_q). Thus a Kraft-tight binary cover can be checked with a prefix-tree or pairwise gcd test rather than a squarefree sieve shadow. For a bank with density sum greater than one this disjointness criterion does not characterize covering.

For the same named seven primes, the literal residual exponents for the target k and each of the five remaining competitors are as follows; blank means no guard.

| k | Guard residues in prime order above | Exact residual class | Count/64 |
|---:|---|---|---:|
| 78557 | 0, 1, –, –, –, –, – | n ≡ 3 mod 4 | 16 |
| 21181 | 1, 2, 0, –, –, –, – | n ≡ 4 mod 8 | 8 |
| 22699 | 1, 0, 2, –, –, –, – | n ≡ 6 mod 8 | 8 |
| 24737 | 0, 1, 3, –, –, –, – | n ≡ 7 mod 8 | 8 |
| 55459 | 1, 0, –, –, –, 47, – | n ≡ 2 mod 4 | 16 |
| 67607 | 0, 1, 7, 4, –, –, – | n ≡ 3 mod 8 | 8 |

For every contender, new primes can therefore be tested on the exact residual progression n=r+mt, not merely on a generic squarefree modulus. An additional guard a mod d is inert if gcd(m,d) does not divide a-r; otherwise it pulls back to one residue modulo d/gcd(m,d) by solving the linear congruence. This translation is exact, and later enlargements need the full marked residual class. It is a small wheel, not a new bound on the least prime.

For 78557 itself, the standard seven-prime bank (3,5,7,13,19,37,73) has order/residue pairs (2,0),(4,1),(3,1),(12,11),(18,15),(36,27),(9,3). Their union is all 36 classes. Since 78557 exceeds each of its prime guards, this proves the positive half (78557 is Sierpiński). It does not prove that it is the smallest: none of the five smaller unsolved multipliers has been eliminated by the above calculation.

## Exact replay
```python
from math import gcd, isqrt
P=[3,5,17,257,65537,641,6700417]
D=[2,4,8,16,32,64,64]
a=[0,1,3,7,15,31,63]
assert all(all(p%q for q in range(2,isqrt(p)+1)) for p in P)
assert all(pow(2,d,p)==1 and pow(2,d//2,p)==p-1 for p,d in zip(P,D))
def crt(A):
    x,m=1,2
    for p,d,r in zip(P,D,A):
        b=-pow(2,(-r)%d,p)%p
        x+=m*((b-x)*pow(m,-1,p)%p)
        m*=p
    while x<=max(P): x+=m
    return x
def hit(k,p,n): return (k*pow(2,n,p)+1)%p==0
K=crt(a)
assert K==12576017419215635147
assert all(sum(hit(K,p,n) for p in P)==1 for n in range(64))
for j in range(1,6):
    q=2**j
    B=[r if d<=q else q-1 for r,d in zip(a,D)]
    k=crt(B)
    for p in P:
        for c in range(q):
            assert sum(hit(k,p,n) for n in range(c,64,q))==sum(hit(K,p,n) for n in range(c,64,q))
    holes=[n for n in range(64) if not any(hit(k,p,n) for p in P)]
    assert holes==list(range(2*q-1,64,2*q))
    print(j,k,holes)
assert crt(a[:-2]+[31,31])==2**64+1
for k in [78557,21181,22699,24737,55459,67607]:
    A=[next((n for n in range(d) if hit(k,p,n)),None) for p,d in zip(P,D)]
    holes=[n for n in range(64) if not any(hit(k,p,n) for p in P)]
    print(k,A,holes)
Q=[3,5,7,13,19,37,73]
assert all(any(hit(78557,p,n) for p in Q) for n in range(36))
assert all(pow(2,36,p)==1 for p in Q)

```
