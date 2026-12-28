# The signed-square hinge is unique across all positive integer powers

The corpus's signed hinge (-1,5,-7) has equal increments of squares, and complementary signed first differences +6,−12. The archive proves its uniqueness at exponent two. The following closes the *entire integer-power analogue* rather than only the squared case.

**Theorem.** Let x,d be integers, d≠0, and k≥1 an integer. The three kth powers of x,x+d,x−d form an arithmetic progression in that displayed order iff k=2 and d=−6x with x≠0. Thus up to a common nonzero integer scale the only primitive ordered hinge is (1,−5,7), or its negative (-1,5,-7). This is a statement about the signed hinge, not a classification of all three perfect powers in arithmetic progression without the hinge relation.

## Elementary proof

For odd k the function z↦z^k is strictly increasing on R. The middle signed value x+d lies strictly outside the interval with endpoints x,x−d, so its power cannot equal the mean of their powers. For x=0 the even-power condition also fails unless d=0. Hence take x≠0 and even k.

Write t=−d/x. The equation after dividing by x^k is
`2(1−t)^k=1+(1+t)^k.`
For t<0 the left side strictly exceeds the right because 1−t>1 and |1+t|<1−t. For 0<t≤1 it is strictly below. Thus t>1. For k=2 direct expansion gives t=6.

For even k≥4 consider
`P_k(t)=[2(1−t)^k−1−(1+t)^k]/t.`
The constant term in the numerator vanishes; P_k is a *monic integer polynomial* with constant term −3k. Since t is rational, the rational-root theorem forces t to be a positive integer dividing 3k.

However the equation at t>1 becomes
`2=((t+1)/(t−1))^k+(t−1)^(−k)=R_k(t).`
The function R_k is strictly decreasing. At t=3k/2 the first term exceeds 1+2k/(3k/2−1)>2 by Bernoulli's inequality. At t=3k, its first term decreases as k increases: expanding the logarithm gives
`k log((3k+1)/(3k−1)) = 2 Σ_(j≥0) [3^(2j+1)(2j+1)k^(2j)]^(-1),`
a decreasing series of positive terms. The second term (3k−1)^(-k) is decreasing as well. Consequently for k≥4,
`R_k(3k) ≤ R_4(12)=(13^4+1)/11^4=28562/14641<2.`
Thus there is exactly one positive nonconstant real ratio and it lies in the strict interval (3k/2,3k). No positive divisor of 3k lies in that interval, since the largest proper divisor is at most 3k/2. This contradicts the rational-root theorem. Therefore only k=2 survives, and its t=6 gives d=−6x. Conversely the displayed hinge directly satisfies the square equation. QED.

## The real ratio is a precise scale clock

For each even k≥2, R_k decreases continuously from infinity to 1 on (1,∞), so its level-two root t_k is unique. For k large the strict bound t_k>3k/2 implies the second term is super-exponentially small. Taking logs in the equation gives
`k log((t_k+1)/(t_k−1))=log 2+O((t_k−1)^(-k)).`
The level root omitting the reciprocal term is t_0=coth((log 2)/(2k)); the omitted positive term makes t_k>t_0. On [3k/2,3k], the magnitude of the logarithmic derivative 2k/(t²−1) is bounded below by a constant/k. The mean-value theorem then gives t_k−t_0=O(k(3k/2−1)^(-k)). Expanding coth at zero yields
`t_k = 2k/log 2 + (log 2)/(6k) + O(k^(-3)).`
The square hinge is therefore the sole rational hit of a growing real clock in the narrow interval between consecutive available divisor scales. This method does not invoke the deeper theorem on unconstrained arithmetic progressions of equal perfect powers.

Numerical illustration: the root for k=2 is exactly 6; for every even k≥4 the certified rational-root candidate interval contains no divisor. The proof excludes the infinite family without a search.

Three archive roots: [marked signed-square hinge](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/marked_24_fork_aliquot_and_signed_hinge_20261207/README.md), [mod-nine signed-word vortex](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md), [prime-square bracket decoder](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/decoder_prime_square_20260925.md). The independently reviewed [unique prime-power restricted tetrahedral theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/e38f9493a5632b86f4a5a62fc0b645b4a7628bdb) likewise combines an exact factor with a size interval to eliminate an infinite family. The present monic-polynomial/divisor proof is different, but the common lesson is that the actual integral carrier makes the cutoff decisive.
