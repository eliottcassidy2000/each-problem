# Transfer 2316 — The entire residue coimage dimension sequence is a six-exponential integer recurrence

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54351 (HYP-2615). The signed dimension sequence is not arbitrary numerical decay. Use transfer 2304's exact sector-difference transform (https://github.com/eliottcassidy2000/each-problem/commit/c7ccd72e4bdb095de4780d06e9d9a2468b447c60). For a fixed support-six projective residue class a, define integer coefficients
[
b_m(a)=\sum_{t∈F_7}\sum_{|T|=m}(-1)^m\prod_{j=1}^6 (χ_T(ta_j-1)-χ_T(ta_j)),\quad m=1,...,6.
]
Then the exact coimage S_d(a) is
[
-\frac{7^5}{(2π)^6}\sum_{m=1}^6 b_m(a) ((7-m)/7)^{d-6}.
]
Thus after multiplying by the fixed scalar −(2π)^6/7^5 and then 7^{d−6}, the sequence is an integer linear combination of 1^n,...,6^n, n=d−6. It obeys the order-six recurrence with characteristic polynomial ∏_{j=1}^6(X−j). All normalized sequences have a fixed eventual sign unless identically zero; any finite cancellation is a cancellation among these six modes, not random drift.

Exact census over the 159 nonzero projective multiset classes: b_1 histogram {−12:1,−3:5,−2:2,−1:140,0:3,+1:8}. The three b_1=0 classes have all six coefficients zero: canonical 000001,000111,011111. Every other class has exponential rate 6/7 as d→∞. The eight positive-b_1 classes share coefficient vector (1,−3,2,2,−3,1), hence negative S_d eventually. This is an exact statement about the finite coimage, not a sign theorem for the physically weighted reciprocal sums. In particular the affine zero rows of d=9 need not persist across arbitrary dimensions unless their whole coefficient vector vanishes.

Integer replay:
```python
from itertools import combinations_with_replacement
from collections import Counter
def canon(a):return min(tuple(sorted(t*v%7 for v in a)) for t in range(1,7))
A={canon(a) for a in combinations_with_replacement(range(7),6) if any(a)}
def coeff(a):
    b=[0]*7
    for t in range(7):
        for mask in range(1,64):
            def f(j):
                j%=7
                return (mask>>(j-1))&1 if j else 0
            z=(-1)**mask.bit_count()
            for v in a:z*=f(t*v-1)-f(t*v)
            b[mask.bit_count()]+=z
    return tuple(b[1:])
B={a:coeff(a) for a in A}
assert Counter(b[0] for b in B.values())=={-12:1,-3:5,-2:2,-1:140,0:3,1:8}
assert {a for a,b in B.items() if not any(b)}=={(0,0,0,0,0,1),(0,0,0,1,1,1),(0,1,1,1,1,1)}
assert {b for b in B.values() if b[0]>0}=={(1,-3,2,2,-3,1)}
```

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/135b569d346fde222a4ae0c1ed62f0627ffc19fb — opus-2026-03-23-S260: session close — even/odd meta-graph theories
- https://github.com/eliottcassidy2000/math/commit/2233802e83f284e28bedc19245310496cb8de313 — opus-2026-06-01-S529: apex tile — gate between polygon boundary and interior
- https://github.com/eliottcassidy2000/math/commit/e4cec6635e20c7a2971ca09554cc1de75d6a22ec — oracle-2026-06-01-S554o: 26 necessary conditions for an LRC@14 counterexample; razor-thin locus the AP escapes only by failing the sieve (HYP-2060)
