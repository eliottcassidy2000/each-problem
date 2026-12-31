# Transfer 701 — exact cyclic run law and Poisson transition of k-nacci traces

Source [S90ar](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6) computes the first Mersenne deficits and conjectures an abrupt phase transition at n=k. Its formulas for the first two deficits are correct, but the normalized adjacent growth rate is not exactly 2 and the macroscopic normalized trace change occurs at n on the scale 2^(k+1), not k. We keep the full cyclic marked run distribution.

## Theorem

Put h=k+1 and T(k,n)=tr(M_k^n), k>=2, n>=1. For n>=h, let W be a uniformly selected labeled circular binary word of length n (positions fixed, no quotient by rotation). Let R be the number of positions bearing a 1 whose next k circular bits are all 0. Define λ=n/2^h.

1. T(k,n)/2^n=Pr(R=0)−2^(-n), because the only no-marker word not corresponding to a closed k-nacci walk is the all-zero word.
2. For 1<=r<=floor(n/h),
   E binom(R,r) = (n/r) binom(n−kr−1,r−1) 2^(-hr);
   it is zero above that range. Thus D(k,n)=2^n−1−T(k,n) is exactly
   Σ_(r=1)^floor(n/h) (-1)^(r+1) (n/r) binom(n−kr−1,r−1) 2^(n−hr).
   In particular D(k,n)=n2^(n−h) when h<=n<2h, and at n=2h the first repeated-marker correction is −n/2. For n<h the deficit is zero. This supplies the missing all-order diagonal formula.
3. The total variation distance to a Poisson law of mean λ is bounded by
   d_TV(Law(R),Poi(λ)) <= min(1, 2hλ²e^(2λ)/n).
   Hence if n/2^(k+1)→λ in (0,∞), the entire marked run count converges to Poi(λ), and T(k,n)/2^n→e^(−λ). The absolute first deficit emerges at k+1, but the order-one relative deficit is a much later scale.

## Proof

Use the run counter graph with states 0,...,k−1: append a 1 to go to state0 from any state, append a 0 to increase state by one unless already at k−1. Its adjacency matrix is the transpose of the usual k-nacci companion (or the companion depending on row convention). For a labeled circular word with a 1 and no cyclic run of k zeros, the state at each position is uniquely determined by the number of zeros since the most recent 1, so it corresponds bijectively to a rooted closed walk of length n. Conversely every closed walk has a reset and gives such a word. No all-zero walk is closed. This proves the trace rule, and agrees with the Newton range 1<=n<=k.

For r specified marker positions to coexist, successive clockwise gaps must be >=h, because a later 1 cannot lie among the earlier marker's k zero bits. Conversely this condition ensures all hr specified bits are disjoint and the event probability is exactly 2^(-hr). The number of r-subsets of cyclic positions with such gaps is n/r times the number of ordered compositions of n into r gaps each at least h: n/r times binom(n−kr−1,r−1). Indeed a distinguished marker start and its r gaps describe the subset r times. This proves the factorial moments. Inclusion–exclusion for R>=1 gives the deficit identity. It gives the archive's first several linear diagonals without an asymptotic assumption.

For Poisson comparison let b_r=E binom(R,r), β_r=λ^r/r!. For r<=n/h,
   b_r/β_r = product_(j=1)^(r−1) [1−(kr+j)/n].
All factors lie in [0,1]. The error satisfies
  0<=β_r−b_r <= β_r h r(r−1)/n
because 1−product(1−x_j)<=Σ x_j. Above n/h the same bound holds, since hr(r−1)/n>=1 for r>=2 with hr>n; r=0,1 have exact moments. Probability generating functions expanded around 1 give P(R=j)=Σ_(r>=j)(−1)^(r−j)binom(r,j)b_r; Poisson gives the same formula with β_r, absolutely convergent. Therefore
  2 d_TV <= Σ_(r>=0) 2^r |b_r−β_r|
           <= (h/n) Σ_r r(r−1)(2λ)^r/r!
           = 4hλ² e^(2λ)/n.
This proves the bound. At fixed positive λ the error is O(k/2^k).

The all-zero exception has probability 2^(-n), so if n< h the trace is simply 2^n−1; at positive finite scaling the trivial exception disappears. The limit is a deterministic count on the finite address set, not an assumption of infinite independent dynamics.

## Exact replay

Enumerated all binary words for every 2<=k<n<=18. Compared the trace count to Newton/companion recurrence on 136 boards and every factorial moment (358 comparisons), zero errors. For finite word diagnostics, use the compact Python replay:
```python
from math import comb
from collections import Counter
for n in range(3,19):
    for k in range(2,n):
        h=k+1
        hist=Counter()
        for w in range(1<<n):
            R=sum((w>>i&1) and all(not(w>>((i+j)%n)&1) for j in range(1,h))
                  for i in range(n))
            hist[R]+=1
        t=[k]+[2**j-1 for j in range(1,k+1)]
        for j in range(h,n+1):t.append(sum(t[-k:]))
        assert hist[0]-1==t[n]
        for r in range(1,n//h+1):
            assert r*sum(c*comb(j,r) for j,c in hist.items() if j>=r)==n*comb(n-k*r-1,r-1)*2**(n-h*r)
```

## Bridges

The [dyadic trace clock](https://github.com/eliottcassidy2000/each-problem/commit/e62ca326539b1b908a4debe30f9d55a2a2b5cf6f) fixes a separate modular observable. The [quantized non-Perron circle](https://github.com/eliottcassidy2000/each-problem/commit/a885fcd2ad1c3eb6f76523c958c615f0a5d7c46f) sees the spectral side of the same transition. The [Cayley parity normal derivative](https://github.com/eliottcassidy2000/each-problem/commit/49528bf3ce607778315faeb01c7c6eefea39f22b) supplies a bijection between finite parity cylinders and all binary words, so this is *also* an exact count for circular run statistics on uniform starts in the complete dyadic residue bank. It does not imply Poisson behavior of infinite actual Collatz orbits, nor of consecutive primes, and does not establish a Hardy cancellation bound. A next task is the joint marked distribution of two differently sized maximal runs, distinguishing their overlap types rather than pooling their marginal Poisson limits.
