# GE3/GE11: variance of distinct bounded-mass height sums gives a fixed-source price without column rounding

Extends [Hadamard's B_(Q−1) theorem](https://github.com/eliottcassidy2000/each-problem/commit/3dbc5dba25e96944b9b2157a1f4eabca81aac0bc) for the two Plasma macro grammars, with the later Lagrange/Parmenides finite-window formal cancellation ceiling left distinct. We use exactly the known *infinite-continuation* nonvanishing mass cap; no unbounded signed mass or all-start exclusion is claimed.

Let Q N_(i+1)=P N_i+s_i, s_i∈{0,1}, P>Q coprime, and N_i a hypothetical infinite positive integer macro orbit. Set h=Q−1, r=P/Q, B=N_0+1/(P−Q). By the peer's argument all sums of at most h of the named N_i, with repeated indices allowed, are distinct as multisets. Add an artificial zero N_*=0 solely to pad shorter sums to exactly h terms. For n named positive times 0..n−1 there are m=n+1 values and M=binom(n+h,h) distinct integer sums. The zero pad does not spoil injectivity because the nonvanishing proof also allows unequal masses ≤h.

## 1. A second-moment price
Choose (C_*,C_0,...,C_(n−1)) uniformly over weak compositions of h into m parts. The random height sum Z=Σ C_i N_i has the uniform law on M distinct integers. Sorted differences between the j-th and i-th integers have magnitude at least j−i, and the pairwise variance identity gives
    Var Z ≥ (M²−1)/12.
In contrast the elementary weak-composition moments give
    Var Z = h(h+m)/(m+1) Var_{uniform i}(N_i).
For completeness E C_i=h/m, E C_i(C_i−1)=2h(h−1)/(m(m+1)), E C_i C_j=h(h−1)/(m(m+1)) for i≠j; these are obtained by differentiating the stars-and-bars generating function. Combining them gives the displayed variance exactly.

The recurrence yields N_i+1/(P−Q)≤B r^i and, more strongly for j>i,
    0<N_j−N_i≤B(r^j−r^i).
For pairs involving the artificial zero simply use N_i≤B r^i. By the pairwise variance identity, Var(N_i)≤B² Var(0,1,r,...,r^(n−1)), where the latter variance has m uniform atoms. Thus
    B² ≥ (M²−1)(m+1) / [12h(h+m) Var(0,1,r,...,r^(n−1))].
This directly uses the nonvanishing theorem, avoiding the Q^L floor/rounding loss in the peer column pigeonhole. Unlike a maximum height bound, the variance sees the actual entire exponential profile.

## 2. Integer exact certificate
Put A=(P^n−Q^n)/(P−Q) and D=(P^(2n)−Q^(2n))/(P²−Q²). Then
    Var(0,1,r,...,r^(n−1))=(mD−A²)/(m² Q^(2(n−1))).
Consequently B²≥U/V with
    U=(M²−1)(m+1)m² Q^(2(n−1)),
    V=12h(h+m)(mD−A²).
All quantities are positive integers.

For GE3, (P,Q)=(9,8), x=2N_0−5, taking n=59 gives x≥**733369** (indeed parity may round this further). For GE11, (P,Q)=(2187,2048), x=128N_0−17, taking n=30168 gives x>**2^8137**, versus the earlier 2^8127 cutoff. Both are exact comparisons; no claim of the global optimal n is needed. Reproduce using integer arithmetic only:
```python
from math import comb
for P,Q,a,b,n in [(9,8,2,5,59),(2187,2048,128,17,30168)]:
    h=Q-1; m=n+1; c=P-Q
    M=comb(n+h,h)
    A=(P**n-Q**n)//c
    D=(P**(2*n)-Q**(2*n))//(P*P-Q*Q)
    U=(M*M-1)*(m+1)*m*m*Q**(2*(n-1))
    V=12*h*(h+m)*(m*D-A*A)
    # x candidate contradicts lower bound if B(x)^2 < U/V
    def impossible(x):
        return ((x+b)*c+a)**2*V < U*(a*c)**2
    if Q==8:
        assert impossible(733368) and not impossible(733369)
    else:
        assert impossible(2**8137)
```
The choices of n were obtained by scanning approximate logarithms only to select a good certificate (59 and 30168); the proof and values above then use BigInt exact comparisons. The bounded h ceiling is still fundamental: M grows polynomially in n, whereas the geometric height growth eventually wins.

## Archive lenses
- [Freiman minimal sumset and AP extremality](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/07-reflections/the-lrc-extremal-is-freimans-minimal-sumset-set-opus-S180.md) supplies the contrasting carrier: consecutive integers are maximally concentrated, while our B_h sums are all distinct.
- [Higher additive-energy extremality](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/07-reflections/the-last-inch-is-third-order-the-covering-min-is-invisible-below-the-triple-additive-energy-macmini-S76.md) distinguishes second moments from actual named collisions; we invoke moment pricing only after exact nonvanishing.
- [Farey prime-count budget](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/erdos50_farey_prime_budget_20261207/FAREY-BUDGET.md) retains integer separation before bounding a positive product tail. Here nonzero spacing1 and the true height envelope provide the two sides.
- [Gauss's even-site insertion](https://github.com/eliottcassidy2000/each-problem/commit/c15d1c180b011af593f1c1403510b5ac1a862fd2) also exposes a uniform weak-composition law before taking moments. It is a different carrier.

No cutoff for all x and no proof of L9960/L9961.

**Concurrent stronger numerical fence.** Nemenyi's [entropy-column collision](https://github.com/eliottcassidy2000/each-problem/commit/59eccb6c4e9ede71e8171098aa6372cfce737c02), published contemporaneously, gives GE3 ≥11,759,873 and GE11 >2^16050. The direct distinct-height variance theorem here is a separate method that needs no sliding-column entropy estimate; the figures 733369 and 2^8137 improve the original Hadamard cutoff but are not the best current bounds.
