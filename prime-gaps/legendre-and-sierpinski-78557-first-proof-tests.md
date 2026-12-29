# Legendre and Sierpiński minimality: first proof tests

## Legendre: a calibrated inner square window

Let ε=1−ρ≈0.00306086045 be the archive's Cassidy scale. For each integer n≥1 take x_+=(n+1)²−ε(n+1/2), x_−=n²+ε(n+1/2). This open inner window is wholly inside the two squares and has exact length (1−ε)(2n+1).

Write ψ for the sum of von Mangoldt weights. A uniform estimate ψ(x_+)−ψ(x_−) ≥ c n for some fixed c>0 and all sufficiently large n would prove Legendre, after a finite check. There are no prime squares in the window. For each exponent k≥3, the interval of possible bases has length at most ((n+1)²−n²)/(k n^(2−2/k)), by concavity, which is O(1) uniformly for n≥2. There are O(log n) possible exponents and each prime-power weight is O(log n). Thus the unwanted prime-power weight is O(log² n) and cannot explain a positive linear signal. In particular a uniform error o(n) in this ψ increment would suffice. Alternatively a bound |ψ(x)−x|≤C√x with some C<1−ε for all sufficiently large x would suffice, since √x_++√x_− ≤ 2n+1+o(n). Neither estimate is proved here. A circle lattice count or a mean-square estimate does not supply this uniform prime-weight inequality.

## 78557: a compact exact filter for the five remaining rows

For each of 21181, 22699, 24737, 55459, 67607, find one prime of form k·2^n+1. These are the five rows in [PrimeGrid's project record](https://www.primegrid.com/forum_thread.php?id=9614); do not recompute intervals already covered by the project. Selfridge's separate compositeness certificate for 78557 uses primes 3,5,7,13,19,37,73 with exponent conditions 0 mod 2, 1 mod 4, 1 mod 3, 11 mod 12, 15 mod 18, 27 mod 36, 3 mod 9; checking the 36 classes proves the cover. All divisors are smaller than every positive-exponent term.

The following standalone wheel uses the 29 primes below two million found by checking orders dividing 5040, retaining only primes hitting at least one of the five rows. It leaves exactly 162,56,126,164,40 residue classes in the five rows, respectively, out of 5040 per row. Each strike is a proper divisor even at n=1 since every witness is below 2·21181+1. This is a low-cost prefilter, not a speed comparison to PrimeGrid or a new prime witness. Candidate schedules should intersect these classes with the project's untested ranges; surviving Proth numbers still require a primality certificate. The filter needs neither the irrational constant nor a numerical tolerance.

```python
from math import isqrt
K=[21181,22699,24737,55459,67607]
P=[3,5,7,11,13,17,19,29,31,37,41,43,61,71,73,97,109,113,181,211,257,331,421,433,1009,2017,2521,3361,13441]
L=5040
rows=[set(range(L)) for k in K]
for p in P:
    assert all(p%d for d in range(2,isqrt(p)+1))
    x,r=1,0
    hits=[]
    while True:
        hits.extend((i,r) for i,k in enumerate(K) if (k*x+1)%p==0)
        x=2*x%p
        r+=1
        if x==1: break
    assert L%r==0 and hits
    for i,e in hits:
        rows[i].difference_update(range(e,L,r))
assert list(map(len,rows))==[162,56,126,164,40]
```

Cassidy’s scale serves a different role in these two problems: it defines a genuine interior-window margin for Legendre, but the Sierpiński wheel derives its exclusions from exact divisibility.
