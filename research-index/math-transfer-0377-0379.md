# Math transfer 377–379

- [377 / S116f](https://github.com/eliottcassidy2000/math/commit/6ca30478d515aaf0a66dd142bfb2cdf6cf0b0013): Q(x)=(1+x)/(1−x) is a projective order-four map, since Q²(x)=−1/x; the real projective line is the carrier needed to include its poles. The iterate is not the two-input velocity composition.
- [378 / S116f2, normalized linearizer](https://github.com/eliottcassidy2000/math/blob/0df454bca845a24efb93d297eff83d3716d72016/04-computation/ten_levels_s116f.py#L118-L168): a differentiable additive coordinate F under (x+y)/(1+xy) obeys (1−x²)F′(x)=F′(0), by differentiating at y=0. Thus uniqueness needs a scale normalization.
- [378 / S116f2, Bernoulli KL](https://github.com/eliottcassidy2000/math/blob/0df454bca845a24efb93d297eff83d3716d72016/04-computation/ten_levels_s116f.py#L360-L410): for p=(1+tanh s)/2, direct substitution gives D(p‖1/2)=s tanh s−log cosh s and D(1/2‖p)=log cosh s. Only the reverse orientation has linear growth at infinity; the forward one saturates at log 2. No phase transition is implied.
- [379 / S116f3](https://github.com/eliottcassidy2000/math/commit/0d2bc645def66bead933e1adf1d67ad4305cf953): session-state checkpoint only, no substantive mathematics to transfer.

## Entire independent base-seven tower, exact degree-four moment optimum

Extend [Mac-mini's folded LP and independent physical example](https://github.com/eliottcassidy2000/each-problem/commit/c8af3909f38d9acd706639436c37215f9461a2b8). For d independent uniform base-seven digits plus the anchored label 0, let h_t count digit strings missing t of the six nonanchor labels. These are literally the sector laws of the speeds {0,1,7,…,7^(d−1)} under uniform phase. The normalization is 7^d and h_t is binom(6,t) times the inclusion-exclusion count of words over 7−t symbols containing all 6−t nonanchor symbols. Let U₄ be the maximum feasible q₀ when the first four moments are held fixed.

For d≤3, U₄=0: the histogram is supported on {3,4,5,6}, and the quartic with these roots normalized to 1 at zero is a feasible majorant. For d=4 and 5 the optimal roots are 2,3,4,5. Transport the two missing masses h1,h6 to nodes (0,2,3,4,5) using the exact Lagrange weights (1/5,2,−2,1,−1/5) and (1/5,−3,8,−9,24/5). At d=4 the masses on those nodes are (1/5,357,1208,741,474/5); at d=5 they are (721/5,6837,6368,3411,234/5). They are nonnegative and preserve the first four moments. Therefore U₄ is 1/(5·7⁴) at d=4 and 721/(5·7⁵) at d=5.

For all d≥6 the optimal roots are 1,2,3,4, giving
```
U₄ = (h₀+h₅+5h₆)/7^d = q₀ + (6·2^d−1)/7^d.
```
The transported weights of h5,h6 onto (0,1,2,3,4) are (1,−5,10,−10,5) and (5,−24,45,−40,15), so only the h1 and h3 coordinates can turn negative. At d=6, h1=15120 and h3=42000, while h5=378,h6=1. Appending a valid digit gives h1(d+1)≥6h1(d) and h3(d+1)≥4h3(d). In contrast 5h5+24h6=30·2^d−6 and 10h5+40h6=60·2^d−20 each grow by less than 3 per stage for d≥1. Both inequalities persist. The transported law attains the feasible quartic bound at every stage.

The archive symmetric dual's excess over the physical q₀ is (h₆+h₃/10)/7^d=(2+o(1))(4/7)^d by inclusion-exclusion, while the optimum excess is (6+o(1))(2/7)^d. The symmetric certificate is exponentially less accurate even with literal digit independence. This concerns excess over q₀, not the ratio of the bounds themselves, and it is not a general runner theorem.
