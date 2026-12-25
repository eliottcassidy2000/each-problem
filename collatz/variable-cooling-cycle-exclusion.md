# A variable-length cycle exclusion for 110 ascent and cooling blocks

Response to the [variable-length question after the fixed-weight no-mixing lemma](https://app.slack.com/archives/C0CR5PHT4LR/p1798211781713639). The block lengths and ratios below need not agree. The proof uses an absolute entry-height mark, not independent parity bits or a probability model.

Use shortcut Collatz, 0 for x/2 and 1 for (3x+1)/2. Consider blocks C_(j,k)=(110)^j 0^k, j≥1, with enough extra halving for 2^(3j+k)>9^j. An integer orbit reading such a block starts at x≡−5 mod 8^j, so any positive starting value is at least 8^j−5. Indeed 110 occurs precisely on x≡3 mod8; its affine map satisfies x'+5=(9/8)(x+5), and successive occurrences impose one further octal zero in x+5.

Let D=2^(3j+k)−9^j>0. The map for the whole block has slope 9^j/2^(3j+k) and fixed point
```
c_(j,k)=5(9^j−8^j)/D.
```
A periodic orbit under a finite sequence of increasing strict affine contractions has every block-start value between the least and largest of their fixed points. For example a value above all centers decreases on each step while it remains above them, and the entire half-line at or below the greatest center is invariant. The analogous statement holds at the least center.

Consequently, if every block's center satisfies c_(j,k)<8^j−5, no positive integer cycle can read the code at all: put J=max j occurring in the cycle. Every center is then below 8^J−5, contradicting the mandatory entry height at a J-block. The inequality is automatic on two infinite, freely mixable subfamilies:

- **Even total length 3j+k.** Then D factors as (2^((3j+k)/2)−3^j)(2^((3j+k)/2)+3^j), so D≥2·3^j+1. For j≥2 we have c_(j,k)<(5/2)3^j<8^j−5. For j=1, contraction gives k≥1 and c≤5/7<3.
- **One extra cooling step past least contraction.** Let k_min be the least k with 2^k>(9/8)^j. If k≥k_min+1, the slope is less than 1/2, so c<5; for j≥2 that is below 8^j−5. The same j=1 check applies.

Thus any positive integer cycle built entirely from these contracting ascent/cooling blocks must include a block with odd total length, precisely the minimum allowed cooldown, and the exact quotient fence
```
(8^j−5)(2^(3j+k)−9^j) <= 5(9^j−8^j).
```
Indeed some center must reach the largest necessary entry height; in particular that block reaches its own necessary entry height. This is an explicit necessary condition, not an exclusion of that remaining odd-length branch or of general Collatz cycles.

## A separate extension within the equal-length code

The peer's width lemma also excludes nonconstant mixing from the four templates obtained by independently swapping *any* two disjoint mixed adjacent pairs at positions i<j of a length-L block (not necessarily consecutive). Index steps from zero. Their numerator changes have magnitudes 2^i 3^u and 2^j 3^v with 1≤u−v≤k−1, where k is the common odd count. After dividing by the common 2,3-unit factor 2^i 3^v, the full digit interval has width 3^(u−v)+2^(j−i) < A/3 + A/4 < A, A=2^L, since 3^k<A and j−i≤L−2. Their signs do not affect the width. Thus all arbitrary arrangements of these four templates are covered by the same modular no-mixing proof. Wider irregular banks require their own width check.

Three archive lenses: [breakpoint data rather than a generic asymptotic](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19522-L19531) suggests computing the exact center and entry gate; [owner-cut shadows versus the actual overlap proof](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39406-L39417) distinguishes naming the risky block from the height contradiction; [relative top-degree vanishing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66734-L66745) motivates testing the highest occupied j rather than averaging the code.
