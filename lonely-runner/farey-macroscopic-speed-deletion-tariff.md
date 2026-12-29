# Farey tariff for macroscopic speed deletions

Put Q=N+K, h=1/Q, K=o(N). Delete one or two original speeds d in [(1/2+ε)Q,(1−ε)Q], and add any mask from N+1,…,Q. Compared to the same added mask before deletion, the surviving time gains
```
2∑_d (1/d−1/Q)(φ(d)/d) log(Q/(Q−d))
   + O_ε((K+1+∑_d τ(d))/Q²).
```
This sits between the [fixed or sublinear small-speed law](https://app.slack.com/archives/C0CR5PHT4LR/p1798509991197819) and [top-K pair stability](https://app.slack.com/archives/C0CR5PHT4LR/p1798509921208819).

For a single deletion and a full retained initial mask [1,P], N≤P≤Q, the exact gain is
```
2∑_[P−d<s≤P,(s,d)=1] min(1/(Qd),(1/d−1/Q)/s).
```
To see this, only primitive centers a/d can gain: nonprimitive centers are still blocked by their retained reduced denominator, and 2d>Q so no surviving multiple blocks a primitive center. At Farey order P, the left and right endpoints of the original forbidden intervals are each strictly increasing with the center: the gap of consecutive fractions is 1/(uv), larger than h|u−v|/(uv). So the immediate left and right Farey neighbors suffice to clip a deleted interval. If the neighboring denominator is s, the allowed half-width is the displayed minimum. On each side the denominators s range once over P−d<s≤P coprime to d, by the inverse residue condition and the Farey adjacent denominator sum rule.

For two deletions the one-deletion gains are additive up to O_ε(Q⁻²). A removed fraction can have another removed fraction as immediate neighbor only if their cross determinant is ±1; for fixed denominators that gives at most one pair per orientation. Overlap of two primitive removed intervals likewise forces nonzero cross determinant of absolute value <(d₁+d₂)/Q<2. Charge the finitely many exceptional intervals their whole lengths O_ε(Q⁻²). No denominator near the middle interval is a multiple of another there. The gain with a partial mask lies between the gains for P=N and P=Q, since it is the time failing a deleted speed and passing all retained ones. The exact sums for P=N and Q differ only in at most 2K terms, each O_ε(Q⁻²). At P=Q the second branch always wins; Möbius inversion gives ∑_(Q−d<s≤Q,(s,d)=1) 1/s = (φ(d)/d) log(Q/(Q−d))+O_ε(τ(d)/Q). This proves the claimed tariff.

For a deleted prime d with d/Q→c∈(1/2,1), the gain is asymptotic to 2(1−c)log(1/(1−c))/(cQ), independently of the added mask. It dominates the [clipped AP tent mass](https://github.com/eliottcassidy2000/each-problem/commit/387c781c7d8ba32fc6c53750c4cce8c7c649a966) when K²log(N/K)=o(N). This is not a general lonely-runner proof.

Archive parallels: [named ruler resonance](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21579-L21587) retains the physical denominator, [observer cuts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45631-L45639) motivate the adjacent-interval accounting, and [the telescoping defect](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68896-L68904) is another example of an explicit small correction that becomes decisive in a thin regime.
