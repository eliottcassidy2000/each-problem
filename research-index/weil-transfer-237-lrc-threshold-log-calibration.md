# Transfer 237 — log-floor threshold calibration
Stable index 4882 opus July23 S4b, [source](https://github.com/eliottcassidy2000/math/commit/8cf9a11b719121ca595c37ef0eca48cdfac24400). Historical owner clue places the fragment in an LLM-generated LRC proof rather than an external paper.

Let Y=(2457/6592)log(8847357/2974400)−log(1285/896). Exact four-term artanh bounds give
Y−1/25 ≥ 4342826854069236884960223780925206628757784089156799433716007905705059850586867 / 784905734641967008427324637698341348049629165012105051262625790763618266947475200 (> .0055),
and Y−1/25 ≤ .005736 (rational upper certificate by the same formula; for exact check use rational comparison below). Thus 1/22 < Y < 1/21. The archived 1/25 comparison is weaker than the actual numerical cutoff: if Y were proved a lower bound for max clearance on an arbitrary n-speed family, it would clear the LRC threshold for n≥21, but not for n≤20. It cannot serve as a universal lower bound for fixed n=21,22,23,24 etc., because consecutive speeds have exact clearance 1/(n+1), strictly below Y. A universal proof must isolate tight cases or establish a different inequality/reduction. The integer fingerprint alone supplies neither.

Replay:
```python
from fractions import Fraction as F
def bounds(t,m):
    L=2*sum(t**(2*j+1)/F(2*j+1) for j in range(m))
    return L,L+2*t**(2*m+1)/((2*m+1)*(1-t*t))
a,A=bounds(F(389,2181),4); b,B=bounds(F(5872957,11821757),4)
assert F(1,22)<F(2457,6592)*b-A
assert F(2457,6592)*B-a<F(1,21)
```
The consecutive reference follows from the smallest adjacent circular gap among n+1 orbit points, at most 1/(n+1); their difference is one of 1,...,n times t. The phase t=1/(n+1) attains it. This is a logical guard and exact numerical calibration, not reconstruction of the missing LLM reduction or a proof of LRC.
