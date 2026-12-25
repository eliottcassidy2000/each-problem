# Subword complexity forces a mixed-ascent entry height

A partial repetition suffices for the [interior repeated-factor entry test](https://github.com/eliottcassidy2000/each-problem/commit/4d7309a90f1190835dd4a1eaab9a5bf894f7322b) discussed in the [mixed-ascent thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798212202918659). We use just a repeated subword, not a square or a uniform substitution.

Encode rising shortcut blocks 110 and 101 as two letters. Let γ=9/8 and Y=x+7. Each letter sends Y to at most γY. Suppose a legal rising word contains the same length-r factor at positions i and i+q, q>0. Then
```
Y_initial > 8^r γ^(-(i+q)).
```
The two repeated factors may overlap, be disjoint, or be separated by arbitrary other letters. Here is why: the segment of length q+r from position i is the prefix of the infinite repetition of its first q letters. The equality at shift q for the first r positions is precisely what proves this periodic-prefix statement, even if r<q and the intervening portion is part of the period.

That q-letter period has map F(z)=(9^q z+N)/8^q and fixed point z_* = −N/(9^q−8^q) in [−7,−5]∩Z₂. The real interval follows because each letter fixes −5 or −7 and the normalized numerator is a positive weighted mean. The 2-adic assertion uses the odd denominator. The fixed point follows that parity period in Z₂: a prescribed shortcut word has one residue mod 2^(word length) (iterate the parity-specific inverses 2y and (2y−1)/3); the divisibility of the prescribed affine numerator selects precisely that residue since 3 is odd. Applying this to the whole q+r prefix gives x_i≡z_* mod 8^(q+r). Therefore (9^q−8^q)x_i+N is a positive multiple of 8^(q+r). It follows that Y_i≥8^(q+r)/(9^q−8^q)>8^r γ^(−q). Undo the prefix growth γ^i to obtain the mark.

## Consequence for a whole language, without a square hypothesis

Let p(r) count distinct factors of length r in a rising language. A legal j-letter factor with j≥p(r)+r contains two equal r-factors among the first p(r)+1 starts. The later start is ≤p(r), hence
```
log(x+7) > r log 8 − p(r) log(9/8).
```
In particular if p(r)≤Cr eventually with C<log(8)/log(9/8)≈17.65, every sufficiently long legal factor has entry height exponential in j, uniformly in its starting phase: choose r=floor(j/(C+1)) for large j. This includes Sturmian languages p(r)=r+1 independently of the existence or location of literal squares. More generally any actual infinite rising tape from a fixed positive x would have
```
p(r) > (r log 8 − log(x+7))/log(9/8)
```
for every r, and cannot have subcritical linear factor complexity even on an infinite subsequence of lengths.

The common shifted coordinate also yields Y'≤αY+8 after a subsequent 0/10 cooldown. For strictly contracting total slope, if α≤1/2 then descent once Y>16 is immediate. Otherwise the count of cooling letters is O(j), and the two-log estimate in the [mixed-cooling analysis](https://github.com/eliottcassidy2000/each-problem/commit/039a96006971bfecdc2ae9162cc7a74770638957) bounds 1/α−1 below by an effective negative power of j. Exponential entry height therefore forces strict descent for all sufficiently long factors from the stated language. This does not force such a language, or enough cooling, on arbitrary integer trajectories.

Three archive lenses: [finite-grid aliasing versus continuum coincidence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22218-L22230) suggests converting a finite name collision to the correct congruence, not an actual orbit merger; [colored extension gates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38645-L38655) motivate measuring the repeat's address, not only its presence; [small-cycle localization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60918-L60928) distinguishes a finite carrier lemma from the unrelated global conjecture.
