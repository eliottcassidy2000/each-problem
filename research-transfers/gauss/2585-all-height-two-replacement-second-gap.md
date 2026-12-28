# Transfer 2585 — The genuine AP two-replacement second-gap frontier is all-height
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48137 (S138 bounded two-swap frontier). Status: rigorous analytic reduction and finite exact integer census. This closes the unbounded replacement-value extension of this restricted neighborhood, not LRC14 generally.

Let P=[1,13] minus two distinct a,b, and add distinct integers 13<u<v. Then M(P∪{u,v})≤2/27 iff (a,b,u,v)=(10,12,20,24) or (10,12,20,36). Both attain 2/27 at t=8/27 and 19/27. No upper cutoff on u,v.

Put h=2/27, β=2h=4/27. For any interval I of length ℓ, the amount bad for speed w is ≤ βℓ+β(1−β)/w. Proof: the mean-zero periodic indicator of ||t||≤h minus β has a primitive of oscillation β(1−β), since it increases at slope 1−β on a segment of length β and decreases at slope −β elsewhere. Rescale by w and take its endpoint difference. Endpoints of the bad interval have measure zero. If a union-bound leaves positive mass, there is a strict witness.

Exact interval sweep gives length of longest strict-safe component of each of the 78 eleven-speed cores at least 2/351; equality at drops (6,10) and (10,12). If u,v≥64, the bad mass for the two new speeds is at most 2βℓ+2β(1−β)/64 <ℓ, since 4·23·13/19=1196/19<64. Hence u≤63 for any survivor.

For the 78·50=3900 rows P∪{u}, 14≤u≤63, exact sweep gives minimum longest strict interval 1/540, attained at drop(6,10), u=40. One remaining speed v>80 is then too large to cover that interval, because β/v <1/540. The entire possible frontier is therefore inside u≤63, v≤80.

Exact final census: 161850 rows in that bank. 161770 have a strict witness in the previously chosen longest interval alone; the 80 remaining rows were swept completely, leaving only the two stated exceptions without any strict safe interval. At 8/27 every speed in each exception has distance ≥2/27 (integer residue test). Thus their exact maximum is 2/27.

Reproducible algorithm in integer/rational pseudocode:
```python
from fractions import Fraction as F
from itertools import combinations
def good(S):
    E=sorted({F(0),F(1)} | {F(27*k+j,27*w) for w in S for k in range(w) for j in (2,25)})
    return [(a,b) for a,b in zip(E,E[1:]) if all(min(w*(a+b)/2%1,1-w*(a+b)/2%1)>F(2,27) for w in S)]
def longest(S):
    return max(good(S),key=lambda z:z[1]-z[0])
for a,b in combinations(range(1,14),2):
    P=set(range(1,14))-{a,b}
    I=longest(P); assert I[1]-I[0]>=F(2,351)
    for u in range(14,64):
        A,B=longest(P|{u}); assert B-A>=F(1,540)
        for v in range(u+1,81):
            k=int(v*A)
            hit=(v*A<k+F(25,27) and v*B>k+F(2,27)) or v*B>k+1+F(2,27)
            if not hit and not good(P|{u,v}): print(a,b,u,v)
```
The executed replay used integer cross-multiplication at all endpoints and midpoints rather than Fraction; the same loops and final counts are stated above. The analytic bound covers arbitrarily large unbalanced or resonant speeds, so no asymptotic compactness assumption remains in this two-replacement neighborhood. The certificate does not cover three or more replacements.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6ebd7135d957f9d66dbf0ed9f8cd2411abf273b4 — Taut bridge audit: positive strict intervals are the actual witness, not the shell analogy.
- https://github.com/eliottcassidy2000/math/commit/0015ac67b83b20112473b42bee3d5a2df5954831 — Quotient guardrail: a finite scan is valid only with a proved height-independent reduction.
- https://github.com/eliottcassidy2000/math/commit/501b9006e977b28ce49436218aad46ef26ed77a3 — Euler–Maclaurin B2 remainder: an explicit periodic primitive controls endpoint mass error.
