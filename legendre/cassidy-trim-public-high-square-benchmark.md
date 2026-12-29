# High-square benchmark for the Cassidy trim

This is a finite check complementing the [inner-window criterion](https://github.com/eliottcassidy2000/each-problem/commit/f4e790962e03d2202bd6728b80c35743ca1ca08b), not a proof of Legendre's conjecture. Using the [authors' public square-witness archives and exact checker](https://github.com/charlieoneill11/maths-releases/tree/main/legendre/computation/squares), the replay below checks the more central witness from each pair. In all 1,100,000 consecutive cells from n=70,500,000,000,001 through 70,500,001,100,000, the selected prime lies in the central 3.11% of the interval. Minimum observed total trimmable fraction: 136619966078974/141000000743295, at n=70500000371647, witnessed by p=4970250052402299828139196417. This is a lower bound on the clearance achievable in that cell, not an optimality claim.

A separate positional check found only 659,120 of four million single-witness rows pass the Cassidy trim, all misses on the left. That does not mean the remaining intervals lack central primes. The [author's search code](https://github.com/charlieoneill11/maths-releases/blob/main/legendre/computation/squares/legendre_only_dual.cpp) scans upward from the lower endpoint. A center-out pilot on the first 1,024 cells of each single-witness file gives 4,096 out of 4,096 certified primes in the central 1%: interleave candidates congruent to 1 modulo 2^ceil(bitlength((n+1)^2)/3) around the midpoint, prefilter odd primes below 600, and use the same exact primality checker. This was a finite pilot, not a timing comparison or an asymptotic inference.

Run inside the authors' square-witness directory with the public gzip files:
```python
from fractions import Fraction
from gzip import open
from check_square_witnesses import unpack_rows, proves_prime

worst = (Fraction(1), 0, 0)
files = [
    ("square_witnesses.gz", 70500000000001, 1000000),
    ("square_oppermann_extension.gz", 70500001000001, 100000),
]
for name, first, count in files:
    seen = 0
    with open(name, "rb") as z:
        for line in unpack_rows(first, z):
            n, p, q = map(int, line.split())
            a, b = n*n, (n+1)**2
            assert n == first + seen and a < p < n*(n+1) < q < b
            e = lambda t: min(t-a, b-t)
            v = max((p,q), key=e)
            assert 20000*e(v) > 9689*(b-a) and proves_prime(v)
            worst = min(worst, (Fraction(2*e(v), b-a), n, v))
            seen += 1
    assert seen == count
print(worst)
```
