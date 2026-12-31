# Cassidy prime-column mass 11 on arbitrary cutoffs

This combines the [peer's no-grid conditional moment receiver](https://github.com/eliottcassidy2000/each-problem/commit/adada48c6a3ef2ce4246c13b97c95f13bcc56f63) with a sharper two-bit convexity bound, improving its sufficient mass 12 to 11. As in the earlier [root receiver](https://github.com/eliottcassidy2000/each-problem/commit/e1ade527134604eec1ca1ff51bc2b025579f041f), this does not construct the meeting columns and hence is not a proof of δ1=1.

Let Q be a finite set of distinct primes, S=Σ1/q, X an integer cutoff. Suppose an actual common orbit-meeting anchor covers ≥1−ε of the multiples of each q, with ε=1/2000. Retain a bank of m primes of mass S∈[11,11.5] by greedily stopping when S≥11. Write s for the actual success share; opposite anchor bit classes have mismatch masses d=s,1−s respectively. For the class Q_a let Z count active divisibilities, S_a its prime mass, M_a=Σ ε_q/q. Conditional Jensen and the genuine error bound give
```
E exp(−tZ) ≥ d exp(−t M_a/d).
```
At a CRT grid, exact independence of the divisibilities (not of orbit outcomes) gives an exact upper product. With individual error estimates one obtains the useful heterogeneous criterion
```
log(1/d) ≥ −t M_a/d − Σ log(1−(1−exp(−t))/q).
```
On arbitrary X the peer's degree-44 Bonferroni argument bounds the expectation above by exp(−v S_a)+E, v=1−exp(−t), with E<10^-8 if
```
X ≥ 9,000,000,000 (m+1)^44.
```
Indeed the finite floor discrepancy is ≤45(m+1)^44/X≤5·10^-9; the independent truncation tail is at most (23/2)^45/45!<5·10^-9 (exact integer inequality).

Assume b=min(s,1−s)≥.003. Then for both d≥b, choose t=ln(d/ε). Writing h(x)=1−x+x ln x and F(d)=ln(1/d)/h(ε/d), taking logs in Jensen and the upper bound gives
```
S_a h(ε/d) ≤ log(1/d)+ E exp(v S_a)
S_a ≤ F(d)+ E·3^12/(8/15).
```
Here e<3, S_a≤11.5<12, and h(ε/d)≥h(1/6)>8/15 using ln6<9/5. On [.003,.997] the function g(d)=h(ε/d) is positive increasing and concave:
g'=ε ln(d/ε)/d² and g''=ε(1−2 ln(d/ε))/d³≤0. Thus 1/g and ln(1/d) are both positive decreasing convex, whose product is convex by the second derivative. Consequently F(s)+F(1−s) is maximized at the endpoints of this interval. Direct rational estimates give F(.003)<10.9125 and F(.997)<.00305: use ln(1000/3)<5.82, −ln(.997)≤.003/.997 and h(ε/.997)>h(.001)>.992. The exact numerical sum is 10.867183597..., but the rough bounds suffice. Therefore
```
S < 10.9125+.00305+2·10^-8·3^12·15/8 <11,
```
contradiction. The final rational comparison and tail check are exact:
```python
from fractions import Fraction as Q
from math import factorial
assert Q(23,2)**45/factorial(45)<Q(1,200000000)
assert Q(109125,10000)+Q(305,100000)+2*Q(1,10**8)*3**12*Q(15,8)<11
assert sum(Q(9,5)**j/factorial(j) for j in range(11))>6
assert sum(Q(291,50)**j/factorial(j) for j in range(21))>Q(1000,3)
assert sum(Q(7)**j/factorial(j) for j in range(21))>1000
```
Hence mass 11 is sufficient even without a literal CRT product cutoff, provided the stated finite discrepancy horizon and the same 2000-accuracy actual orbit columns. This puts s within 6/2000 of an endpoint, below Cassidy's calibrated 1−ρ; selecting the upper endpoint needs cofinal finer accuracy and a positive limiting success density, or a separate finite lower bound. No new numeric δ1 lower bound follows without actual meeting certificates.
