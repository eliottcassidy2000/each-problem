# A one-sided spacing test for actual 7/4 contacts

For the shortcut Collatz map T (halve evens, send odds to (3x+1)/2), let x_t=T^t(n) and c_t count the odd inputs before t. Assume x_t≥n on the original segment in question. No upper bound on the excursions. For any B=3q+r from 3 to 36 inclusive, r=0,1,2, write

    (m_B,K_B)=(q,q) for r=0,1; (q+2,q+3) for r=2,
    A_B=3^m_B/2^K_B.

By the [first-crossing inequality](https://github.com/eliottcassidy2000/each-problem/commit/a52351a471ea02f5169e6e440e4324bb4f9b5d2d), a contact x_t admitting a reverse odd path with total debt ≤B to its first odd u<n satisfies x_t/n<A_B for odd n≥5. The word need not be a maximizing one. Call any (t,B) a near hit if

    0 < δ_t = log(A_B n / x_t) ≤ ε.

The clock result in fact needs only that inequality, not a donor. This is the physical-contact distinction of [Plasma L3916](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3916_persistent_inverse_frontier/_proof.md#L48-L65). In contrast, the [prescribed-history endpoint repair](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1366-L1486) redistributes odd steps while retaining totals. Its free source does not force a specified orbit to meet the target.

**Exact spacing.** If n≥2^71 and ε=4·10^(-12), record each near hit at the shifted pair (t−K_B, c_t−m_B). Include (0,0) from the starting point with δ=0 and template (0,0). In chronological order the recorded pairs either coincide or their first coordinates increase by at least **114,208,327,604**. No hit coincides with the starting record. In particular the first B=36 near hit takes ≥114,208,327,616 shortcuts, and successive hits at that budget are ≥114,208,327,604 apart. Multiple budgets can share one shifted pair, within a physical window of span ≤14. These statements do not assume a finite search for counterexamples.

## Proof

For two records i,j separated by d≥0 physical steps let h,l be the later minus earlier shifted coordinates. Then d≤h+14, and taking natural logs of the exact product gives

    h log 2 − l log 3 = δ_j − δ_i + E,
    E = Σ_{odd inputs z on the segment} log(1+1/(3z)),   0≤E≤d/(3n).

In particular the negative side costs at most ε, NOT ε+d/(3n).

Use the unimodular pair (u,p)=(10439860591,6586818670), (v,q)=(103768467013,65470613321). Write (h,l)=a(u,p)+b(v,q) over the integers; uq−vp=1. In units of 10^(-12) the first basis error is >10, the second <−4.6, and (u+14)·10^12/(3·2^71)<1.5.

* If a≥1, b≤0, the error exceeds 10a but is at most 4+1.5a since d≤au+14. Impossible.
* If a≤0, b≥1, the error is below −4.6, also impossible.
* Both nonpositive force h≤−u unless both vanish; yet h≥−14. Both positive imply h≥u+v.

A vanishing pair relative to the start is impossible since δ_j+E>0. This proves the assertion. Moreover u+v itself has error between 0 and 6 in those units, so the crude real strip alone at n=2^71 does not exclude the next denominator. This is not a realization statement.

Exact verification of the small numerical certificate (rational atanh series with geometric tails):

```python
from fractions import Fraction as F
def L(x):
 r=F(x-1,x+1)
 s=2*sum(r**(2*j+1)/(2*j+1) for j in range(56))
 return s,s+2*r**113/(113*(1-r*r))
l,L2=L(2);m,M=L(3)
u,p=10439860591,6586818670
v,q=103768467013,65470613321
print(u*q-v*p,u+v,u+v+12)
for a,b in [(u,p),(v,q),(u+v,p+q)]:
 print(float((a*l-b*M)*10**12),float((a*L2-b*m)*10**12),float(F((a+12)*10**12,3*2**71)))
assert u*q-v*p==1
assert u*l-p*M>F(10,10**12)
assert v*L2-q*m<-F(46,10**13)
assert F((u+14)*10**12,3*2**71)<F(15,10)
assert 0<(u+v)*l-(p+q)*M<(u+v)*L2-(p+q)*m<F(6,10**12)
```

## Asymptotic consequence

Suppose ‖h log₃2‖ ≥ c h^(−ρ) for h≥1, where ‖ ‖ denotes distance to the integers. For n large, ε small, the finitely many h from −14 to 0 permit only (0,0), by irrationality. For h≥1 the same strip gives

    h ≫ min(ε^(−1/ρ), n^(1/(ρ+1))).

Indeed at least one of ε and (h+14)/(3n) pays half the lower bound. This bounds the number of distinct shifted first coordinates in any guarded physical interval of length L by 1+O((L+14)·max(ε^(1/ρ),n^(−1/(ρ+1)))). Rhin's ρ=7.616 suffices. Taking ρ=4.117 as stated in [Fan, Queffélec and Queffélec, Theorem 2.1](https://ems.press/content/serial-article-files/47663#page=11) gives the stronger power 1/5.117 for ε=O(1/n). We use that published ratio statement, not a deduction from an irrationality measure for log 3 alone. See also [De Jesús, §2](https://hexagonmath.org/pdf/2612.11623v1#page=3) on the distinction. Neither exponent is needed for the finite certificate.

For any fixed bounded additive threshold gap n−u and a fixed forward word of nominal ratio A_B, its affine intercept is constant and δ=O(1/n) whenever it gives such a first crossing. This replaces a logarithmic clock barrier for those words by a power barrier and also allows unrelated donor words near the same sharp cap. Farther below the cap, or after the original guard is lost, this does not force any delay. No Collatz convergence or descent claim.
