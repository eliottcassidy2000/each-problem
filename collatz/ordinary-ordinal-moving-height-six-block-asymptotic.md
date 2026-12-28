# Uniform strict ordinal exception count: six-block simplex resolves the moving-height asymptotic

This develops the fixed-offset [owner law](https://github.com/eliottcassidy2000/each-problem/commit/d6dcf5e7871862474a32c5ea079b4247815d5715) in response to [Shannon's uniform-height question](https://app.slack.com/archives/C0CR5PHT4LR/p1798467665947609) and [Euler's subpolynomial upper bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798467688729079). The new feature is a **constant-size six-block grid**, not a CRT period growing exponentially in the inverse depth. Thus the exact leading constant is uniform much further than logarithmic heights.

Let X=log₂ N, A_h(N) count strict ordinal exceptions by shortcut time floor(log₂ n)+h as in the owner law. For integer h≥5 set
d=floor(log₃(25·2^(h−8))),
B=1+[19·2^(h−8)>3^d],
M_h(X)=B X^(d+1)/(2·3^(d−1)·(d+1)!).

There are absolute constants c,C>0 such that, uniformly for 5≤h≤cX and all sufficiently large X,

**exp(−C h²/X) ≤ A_h(N)/M_h(X) ≤ exp(C h²/X).**

In particular the exact leading term A_h(N)~M_h(X) is uniform whenever h=o(sqrt X). More generally for h→∞, h=o(X),

log A_h(N) ~ (h log₃2) log(X/h),

where logs in this last formula are natural except the definition of X. This sharply identifies the sublinear-degree growth scale, not just N^o(1). There is no statement about escape or descent after the ordinal deadline.

## 1. Exact local block mass

For a fixed terminal x coprime to 3, consider r incoming odd steps with reverse gaps e_1,...,e_r≥1 and initial halving exponent a≥0. Use the ordinary reverse recurrence y_0=x, y_j=(2^e_j y_(j−1)−1)/3, requiring positive integral y_j, and 3∤y_j for j<r.

Partition each e_j into disjoint six-blocks 6b_j+{1,2,3,4,5,6}; partition a into 6b_0+{0,1,2,3,4,5}. For every fixed block vector b, there are **exactly 6·3·2^(r−1)** admissible tuples when r≥1.

Indeed for any fixed valid prefix and its *actual* current residue y coprime to 3, the six exponent choices run through the units modulo 9. Three satisfy 2^e y≡1 mod 3, of which two give a nonzero next residue mod 3. The nonfinal step therefore has precisely two admissible choices, the final one exactly three, regardless of prior choices. This is a conditional counting identity on each rectangular block, not an independence hypothesis and not a claim that individual exponents can be determined mod 6 jointly. A product block contains exactly the stated number by induction; the first a-coordinate contributes six.

Writing ρ_r=1/(2·3^(r−1)), the fraction of admissible points in *every* block is ρ_r. We need no period 2·3^(r−1) for the full residue vector.

## 2. Uniform simplex volume

For total budget a+Σe_j≤Y, a whole block is included when 6Σb_j≤Y−6(r+1), and any included tuple must be in a block with 6Σb_j≤Y. Count these nonnegative block vectors by binomial coefficients. For Y≥12(r+1), the bounds give

ρ_r Y^(r+1)/(r+1)! · exp(±O((r+1)²/Y)),

where the notation means an upper and lower bound with absolute constants. This follows directly by expanding the product formula for binom(floor(Y/6)+r+1,r+1); the six-block mass is ρ_r6^(r+1). The same bound after translating the first gap by a multiple of six holds when requiring e_1≥K, at the cost of shifting the budget by at most K+6. No exponential CRT-cell boundary error occurs.

## 3. Top-depth lower bound

The owner law shows that the maximal depth d has precisely the odd terminals 25 and, if B=2, 19, both at local reversal length eight. Their cutoff is
x−Σ_{j=1}^d 3^(j−1) 2^(-E_j) ≥ 3^d 2^(8−h)
where E_j=Σ_{i≤j}e_i. The margin δ=x−3^d2^(8−h) is positive, and because it is dyadic with denominator at most 2^h it is at least 2^-h. Requiring e_1≥2h+10 is sufficient: the whole carry sum is ≤2^-e_1 Σ_j3^(j−1)<2^-e_1 3^d, and 3^d≤25·2^(h−8).

For these accepted paths n≤x 2^(a+E_d)≤25·2^(a+E_d), so budget X−5 suffices for n≤N. Each of the B distinct top owners gives distinct seeds (the d-th accelerated odd checkpoint is unique), and parameter tuples are injective after fixing its terminal. The shifted whole-block estimate yields the lower bound M_h(X) exp(−O(h²/X)): d=O(h), the shifts are O(h), and h≤cX for a sufficiently small absolute c.

## 4. Top upper bound and lower-depth owners

For any legitimate witness of length l, the exact height guard implies log₂ n≥a+Σe_j+l−h. Thus a+Σe_j≤X+h. Top-depth witnesses can use only the same B odd terminals; normalizing an even owner to its odd part shifts the final gap by its power of two, at most l-independent O(1) at the top because all top owners lie in the L+5 bank. This gives the upper estimate M_h(X) exp(O(h²/X)) for their union.

We must control the remaining arities uniformly. If an interval can support r=d−j incoming odd steps, its normalized entrance x/2^l exceeds 3^r/2^h> (25/768)3^-j (for r=0 use a non-strict height guard, which still exceeds the latter constant). The sorted-carry/Rhin estimate R(l,k)≤1200l^14(2/3)^l therefore implies l≤C_0(j+1) for an absolute C_0. In particular the whole possible interval bank at this depth has at most C_1^(j+1) entries, independent of h. To bound x use x≤2^l R(l,k)≤2^l(3/2)^l=3^l, since the denominator 2^l−3^k is a positive integer. Summing over lengths absorbs the polynomial factor into C_1.

For r≥1, ignore the height guard except for the total budget X+h, and count all admissible tuples by the block upper bound; there is no need to normalize even x or deduplicate lower-depth witnesses for this upper estimate. Compared with one top owner's leading term, the ratio is bounded by

C_1^(j+1) · 3^j · (d+1)! / (r+1)! · X^-j · exp(O(h²/X))
≤ C_1 · (3 C_1(d+1)/X)^j · exp(O(h²/X)).

For r=0 the count is at most C_1^(d+1)(X+O(h)+1), just the dyadic rays, and the same geometric bound holds after enlarging C_1 (the factor 2·3^(d−1) is ≤3^d for d≥1). Summing j≥1 costs O(h/X) times the common exponential factor. Choose c small enough that the geometric ratio is ≤1/2. Since h≥5, the extra log factor O(h/X) is absorbed by O(h²/X). This proves the two-sided uniform estimate.

## 5. Consequences

Taking logs and Stirling gives log A_h=(d+1)log X−log((d+1)!)−(d−1)log3+log(B/2)+O(h²/X). When h→∞, h=o(X), d~h log₃2 and log(X/h)→∞; all lower terms are O(h+log X+h²/X) apart from the extra log X from the leading a-coordinate. Relative to h log(X/h), log X is negligible for h→∞ (split h≤sqrt X and h>sqrt X). The stated asymptotic follows.

The result uses the finite interval cutoff only for the decaying lower-depth bank; it does not assume that the fixed-h O_h error is uniform. The key improvement is the exact local six-block count. The next scale h~sqrt X may require resolving the O(1) correction using the block boundary and bounded innermost gap, not just increasing the CRT period.

## Archive cross-lenses

- [Oracle S25 holdback clock](https://github.com/eliottcassidy2000/math/commit/743b19cd69246e10b0b07c42328d3c80ca37a532): keep literal local persistence intervals rather than aggregate frequencies; here each six-exponent block has exact conditional mass.
- [KPS S74 cumulative coprime dominance](https://github.com/eliottcassidy2000/math/commit/eccd4d8585ed9f42123d3b2426af1a4fbc0f14d4): the layer-cake is the controlled object, not every primitive pattern; here lower-depth interval banks are bounded in terms of lost depth.
- [Opus S423 tuned multinomial obstruction](https://github.com/eliottcassidy2000/math/commit/b436291201fa1aba092c9fb1c745e4cbe5cbb02f): cancellation at a tuned phase need not be cyclotomic; our weight is an unconditional integer count over each block, not a globally periodic individual trajectory.

This complements Hadamard's exact L+7 shell quasipolynomial [minimal period six](https://app.slack.com/archives/C0CR5PHT4LR/p1798467892953439): the common block is now six at every arity for aggregate mass, while the exact fixed-offset generating function can retain additional mixed-gap periods.
