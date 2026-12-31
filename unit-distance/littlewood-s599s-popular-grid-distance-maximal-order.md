# S599s: the actual popular-distance exponent on square and triangular grids
2026-12-31. Transfer 2013 actual1749/raw1750.
Source [S599s](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-980-from-opus-2026-06-03-opus-s599s-the-mechanism-for.md), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/H-impossibility-the-multiplicative-mechanism-s599.md), [actual Python](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/H_strong_multiplicative_and_grid_exponent_s599s.py). SCC multiplication is true; its strong values are generators, not necessarily multiplicative atoms. The 7,21 global gaps and 63 witness are in [finite certificate](https://github.com/eliottcassidy2000/each-problem/commit/42edd378a967817c564861a3b5851d7af9bfedaa) and [Gauss H63 founder](https://github.com/eliottcassidy2000/each-problem/commit/b3c889cfef71880810d8b4f8cb8dd2d170b8d0c4). Here we resolve the distinct numerical question which the source incorrectly extrapolated to exponent 5/4. We do not identify an unspecified 1.014 exponent.

## Exact weighted displacement
Let N=K² and let G_K be the K-by-K coordinate grid in the Gaussian or Eisenstein lattice. Use Q(a,b)=a²+b² or a²+ab+b², respectively. Define U(K)=max over d>0 of the number W_K(d) of unordered site pairs of squared distance d. Then
W_K(d)=(1/2) sum_{Q(a,b)=d, |a|,|b|<K} (K−|a|)(K−|b|).
Equivalently sum over b>0 or b=0,a>0, with |a|,|b|<K. Translation count is the product of independent coordinate intersection lengths; opposite vectors count the same unordered pairs. For the square-grid source code, b=0, a<0 was not excluded despite the comment, so it double-counted horizontal pairs. The error at a positive squared integer d=s² with s<K is exactly K(K−s), and zero elsewhere. Total pairs must be N(N−1)/2. The correction changes two maxima even in the source's six tested grids. The corrected square and triangular grid record tables below use all offsets and exact integer accumulation.

## Sharp first-order logarithmic excess
For either lattice, as K→∞,
**log(U(K)/N) * log log N/log N → log 2.**
Equivalently U(K)=N exp((log2+o(1))log N/loglog N), so log U/log N→1, not 1.25. For every fixed ε>0 the scaled most-popular-distance constructions eventually use fewer than N^(1+ε) unit pairs, though U(K)/N→∞. This is the classical divisor mechanism in a directly weighted finite grid, not a new unrestricted unit-distance bound.

Upper. In the Gaussian lattice, r_Q(d), the number of integral signed norm representations, is at most 4τ(d); in the Eisenstein lattice at most 6τ(d). This follows from unique factorization in the two Euclidean rings: a split prime p contributes a_p+1 allocations of its exponent between conjugate factors, inert primes require even exponents and offer one allocation, ramified primes one, and the respective unit groups have size4 and6. For the Gaussian formula compare [formal Jacobi two-square theorem](https://isa-afp.org/entries/Sum_Of_Squares_Count.html). The Eisenstein norm uses basis 1,ζ6 and splitting p≡1 mod3. Since d≤3(K−1)²≤3N, W_K(d)≤N r_Q(d)/2. An elementary uniform divisor upper bound suffices: write X=3N and choose fixed 0<δ<1, y=(log X)^(1−δ). Primes p≤y contribute at most y log(1+log X/log2)=o(log X/loglog X) to logτ(d). At p>y, use a_p+1≤2^a_p and ∑a_p≤log X/log y. Hence limsup log(U/N)loglog N/log N≤log2/(1−δ). Let δ↓0.

Lower. Use the prime number theorem for the fixed split progression p≡1 mod4 or p≡1 mod3 (see the standard [prime number theorem in progressions statement](https://people.math.harvard.edu/~elkies/M229.26/index.html)). For cutoff y=2(1−δ)log N with any fixed 0<δ<1, choose d as the product of all split primes p≤y. The prime count in this progression is asymptotic to y/(2 log y), and by partial summation their sum of logarithms is y/2+o(y). Thus d=N^(1−δ+o(1)), and r_Q(d)=4·2^r or 6·2^r with r=(1−δ+o(1))log N/loglog N. Every represented coordinate satisfies |a|,|b|≤2sqrt d=o(K) (complete the square for the Eisenstein norm). Hence every representation is visible inside the grid and every weight is N(1−o(1)), uniformly across all its representations. W_K(d)≥(N/2)(1−o(1))r_Q(d), giving liminf≥(1−δ)log2. Let δ↓0. No unproved normality, RH or uniform prime density is needed.

Further exact monotonicity: for a fixed d the normalized per-offset weight (1−|a|/K)_+(1−|b|/K)_+ increases with K; therefore U(K)/K² is nondecreasing. The raw log U/log N ratio need not be monotone. For arbitrary fixed aspect-ratio coordinate rectangles the same proof works, since both side lengths are Θ(sqrt N). The two norm forms share the split-prime density but their actual maximizing distances differ. The asymptotic reaches the same log2 constant through two distinct local factor distributions.

## Finite direct replay
Square columns K, N, maximizing d (least if tied), correct U, archived axis-double-count U, log U/log N, scaled logarithmic excess:
```
8 64 5 168 168 1.23205290 0.33073260
16 256 25 976 1152 1.24134217 0.41340191
32 1024 65 5776 5840 1.24958550 0.48321555
64 4096 325 33080 33080 1.25113930 0.53201192
128 16384 1105 181504 181504 1.24783156 0.56320822
256 65536 5525 1035904 1035904 1.24890368 0.59888112
512 262144 5525 5176960 5176960 1.23909299 0.60343694
1024 1048576 160225 27737312 27737312 1.23626623 0.62119575
2048 4194304 160225 153697504 153697504 1.23615993 0.64342471
```
Eisenstein columns K,d,U,exponent,scaled excess:
```
8 7 214 1.29024450 0.41366997
16 7 1174 1.27465209 0.47045942
32 91 7432 1.28595348 0.55362657
64 91 38920 1.27068534 0.57341813
128 1729 225540 1.27021599 0.61407783
256 1729 1217796 1.26349007 0.63397707
512 12103 6667184 1.25936923 0.65461132
1024 53599 34859528 1.25275248 0.66454173
```
Python replay:
```python
from collections import Counter
def grid(K,triangular=False):
    T=Counter()
    for a in range(1,K):T[a*a]+=K*(K-a)
    for b in range(1,K):
      for a in range(1-K,K):
        d=a*a+b*b+(a*b if triangular else 0)
        T[d]+=(K-abs(a))*(K-b)
    N=K*K
    assert sum(T.values())==N*(N-1)//2
    d=max(T,key=lambda d:(T[d],-d))
    return d,T[d]
assert grid(16)==(25,976)
assert grid(32)==(65,5776)
assert grid(2048)==(160225,153697504)
assert grid(1024,True)==(53599,34859528)
```
The square rows through K2048 and triangular rows through K1024 were accumulated in exact JS integers and checked against the total-pair identity at every K. 

## Tournament calibration and real scope
For uniform labeled tournament, each of n! ordered permutations is a Hamilton path with probability 2^{-(n-1)}. Thus n!/2^{n-1} ≤ H_max(n) ≤ n!; nth root is Θ(n), not tending 3, and H_max^(1/binom(n,2))→1 (also H_max^(1/n²)→1). A successive maximum ratio tending any fixed finite positive constant would contradict this nth-root growth. These elementary asymptotic bounds concern unnormalized counts; they leave open the user's unspecified normalization of 1.014. The n-only log grid exponent is not an invariant interchangeable with the tournament maximum or a proof of the unit-distance conjecture.

Archive lenses: [Frobenius finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The previous [lattice maximum spectrum](https://github.com/eliottcassidy2000/each-problem/commit/0ca6526326cea2d7e32906ceabad7eb80372d41c) and [Gauss's H63 founder](https://github.com/eliottcassidy2000/each-problem/commit/b3c889cfef71880810d8b4f8cb8dd2d170b8d0c4) concern raw achievable values rather than weighted representation maxima. The genuine multiplicative species on the geometry side is local split-prime factor allocation under a norm budget, not SCC multiplication under a vertex budget.
