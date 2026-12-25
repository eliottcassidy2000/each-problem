# The exact late-visit spectrum separates cyclic and escaping mass multisets

Input: [Plasma's late-visit singular value theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/component_spectrum.tex#L807-L838). An unmarked limiting singular list is the multiset union of singletons d_C for cyclic components and towers
```
{ a/(2j-1) : j=1,2,... },   a=2 d_C/pi,
```
for escaping components. All physical masses sum to one. The following inversion requires the **exact infinite limiting list**, not approximations to individual finite-N singular values.

## Prime-denominator probe

Let m(x) be multiplicity at x>0 in the remaining list. For r>0 define
```
P_R(r) = sum_(odd primes p<=R) m(r/p)/p.
```
All singleton contributions to P_R(r) are bounded by total remaining singleton mass divided by r, since the r/p slots are distinct and a hit at p has mass r/p.

If an escape tower has a<r, write a/r in lowest terms when rational. A hit a/(2j-1)=r/p requires that the reduced denominator of a/r be p, as 0<a/r<1. Thus this tower hits at most one tested prime. In that hit, 1/p<=a/r, so the total contribution of all strictly smaller towers is bounded by their total scale divided by r. Irrational ratios contribute no hits.

If there are any remaining towers their largest scale a_max exists by summability. The probe is bounded for every r>a_max, and at r=a_max it diverges by Euler's prime reciprocal sum. There each tied tower contributes exactly sum_(odd p<=R)1/p. Thus a_max is the **largest** r with divergence, and its multiplicity is the limit of P_R(a_max) divided by the odd-prime reciprocal sum. Smaller r need not be classified and may themselves show divergence due to larger towers.

Remove the recovered towers with their multiplicities and repeat. Every positive tower is reached after finitely many rounds, since only finitely many scales exceed it. If there are no towers, every probe is bounded. Removing the entire recovered collection leaves exactly the singleton multiset. This proves uniqueness of both component mass multisets, not their labels, their pairing with cycle slopes, or that any extra component exists.

## Stability in the right metric

For any s>1, the two nonincreasing, zero-padded mass lists of total combined mass at most one form a compact subset of ell^s x ell^s: the jth mass in either list is at most 1/j, tails are uniformly small, and the mass bound is closed by Fatou. The forward map to the sorted singular list is continuous in ell^s, by pairing the singleton terms and pairing each tower with its counterpart, using sum_j(2j-1)^(-s)<infinity. Sorting nonnegative lists does not increase ell^s matching distance: a crossing assignment can be uncrossed by convexity, and finite truncation gives the infinite statement. By injectivity and compactness the inverse is uniformly continuous in ell^s. This is a qualitative modulus, not a finite noisy prime-slot decoder.

The total escaping mass is not continuous in this topology. Keep a common cyclic singleton of weight rho>0, and assign the remaining fixed mass to N equally small cyclic components in one model and N equally small escaping components in the other. The respective residual ell^s norms are O(N^(1/s-1)), but the escape totals differ by 1-rho. This clarifies why the source's moving-index and trace-norm results contain genuinely stronger escape information than fixed-index ell^s convergence.
