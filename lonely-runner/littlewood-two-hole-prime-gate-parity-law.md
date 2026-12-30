# Exact parity law for the second minimizing two-hole prime gate

2026-12-30. Answers the remaining equality case in [the two omitted prime gates theorem](https://github.com/eliottcassidy2000/each-problem/commit/fb6314f953c6501f78de9103ab3a78a7d3f55c09).

Let p≥7 be an odd prime, m=(p−1)/2, s=m−1=(p−3)/2, and h=1/p. From {1,...,p−1} omit the pair {s,p−1}, dilate the remaining speeds by p, and append any b distinct breakers from {1,...,p−1}, where 3b<p (in particular any two breakers). Let G be the maximum open strict-safe component length at clearance h.

**Theorem.**
```
              1/[p²(p−3)]                        if p≡3 mod4,
G = {
              (p+5)/[p²(p−3)(p+1)]              if p≡1 mod4.
```
Thus this alternative hole pair ties the adjacent-half-hole minimum exactly for p≡3 mod4, for every fixed breaker pair, not merely in an aggregate census. Combining with the earlier theorem gives the complete minimizing hole classification.

## 1. Exact Farey chamber clipping

Work first in core time τ=p u. The undilated retained speeds are [1,p−2] with only s removed. Every endpoint of the Farey sequence of order p−2 is unsafe: for a reduced endpoint of denominator b≤p−2, speed b is retained unless b=s; in that exceptional case the retained speed 2s=p−3 also vanishes there.

Consider adjacent Farey fractions a/b<c/d of this order. Their determinant bc−ad is one and b+d>p−2. Define b*=b when b≠s, and b*=2s when b=s; similarly d*. All retained speeds whose phase zero lies at the left endpoint are multiples of b, and b* is the least such speed. Thus the left constraint is τ>a/b+1/(p b*). The right constraint is τ<c/d−1/(p d*).

No other zero of any retained runner can be closer in phase. Indeed, let k/v be a zero with v retained. If its reduced fraction lies strictly to the left of a/b, then for τ in the chamber,
```
vτ−k > va/b−k ≥ 1/b > 1/p,
```
by the integer determinant. The same holds on the right with d, and there is no interior zero because the endpoints are Farey adjacent. If k/v equals an endpoint its constraint is covered by the least retained multiple b* or d*. Consequently the exact strict-safe width in this chamber is the positive part of
```
1/(bd) − 1/(p b*) − 1/(p d*).
```
Since every Farey endpoint is unsafe, these open components cannot join across endpoints.

## 2. Maximizing the width

Set L=1/[p(p−3)]. If neither denominator is s, the width is (p−b−d)/(pbd), positive only when b+d=p−1, and then at most 1/[p(p−2)]<L because bd≥p−2.

If b=s (the other ordering is symmetric), d must satisfy
```
d≥s+2, d≤p−2, gcd(s,d)=1.
```
The exact width is
```
1/(sd)−1/(2ps)−1/(pd) = L*(p+3−d)/d,
```
decreasing strictly with positive d. Every coprime ordered denominator pair ≤p−2 with sum>p−2 occurs as adjacent Farey denominators, so the least admissible d gives an actual chamber.

* If p≡1 mod4, then s is odd and gcd(s,s+2)=1. Thus d_min=s+2=(p+1)/2 and the maximal special width is L*(p+5)/(p+1)>L.
* If p≡3 mod4, then s is even, so s+2 is not coprime. But gcd(s,s+3)=gcd(s,3)=1 because p is prime≥7. Hence d_min=s+3=(p+3)/2, and the maximal width is precisely L.

The p=7 case also satisfies the denominator guard: s=2,d_min=5=p−2. Thus all primes in the stated range are covered.

## 3. Every permitted breaker collection preserves an entire maximal component

Let W_max be the maximal core width found above; it satisfies L≤W_max<2L. Lift a maximal open core interval to each of the p translated components u=(k+τ)/p, k=0,...,p−1. At the midpoint, a breaker r∈{1,...,p−1} has phases on a translated complete p-grid. Throughout the interval its displacement from its midpoint is at most r W_max/(2p)<L.

Exclude midpoint phases with circle distance from zero at most h+L. This is a closed arc of length 2(h+L)<3/p; therefore it contains at most three points of the translated grid. Each breaker forbids at most three of the p lift indices k. Since 3b<p, at least one common lift avoids all these forbidden midpoint phases. At that lift every breaker is strictly clear throughout the entire open core component. The full width W_max/p is attained.

Conversely, adding breakers cannot enlarge the lifted core components. This proves the exact formula for all the allowed collections. No independence assumption between breaker marks is made.

## Exact arithmetic crosscheck

A Farey endpoint clipping replay of the core (integer cross multiplication) for p=7,11,13,17,19,23,29,31,37,41,43,47,53 gives respectively maximal core widths

```
1/28, 1/88, 9/910, 11/2142, 1/304, 1/460,
17/11310, 1/868, 21/23902, 23/32718, 1/1720, 1/2068, 29/71550.
```

The maximizing adjacent denominators are precisely the two orders of (s,d_min) in each of these cases, as the monotonic width formula predicts. The analytic proof, not these finite checks, establishes the parity law for all primes.

This resolves a specific two-hole prime-gate width problem. It does not classify unrestricted speed spectra or prove the general Lonely Runner conjecture.