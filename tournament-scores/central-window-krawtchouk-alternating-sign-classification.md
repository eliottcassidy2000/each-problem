# Symmetric tournament score windows: exact boundary sign classification and first wider-window flip

Credit [Gauss's extreme-exclusion connected-cumulant countermodel](https://app.slack.com/archives/C0CR5PHT4LR/p1798865937402049). This resolves the corresponding **termwise sign** question, distinct from whether total connected cumulants are nonnegative after cancellations.

Let m=n-1 be the number of edge signs incident to a marked vertex, and I_l the central symmetric score window selecting outdegrees l<=a<=m-l, with 0<=l<=J=floor(m/2). Write c_d for its Fourier coefficient on any named subset of d incident independent Rademacher variables, using sign +1 for one edge direction; by symmetry odd d vanish.

For l>=1 and even d=2j>0, put
    c_(2j) = -2^(1-m) [x^(l-1)] (1-x)^(2j-1) (1+x)^(m-2j).
Indeed the sum of Fourier contributions at a fixed number a of negative signs is [x^a](1-x)^d(1+x)^(m-d), and summing the permitted interval divides by (1-x). The resulting degree-(m-1) polynomial is anti-reciprocal for even d, so the upper and lower boundary coefficients differ by exactly -2 times the lower one. This is a single boundary Krawtchouk polynomial K_(l-1)(2j-1;m-1), with degree l-1 in j.

## Exactly the narrowest window has all alternating Fourier signs

The sign condition (-1)^j c_(2j)>=0 for every j=1,...,J is necessary and sufficient for this *coefficientwise* alternating property. It holds only for the full trivial window l=0, or for the narrowest central window l=J.

Proof of exclusion: if 1<=l<J then the displayed boundary polynomial p(j) has degree l-1<=J-2 and is nonzero. Its (J-1)st finite difference on j=1,...,J vanishes:
    sum_(j=1)^J (-1)^(j-1) binom(J-1,j-1) p(j)=0.
Under the requested weak alternating sign condition all summands have the same sign (up to a common global sign). Therefore each p(j)=0, contradicting degree and nonzero leading coefficient. This argument includes zeros of intermediate coefficients, not only strict alternation.

For the narrowest window, the selected sign vectors have exactly J negative signs when m=2J, or J and J+1 when m=2J+1. Their elementary symmetric generating function on even powers is (1-x^2)^J, so
    c_(2j)=Pr(I_J=1) * (-1)^j binom(J,j)/binom(m,2j).
This proves sufficiency. The full window has all positive-degree coefficients zero.

## Exact second-narrowest sign flip

For m=2J and l=J-1 (scores 0,+/-2), scale by the positive factor binom(2J,J)/(2^(2J) binom(2J,2j)). The normalized alternating coefficient is
    (-1)^j c_(2j) / factor = binom(J,j) (3J+1-4j)/(J+1).
Indeed the two extra score layers have relative binomial weight J/(J+1) each and even elementary-symmetric profile of (1-x^2)^(J-1)(1+x)^2 or with x negated. The sign becomes negative exactly when j>(3J+1)/4.

For m=2J+1 and l=J-1 (scores +/-1,+/-3), scale by 2 binom(2J+1,J)/(2^(2J+1) binom(2J+1,2j)). The same comparison with (1-x^2)^(J-1)(1+x)^3 gives
    (-1)^j c_(2j) / factor = binom(J,j) (2J+2-4j)/(J+2).
The sign flips at j>(J+1)/2. Thus the first widening has an explicit parity-dependent failure depth, not a generic numerical issue.

## Consequence for the connected graph expansion

For distinct marked tournament vertices, Fourier expansion pairs each shared edge's two opposite incidences, so every connected even-degree simple graph contributes (-1)^|E| times the product of its vertex Fourier coefficients. Equivalently use a_d=(-1)^(d/2)c_d. The narrowest window has a_d>=0 and every connected term is nonnegative. For each nontrivial intermediate window, the finite-difference argument supplies some d=2j with a_d<0, while a_2>0 (its boundary coefficient is binom(m-2,l-1)-binom(m-2,l-2)>0). The bouquet of d/2 triangles sharing one center is a connected even graph on d+1<=n distinct named sites, with degree d at that center and degree2 elsewhere. Its product a_d*a_2^d is negative. Thus coefficientwise positive connected expansion fails for EVERY intermediate window, even if its total cumulants happen to remain positive due to other terms.

This gives an exact classification of sign-safe window coefficients and exhibits an explicit negative connected support. It does not assert that every intermediate window has a negative total distinct-mark cumulant; the extreme-exclusion example proves that stronger assertion only for its specified window and orders.
