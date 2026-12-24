# S328: exact rearrangement law for same-root Fermat seam words

Source [FERMAT_CLOCK_MEMORY](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_CLOCK_MEMORY.md). Pass 237, actual index 5386, Dec 24, 2026.

For a fixed rooted tournament A and a prescribed multiset of positive near-transitive seam lengths j, there is an exact simultaneous least-resistance order: nondecreasing lengths minimize H, Q(z) for every real z≥1, and all ordered nonempty cover counts F_m; nonincreasing lengths maximize them. In particular a same-order comparison of two phase schedules is not indifferent to their ordering. This applies also when every length is a power of two (literal Fermat blocks). Phase constraints may force a different order, so this does NOT solve the prescribed-target inverse.

## Exchange proof retaining all slot coordinates

Use the source state (Q,R+,R−,B) at arbitrary formal z, where B=Q_(A-v)(z). With j≥1 the same-root update is
```
Q' = z^(j+1)Q + z[(z+1)^j R+ - (z-1)^j R-]
R+'= (z+1)^(j+1)R+ - z^j B
R-'= (z-1)^(j+1)R- + z^j B
B' = z^(j+1)B.
```
Here Q,B,R+ have nonnegative coefficients in z by definition, and R− has nonnegative coefficients in w=z−1 by the source's exact rooted path-end interpretation at z−1.

Say 1≤a<b, d=b−a, and compare word ba (large first) to ab (small first), with exactly the same incoming state. Define
```
T+ = (z+1)^a[(z+1)^d-z^d]
T- = (z-1)^a[z^d-(z-1)^d].
```
Direct expansion of the two linear updates gives the signed high-minus-low differences
```
ΔB = 0
ΔR+ = B z^a(z+1)T+
ΔR- = B z^a(z-1)T-
ΔQ = z^(a+2)(T+ R+ + T- R-) + z^(a+1)(T+ - T-) B.
```
There is no approximation and Q in the incoming state cancels.

In w=z−1 the two T polynomials have nonnegative coefficients, and T+≥T- coefficientwise. Indeed (w+2)^a dominates w^a and the forward difference (w+2)^d−(w+1)^d dominates (w+1)^d−w^d, coefficient by coefficient. For a≥1 and d≥1 the comparison is strict at w=0. Hence ΔQ/z has nonnegative w coefficients; ΔR+≥ΔR-≥0 coefficientwise as well.

This inequality survives ANY common suffix. Since ΔB=0, every later length k multiplies ΔR+ by (z+1)^(k+1) and ΔR- by (z−1)^(k+1). The nonnegative coefficientwise dominance in w persists. Also
ΔQ'/z=z^(k+1)ΔQ/z+(z+1)^kΔR+−(z−1)^kΔR-
has nonnegative coefficients and is strictly positive at z=1 whenever ΔQ/z was. Thus the signed difference is not merely a first-step statement. Adjacent exchanges of inversions now prove the extrema over every permutation of the same multiset. H (z=1) is strict for unequal lengths, since B(1)>0 and T+(1)>T-(1)=0. Q(z) is strict for all z≥1. Hence ascending and descending schedules are the unique minimizing and maximizing words up to swapping equal lengths.

## The stronger ordered-nonempty-slot claim

Write ΔQ(z)=z g(z−1), g nonnegative coefficient polynomial. Ordered nonempty cover counts satisfy F_m=Δ^m Q(0) (unit finite difference). Using the binomial difference sum, Δ^m[z g(z−1)] at zero is m Δ^(m−1)g(0) for m≥1. Each power w^k gives a nonnegative finite difference at 0 (factorial times Stirling number). Therefore F_m(high)≥F_m(low) for every m. The same bubble-sort proof works simultaneously for all m; some highest slot counts may tie. This is a true positive-cone difference for an actual reordering, not only the two-response scalar inequality.

## Exact controls

Integer replay of source recurrence over z=2..7, artificial nonnegative starting values Q∈{1,5,12},R+∈{0,1,4},R−∈{0,1,5},B∈{1,2,7}, pairs 1≤a≤5<a+6 with b∈{a+1,...,6}, and suffixes [],[1],[4],[2,1],[2,5,1] yields 36,450 strict Q comparisons. The theorem for actual tournaments follows from coefficient positivity, not from the controls.

At the literal S328 strong common-clock seed (Q,R+,R−,B)=(13152,7270,3922,4616) at z=2, lengths (1,2,4) give Q=287825856; descending (4,2,1) gives Q=441504192, same order and same root-deleted B=4726784. All three lengths are powers of two. This establishes an exact cost penalty for a permutation of the very same Fermat blocks.

```python
from itertools import product
def step(S,j,z):
 Q,R,M,B=S
 return (z**(j+1)*Q+z*((z+1)**j*R-(z-1)**j*M),
         (z+1)**(j+1)*R-z**j*B,(z-1)**(j+1)*M+z**j*B,z**(j+1)*B)
def go(S,w,z):
 for j in w: S=step(S,j,z)
 return S
checks=0
for z,Q,R,M,B in product(range(2,8),[1,5,12],[0,1,4],[0,1,5],[1,2,7]):
 for a in range(1,6):
  for b in range(a+1,7):
   for t in [[],[1],[4],[2,1],[2,5,1]]:
    assert go((Q,R,M,B),[a,b]+t,z)[0]<go((Q,R,M,B),[b,a]+t,z)[0]
    checks+=1
assert checks==36450
```

Three archive bridges: S328 four-coordinate memory, S326 all-slack greedy ordered-cover dominance, S325 absolute overlap (retiming does not preserve the whole source state). Noether's exact minimum complementary phase schedule is a constrained version; this result solves the fixed multiset part analytically and clarifies why phase and budget must be solved together. It does not claim that fixed phase optima can be sorted or that higher-slot preservation is a constructive proof of Chan–Pak.
