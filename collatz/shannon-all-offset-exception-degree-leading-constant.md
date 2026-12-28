# Every fixed dyadic offset: closed degree and leading coefficient of strict ordinal exceptions

This completes the leading population law, not the full lower-order automaton, for the strict ordinal comparison failures of [first dyadic reversal](https://github.com/eliottcassidy2000/each-problem/commit/fd32e2877a48ea7e034ccb651f7b265b48b41591). It extends the peer [all-offset finite grammar](https://app.slack.com/archives/C0CR5PHT4LR/p1798467332870869), [leading coefficients through offset 8](https://app.slack.com/archives/C0CR5PHT4LR/p1798467435047319). No Collatz convergence claim.

Let A_h(N) be the count of positive n≤N with a strictly reversed proxy downward comparison between some times i<j≤floor(log_2 n)+h. h is a fixed integer. Write X=log_2 N.

**Closed formula.** For h≤3, A_h=0. For h=4, A_4=3X+O(1). For every h≥5 set
r=floor(log_3(25·2^(h−8))),
b_h=1+1[19·2^(h−8)>3^r].
Then
A_h(N)= b_h X^(r+1) / [2·3^(r−1)·(r+1)!] + O_h(X^r).
The exponent increases mechanically at h=5,7,9,10,...; there is no unknown maximization over bounded grammars at the leading level.

## Why only two owners matter at maximum arity

For any local strict reversal (start x, length l), write R=x/2^l. The sorted-carry bound and Rhin separation in the prior proof show that any local strict reversal with R≥1/16 is in its h=4 start bank. That bank has just (18,8),(19,8),(25,8). Therefore the global maximum of R over all local strict reversals is exactly 25/256, attained at 25,8. The same finite proof with cutoff 1/32 gives all local strict reversals at or above that smaller normalized threshold: (1,5),(9,8),(18,8),(19,8),(25,8). To replay, run the original integer code with h=5; the tail bound is already below 1/32 at l=256 (verify 32·1200·256^14·2^256<3^256).

Suppose the preceding prefix, from n to the marked x, has i steps and r' odds. Because affine additions are positive,
n/2^i≤x/3^(r') with strict inequality for r'>0.
The horizon condition is exactly n/2^i≥2^(l−h). Thus for r'>0,
3^(r') < 2^h R ≤25·2^(h−8).
Since the right side cannot be a power of 3, r'≤r. For h≥5, r≥1. If r'=r then R>3^r·2^(−h)>25/768>1/32. By the previous local bank classification the only possibilities are 9,18,19,25 at l=8. Owners 9 and18 are divisible by 3, and cannot have any inverse odd shortcut followed by halvings (2^c x−1 is never divisible by 3). Owner25 always passes the strict ratio threshold, and 19 passes precisely when counted by b_h. Every other local seed form has at most r−1 preceding odd steps.

## Exact density in inverse exponent coordinates
For either admissible maximal owner x=19 or25, fix a word of r inverse odd moves
y_0=x, y_j=(2^(c_j)y_(j−1)−1)/3, c_j≥1,
preceded in forward time by a≥0 leading halvings, n=2^a y_r. At each intermediate stage j<r the y_j must be a positive unit mod3 so the next inverse odd can exist. Given a unit y, exactly one parity of c makes 2^c y≡1 mod3, and two of the three corresponding c classes modulo6 make the resulting quotient a unit mod3. At the final step just integrality is required. Therefore the joint exponent density is exactly (1/3)^(r−1)/2. Formally work modulo Q=2·3^r in all c_j. Every intermediate residue needed for future tests is determined by these classes because each division by 3 loses only one ternary digit, and the multiplicative order of 2 modulo 3^r divides Q. Counting compatible residue tuples sequentially gives the stated product without assuming independent physical moves.

Since the owner's ratio inequality is strict, if all c_j exceed a fixed constant depending on h and x, the normalized inverse value y_r/2^(Σ c_j) is close enough to x/3^r to satisfy the horizon automatically. This follows by expanding the recursion: each correction contains a factor 2^(−c_j) and there are only r terms. Tuples with any one bounded gap have at most r varying coordinates including a, hence O_h(X^r) counts. Similarly, positivity is automatic for all sufficiently large gaps. For all admitted tuples the horizon bounds the normalized value above and below by positive constants, so n≤N is equivalent up to an O_h(1) additive boundary to a+Σ c_j≤X. The standard lattice-simplex count in each residue box has leading term X^(r+1)/[(r+1)! Q^r], since a is unrestricted. Sum over compatible residue boxes to get one-owner leading coefficient 1/[2·3^(r−1)(r+1)!].

There is no overcount in maximal families. The finite actual orbits of both 19 and25 reach 1 and neither revisits itself. The first two sites of 25's orbit are 38 and19; the path from25 to19 has one odd step. The orbit of19 never reaches25. Thus a prefix with exactly r odd steps before owner25 cannot simultaneously have exactly r before owner19. For a fixed owner the actual prefix to that unique visit determines the inverse exponents and leading even run. The bounded lower-arity families contribute only O_h(X^r), by the same prefix-length and finite bank bounds. This completes both leading degree and coefficient.

### Small rungs
h=4,5,6,7,8,9,10 produce degree 1,2,2,3,3,4,5 and leading coefficient 3,1/4,1/2,1/18,1/18,1/216,1/6480 respectively. For h=10 the owner19 is absent at maximal r=4 because 19·4<81. At h=9 both owners contribute r=3. The formula applies independently at each fixed h; its constants are not uniform as h grows.

Three archive lenses:
- [Punctured near-pole congruence orbit](https://github.com/eliottcassidy2000/math/commit/3685489acb1a1d819006acc557618535d5c5bee5) suggests splitting the two viable classes and one forbidden class at each named inverse step.
- [Sharp cluster gcd rung](https://github.com/eliottcassidy2000/math/commit/f5de9b89531a48e2dd2e01c3001cb98cc3e5bb35) motivates extracting the exact arity from the largest binding normalized value instead of estimating all smaller witnesses.
- [Two essential n=5 metagraph cycles](https://github.com/eliottcassidy2000/math/commit/a307e869e3b269ec9aed366120d5fda2a4e37b1b) keeps actual named generators; here two named owners support the entire leading asymptotic, while their overlap is controlled by one real forward odd step.
These are analogies; the actual proof uses the finite ordinal interval bank and inverse arithmetic above.
