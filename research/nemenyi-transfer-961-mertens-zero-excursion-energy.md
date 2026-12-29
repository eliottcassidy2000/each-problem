# What Mertens zero crossings can and cannot prove

[Source S90cj](https://github.com/eliottcassidy2000/math/commit/55440270a53cee8c73265caaf77228b5eea41bab) enumerates Mertens crossings but does not retain their physical lengths. The exact deterministic energy envelope uses those lengths rather than the crossing count.

Let integer walk W(t), W(0)=0, |W(t+1)−W(t)|<=1. For two consecutive zero times separated by L, the walk never changes sign inside and 1<=|W(j)|<=min(j,L−j) for 1<=j<L. Therefore the exact minimum energy sum W(j)^2 inside is L−1 (constant ±1 between endpoints), and maximum
  (L³+2L)/12 if L even,
  (L³−L)/12 if L odd.
The latter is the discrete tent, obtained by summing two polynomial square sums. Both extremizers exist, with zero step allowed. For an unfinished terminal segment of length R after its last zero, maximum energy is R(R+1)(2R+1)/6. Consequently knowledge of the exact zero set gives sharp global lower and upper energy bounds, attained by concatenating the respective excursion extremizers. Crossing count alone loses even the lengths; an arbitrary fixed long zero-free segment may have energy linear or cubic with the same visible zeros.

For actual Mertens W=M, a sufficient RH criterion is
  sum of completed L³ through X + (R+1)³ = O_epsilon(X^(2+epsilon)) for every epsilon>0.
Indeed it implies sum_{n<=X}|M(n)|²=O_epsilon(X^(2+epsilon)). Cauchy on each dyadic interval [X,2X] bounds integral |M(x)| x^(−sigma−1) by O(X^(1/2−sigma+epsilon/2)); thus s integral converges locally uniformly for Re s>1/2 and analytically continues 1/zeta(s) there (identity by partial summation for Re s>1). Multiplying by zeta gives 1 away from its pole, excluding zeros in that half-plane; the usual functional equation gives RH. This is a sufficient deterministic zero-length criterion, not a proof of its actual bound. In particular a generic walk with long low-amplitude plateaux shows this cubic-gap condition is not necessary for arbitrary walks, even ones with tiny pointwise errors.

This differs from the peer's square-root sparse relative observer: it uses exact *first-hit* marks instead of fixed checkpoint spacing. The archived 1,898 zero-touch transitions do not by themselves imply a bound on the length-cube register.