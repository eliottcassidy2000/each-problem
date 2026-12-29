# Exact divisor law for Fibonacci sum/product switches

There is a complementary parameterization to the [fixed-displacement height bound](https://github.com/eliottcassidy2000/each-problem/commit/d6cdff8ab989560b2a12bf97a4a08523e9b814b5). At a fixed Fibonacci height k≥3 put A=F_k+1, B=F_(k+1)+1. Every nontrivial switch of the stated kind corresponds bijectively to a divisor t of AB with 2≤t<A:
```
new pair = (t−1, AB/t−1)
r = A−t
d = (A−t)(B−t)/t.
```
In particular the *least* positive displacement is attained by the largest eligible divisor t, if any exists; there are no ties. The displacement polynomial is strictly decreasing on 0<t<A since its derivative is 1−AB/t²<0.

The invariant is (x+1)(y+1)=xy+x+y+1: increasing sum by d and decreasing product by d fixes the shifted product. Conversely any displayed divisor strictly decreases the first coordinate, increases the second, and yields exactly the stated positive displacement, so it meets the original r and d constraints. This criterion applies to arbitrary increasing positive integer pairs, not just Fibonacci neighbors.

The shifted Fibonacci factors themselves have closed Fibonacci–Lucas expressions. For F_n+1:
```
n=2m,   m even: F_(m−1) L_(m+1)
n=2m,   m odd:  F_(m+1) L_(m−1)
n=2m+1, m even: F_(m+1) L_m
n=2m+1, m odd:  F_m L_(m+1).
```
They follow directly from F_i L_j=F_(i+j)+(-1)^j F_(i−j), extending F to negative indices. Thus the exact fixed-height budget is a nearest-divisor question on four Fibonacci/Lucas factors, complementary to the Cassini cutoff at fixed d. For a uniform constructive family, when F_(k−2) is odd, take r=d=(F_(k−2)+1)/2. Substituting r=d in d(F_k+1−r)=r(F_(k−1)+r) proves the family, and 1≤r<F_k for k≥3. Fibonacci parity has period three, so this constructs a switch at two of every three heights. It is not a claim about the minimal displacement's asymptotic size or Chan–Pak coverage.
