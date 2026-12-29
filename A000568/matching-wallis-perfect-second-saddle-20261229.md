# Matching Wallis returns: the perfect matching has a second equal saddle

Let n=2r+m, with r fixed disjoint marked arcs in a uniform labeled tournament, and P the probability all their single flips preserve sorted scores individually. Let B_j=binom(2j,j)/4^j, so the single-arc probability is B_(n−2). This closes the range m=o(n) at the boundary of the [proportional matching integral](https://app.slack.com/archives/C0CR5PHT4LR/p1798514109998599), extending the [fixed-r result](https://github.com/eliottcassidy2000/each-problem/commit/d1ce4e2bbd63747067a8f39b0f304c986d44629b).

As n→∞ with m=o(n),
```
P/B_(n−2)^r = [1 + 1_(m=0)] exp(−1/16) + o(1).
```
Thus an unmatched vertex removes an entire copy of the saddle, even if m=1. The formula is uniform along sequences alternating between perfect and imperfect matchings.

**Fourier partition.** The neutrality condition equates the two endpoints' numbers of wins outside their own pair. Integrate its characteristic function on the r-torus with normalized measure. Each unmatched vertex contributes cos²(t_i/2) to mark i; each cross-board contributes [(cos t_i+cos t_j)/2]². Thus the full nonnegative integrand is
```
∏_i cos^(2m)(t_i/2) · ∏_(i<j) [(cos t_i+cos t_j)/2]².
```
Partition using the sign of cos t_i. In the all-positive sector set Z_i=tan²(t_i/2)≤1. Factoring out the Wallis powers makes the normalized integral
```
E[ 1_{max Z_i≤1} ∏_(i<j)(1−Z_iZ_j)² ],
```
where Z_i are independent beta-prime (1/2,n−3/2), from the density proportional to cos^(2(n−2))(t/2). Their sum tends in L² to 1/4 and their sum of squares tends to zero in mean, by the first two beta integrals. Thus max Z_i→0 in probability and the product tends in probability to exp(−1/16) (twice the pair log sum has leading value −(ΣZ_i)²+ΣZ_i²). That sector is bounded by one, so the normalized integral tends to the displayed value.

For the all-negative sector shift every t_i by π; pair factors are unchanged. If m=0 this is exactly the same integral. Otherwise the unmatched-vertex powers on the shifted positive sector cost at most 2^(−mr). The pair factors there give an upper bound B_(2r−2)^r without the unmatched terms. Its ratio to B_(n−2)^r is exp(O(m)), by the exact recurrence B_j/B_(j−1)=(2j−1)/(2j). Thus this sector is negligible for every m≥1 in the range.

For mixed sectors let k≤r/2 be the size of the smaller shore. Each opposite-sign pair contributes at most 1/4. Within a shore of size ℓ, shift if necessary and factor as in the all-positive sector; with unmatched-vertex powers dropped, the integral is bounded by B_(2ℓ−2)^ℓ. The ratio for the large shore to its Wallis normalization is at most exp(O(m+k)) by the recurrence. For the small shore the ratio is at most (C√n)^k by B_(2k−2)≤1 and the central-binomial estimate for B_(n−2). Summing both shore assignments over k≥1 yields at most
```
2 Σ_(1≤k≤r/2) binom(r,k) 4^(−k(r−k)) (C√n)^k exp(O(m+k)) = o(1),
```
since m=o(r). This retains the isolated negative saddle without using a beta-prime pointwise domination bound that fails at the perfect matching.

Archive lenses: [short relation lattice](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23325-L23333) emphasizes the extra common phase; [first decisive defect test](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47642-L47650) requires retaining the boundary case rather than extrapolating; [route-miner guardrails](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68931-L68939) motivate the separate sector control. This is a matched local-return probability, not a global score-state dynamics claim.
