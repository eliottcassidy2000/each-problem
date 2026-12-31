# Square grid: the 5/4 apparent plateau is not the limiting exponent

Transfer of [S599s/HYP-2180](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-980-from-opus-2026-06-03-opus-s599s-the-mechanism-for.md). The archive notes exponents near 1.25 for the most frequent distance among k×k integer grid points and says the limit appears to be 5/4. The asymptotic exponent is instead 1, with an exact maximal-order second term. This is a statement for the square lattice grid, not for arbitrary planar point configurations.

Let M(k) be the most frequent distance, counting unordered distinct point pairs, and n=k². Then, with natural logs,

log M(k) = log n + (log 2 + o(1)) log n / log log n.

In particular log M/log n→1. No fixed power 1.014 or 5/4 describes the asymptotic; the excess is slowly decaying.

**Proof.** For a squared-distance integer d, each signed displacement (a,b) with a²+b²=d and |a|,|b|<k contributes (k−|a|)(k−|b|) ordered pairs. Therefore

U_k(d) = (1/2) Σ_{a²+b²=d} (k−|a|)_+ (k−|b|)_+.

The sum is over all signed ordered pairs; each unordered point pair appears twice. No attainable d exceeds 2(k−1)². Jacobi's two-square representation formula gives r₂(d)≤4τ(d), where τ counts positive divisors. Hence U≤2n τ(d). An elementary maximal-order upper estimate, uniform for 1≤d≤2n, suffices: put X=2n and y=log X/(log log X)^3. For each p≤y, its exponent is at most log X/log 2, and there are at most y such primes. Their contribution to log τ is O(y log log X)=o(log X/log log X). For p>y, writing d=∏p^a, we have Σa≤log X/log y and log(a+1)≤a log2. Their contribution is at most (log2+o(1))log X/log log X. This proves the upper coefficient.

For the lower bound use the prime number theorem in the progression 1 mod 4: θ(x;4,1)~x/2 and π(x;4,1)~x/(2 log x). Fix ε∈(0,1), take x=2(1−ε)log n and d=∏_{p≤x,p≡1 mod4}p. Then d=n^(1−ε+o(1)) and √d=o(k); every representation has |a|,|b|≤√d, so each contributes (1−o(1))n ordered pairs. Jacobi gives r₂(d)=4·2^π(x;4,1), since d is squarefree with all primes split. Thus U_k(d)≥(2−o(1))n·2^π(x;4,1), and liminf (log(M/n) log log n / log n)≥(1−ε)log2. Let ε↓0. This works for all sufficiently large k, not a sparse subsequence. The only imported analytic input is the classical PNT in a fixed arithmetic progression; the elementary divisor upper bound was included to make the coefficient transparent.

It is essential to keep both the Gaussian norm shell (representation count) and the actual displacement weights; comparing a maximum representation count to an unrelated boundary penalty need not be sharp. The chosen lower witness has all displacements o(k), so both registers are simultaneously favorable.

## Exact finite replay

- k=8, n=64, maximizing d=5, M=168, exponent=1.232052904
- k=16, n=256, maximizing d=25, M=976, exponent=1.241342167
- k=32, n=1024, maximizing d=65, M=5776, exponent=1.249585503
- k=64, n=4096, maximizing d=325, M=33080, exponent=1.251139301
- k=128, n=16384, maximizing d=1105, M=181504, exponent=1.247831558
- k=256, n=65536, maximizing d=5525, M=1035904, exponent=1.248903680
- k=512, n=262144, maximizing d=5525, M=5176960, exponent=1.239092986
- k=1024, n=1048576, maximizing d=160225, M=27737312, exponent=1.236266232
- k=2048, n=4194304, maximizing d=160225, M=153697504, exponent=1.236159932

The archived k=16 exponent 1.271 does not reproduce under unordered pair counting (we get 1.241342); counting ordered pairs would uniformly double every count, and does not explain the whole table. The larger k rows already turn downward. They are finite illustrations, not the asymptotic proof.

```python
from collections import defaultdict
from math import log
for k in (8,16,32,64,128,256,512,1024,2048):
    U=defaultdict(int)
    for a in range(k):
        for b in range(k):
            if a or b:
                U[a*a+b*b]+=(2 if a and b else 1)*(k-a)*(k-b)
    M=max(U.values()); d=min(d for d,v in U.items() if v==M)
    print(k,k*k,d,M,log(M)/log(k*k))
```

The arithmetic structure is the multiplicative divisor ledger of Gaussian split primes; independently the archive's Hamilton SCC ledger is multiplicative by actual strong blocks. A product decomposition is useful in both, but the amount measured and the geometric weighting are different. This cannot transfer the lattice bound to arbitrary planar unit-distance graphs or settle Chan–Pak. The stronger prior [named SCC result](https://github.com/eliottcassidy2000/each-problem/commit/a4f1359ad952a383c8feb0dc0178e950046d9259) retains the literal pack supports for the tournament side.

Historical draws:
* [Scale quotient and comb stabilizer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9037-L9047): multiplicity and geometry coincide only on a controlled slice. Here the controlled slice has all displacements small relative to the box.
* [Partitioned covering set regimes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34911-L34921): the small finite regime can look like a different scaling law; the asymptotic grid proof uses a uniform logarithmic budget instead.
* [Wide-configuration error anticorrelation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51172-L51177): separate extrema need not coexist. Our lower construction explicitly forces both a large representation count and negligible boundary loss at the same named radius.
