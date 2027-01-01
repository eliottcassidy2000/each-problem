# All four exact poles of the binary–ternary support series

Keep the true Y=x+Y²+Y³, precision h≥3, and H_r=#{1≤n<2^r : [x^n]Y is nonzero mod 2^h}. No digit padding assumption changes the count. For the ordinary generating function Σ H_r z^r over Q the **reduced denominator** with constant term one is

    (1−z)(1−z²)^(2h−4)(1−2z²)^h.

This extends the [two-unit theorem at even bit lengths](https://github.com/eliottcassidy2000/each-problem/commit/85cda6e8b101f30103069657637e9ecd1a3041f4) and explains the pole pattern found by the [Cartier machine](https://github.com/eliottcassidy2000/each-problem/commit/4765cf4b8b6f3cc6d8a44a0dadd0fbb3d175b244) without enumerating the output states. We use the proof and definitions of the first link, especially the two-unit reduction and zero-run cap.

## The growing terms

For r=2L and 2L+1 the two isolated binomial support counts are eventually, after including n=0, of the form 2^L times polynomials. The two-bit transition still repeats, and one final digit before flushing only changes its terminal vector. The +1/3 count has degree h−1 in both cases with the same leading coefficient 2^(2−h)/(h−1)!: the zero-borrow count is 2^(L+1) for either length since the additional even bit of the exponent is zero. The eigenvalue is 2+z+O(z²) in the **borrow-count variable**, giving h−1 linear choices at top degree. The −1/3 count at precision h−2 has lower degree. Both growth signs ±√2 must occur at full multiplicity h: a single sign at top degree would force the odd/even leading ratio to be ±√2 instead of 1.

## The loss of exactly one order at −1

Let D(r) be the sum of the two positive-index support counts minus H_r. It counts an overlap with weight one if the tree survives, two if it cancels. Set d=2h−4 and c=4/((h−1)!(h−3)!). The even value D(2L)=P(L) is eventually a polynomial of degree d with leading coefficient c by the two-unit result.

The difference D(2L+1)−D(2L) counts just the words with a *prescribed* top bit 2L set. It is eventually polynomial by the same zero-run cap: retain the low digit, the top bit and the ordered list of nonzero intervening base-four digits. There are at most d−1 such intervening digits because the top bit consumes one of the d available borrows. Capping zero gaps at h+2 preserves all terms, and each choice with b capped gaps contributes an eventual polynomial of degree b−1 (zero eventually for b=0).

To reach degree d−1 we need d−1 separated intervening single bits and all d gaps long. The fixed top bit charges the positive carrier once, cleared above the word. The other separated bits must comprise h−2 positive even positions and h−3 odd positions, leaving both terms at valuation h−1. They cancel. Bit zero is optional, and no second bit at the bottom is affordable. Consequently

    D(2L+1) − D(2L) = 4 L^(d−1)/((h−2)!(h−3)!) + O_h(L^(d−2))
                      = (h−1)c L^(d−1) + O_h(L^(d−2)).

One cannot infer the order at −1 just by comparing the two leading terms at equal L. Express both in *the same bit variable*: P(L+1/2)−P(L) has leading coefficient (d/2)c=(h−2)c. The residual difference is therefore c L^(d−1)+O_h(L^(d−2)), nonzero. The nonoscillating polynomial has degree d and the alternating polynomial exactly d−1. Subtracting the two zero sites cannot change either leading term for h≥3.

Thus +1 has multiplicity d+1 and −1 multiplicity d. Together with the growth terms these give the stated denominator. A finite prefix changes only the polynomial part of the generating function. This is the support statistic at the initial state; no claim is made about the characteristic polynomial of a full transition matrix.
