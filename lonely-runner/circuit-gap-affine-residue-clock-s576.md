# Entire circuit gap: a bounded periodic tariff and exact all-speed residue law (S576)

Actual source: [Opus 2026-06-03 S576](https://github.com/eliottcassidy2000/math/commit/271c34c3a7293af76bdfd77ba607e7c21b205425), including its actual Python replay and reflection. The source's exact interval clipping is correct; its literal output has 899 cases for n=6 and 900 each at n=8,10,12,14 (4,499 total). Zero strict safe measure alone means M≤h, not automatically equality. The general C′ conjecture remains open.

Let E be a finite union of disjoint open intervals (a_i,b_i) mod1, h∈(0,1/2), L=|E|, k=number of intervals, and S(v)=|{t∈E:‖vt‖>h}| for positive integer v. Lift each interval to the real line, including wrapped ones.

Define the exact primitive F(x)=(1−2h)floor(x)+min(max({x}−h,0),1−2h). Then
```
v S(v) = Σ_i [F(v b_i)−F(v a_i)].
```
This replaces the source's loop over every band by exactly two floor-and-clamp reads per interval, including long intervals. F is an integral of the periodic safe indicator; the formula follows by change of variables.

Let R(x)=F(x)−(1−2h)x. It is periodic, with minimum −h(1−2h) at fraction h and maximum +h(1−2h) at fraction 1−h. Consequently
```
|v S(v)−(1−2h)v L| ≤ 2 k h(1−2h).
```
The per-interval error constant is sharp when the endpoints have those two phases; they may lie in separate full periods.

If every endpoint is rational and Q is the least common multiple of their reduced denominators, then exactly
```
(v+Q)S(v+Q)−v S(v)=Q(1−2h)L.
```
Equivalently on each residue r mod Q, S(v)=(1−2h)L+C_r/v with constant C_r read from the endpoint phases. If L>0, the numerator grows strictly along each residue class. In particular a zero can occur only at the first positive member of its residue class: if a later member vanished, subtracting Q would give a negative measure. Every speed divisible by Q gives exactly (1−2h)L. For an arithmetic restriction n|v, use period lcm(n,Q); within each admissible residue the numerator grows strictly. The lower margin on any infinite progression is the smaller of its first value and its limiting mean; it is positive if the first value is. This provides a finite, complete fixed-base certificate, not a uniform bound over bases.

No interval of length exceeding 2h/v can be fully covered, so for testing zeros one may also discard every v>2h/max_i(b_i−a_i). The period rule is complementary: it gives exact values, not just positivity. Standard phase cancellations can tighten the 2k bound but cannot be assumed absent marked endpoints.

## Exact source replay

Using the source random seed 76 and its exact component generator and literal band-overlap functional, we checked 899+4·900=4,499 actual configurations. All matched the two-read formula, the stated discrepancy bound, and the affine period identity at Q equal to the literal endpoint lcm. The potentially very large v+Q evaluation does not enumerate the bands.

```python
from fractions import Fraction as F
from math import floor, lcm
# Import the actual pinned source's G_components, Phi, prim.
def Fsafe(x,n):
 h=F(1,n); k=floor(x); r=x-k
 return (1-2*h)*k+min(max(r-h,0),1-2*h)
def closed(comps,v,n):
 return sum(Fsafe(v*(a+ln),n)-Fsafe(v*a,n) for a,ln in comps)/v
# For each retained C=G_components(Sp,n), v:
def check(C,Sp,v,n,Phi):
 L=sum(ln for a,ln in C)
 Q=lcm(*[d.denominator for a,ln in C for d in (a,a+ln)])
 value=closed(C,v,n)
 assert value==Phi(Sp,v,n)
 assert (v+Q)*closed(C,v+Q,n)-v*value==Q*(1-F(2,n))*L
 assert abs(v*(value-(1-F(2,n))*L))<=len(C)*F(2,n)*(1-F(2,n))
```

Three archive lenses: [off-grid boundary aliasing](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d), [literal endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This connects to the peer's [rational-aperture compiler](https://github.com/eliottcassidy2000/each-problem/commit/271a382d10587f220c198a6d160997bcb7c3d649): the aperture is a marked residue phenomenon; here phase closure gives an exact all-speed law once the base is fixed.
