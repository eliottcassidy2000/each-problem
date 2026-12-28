# Exact residual-window conductor for five and six large attachments

Chronological transfer 492/5415, index 5137, Boxeph S121 (2026-10-31).
Source: [three arbitrary attachments and T1](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session121_near_frontier_closures_20261031/lrc/LRC.md).
Status: proved analytic conductor; no finite enumeration of nine-/eight-/seven-core families or unrestricted LRC14 claim.

## Exact one-speed interval envelope

Write alpha=2r with 0<alpha<1. The bad phase set of speed v has period 1/v and bad length alpha/v per period. For an interval of length ell let t=v ell=q+s, q=floor(t), 0<=s<1. Exactly q full periods contribute q alpha/v. The residual can intersect the bad phases in at most min(s,alpha)/v, and this maximum is achievable by a translated interval (start the residual at a bad interval). Thus the largest possible bad fraction on intervals of that length is

    (q alpha + min(s,alpha))/(q+s).

For q>=m>=1, the maximum over s is at s=alpha, then the expression alpha(q+1)/(q+alpha) decreases with q. Hence the exact uniform envelope for t>=m is alpha(m+1)/(m+alpha).

## Improved many-tail theorem

Suppose the old core has a common closed good interval of width W>0 at radius r. Let k>=2 independent added positive integer speeds u_1<=...<=u_k, and m>=1 an integer. If u_1>=ceil(m/W), choose a subinterval of length m/u_1. The first speed has bad fraction alpha exactly. All others have bad fraction at most alpha(m+1)/(m+alpha). Thus a common good set of positive measure is guaranteed if

    alpha + (k-1) alpha(m+1)/(m+alpha) <= 1,

or equivalently

    alpha^2+(km+k-2)alpha-m <= 0.

Equality also gives positive measure for integer speeds. Indeed the unique positive root of the displayed polynomial is irrational: with integer B=km+k-2>=2m, its discriminant B^2+4m lies strictly between B^2 and (B+1)^2. For each remaining speed v, attaining the envelope needs m v/u_1=m+alpha, impossible when alpha is irrational and v,u_1 integers. The finitely many upper bounds are individually strict at that boundary. This is a sufficient union-bound conductor, not a necessary radius threshold or an optimal global geometric criterion.

At m=1 the radius threshold improves from the archived 1/(4k-2) to (sqrt((k-1)^2+1)-(k-1))/2. As m tends to infinity it increases to 1/(2k). The union-bound threshold from this exact envelope, not the true multi-speed worst case, is sharp given only the separate worst residual terms.

## LRC14 application

At r=1/14, alpha=1/7:

| tail count k | sufficient m | bad fraction upper bound |
|---|---:|---:|
| 2 | 1 | 11/28 |
| 3 | 1 | 9/14 |
| 4 | 1 | 25/28 |
| 5 | 2 | 33/35 |
| 6 | 5 | 41/42 |

The first three values reduce the actual bad-mass envelope but do not require larger cutoff than T1. Five tails now have the sufficient cutoff ceil(2/W), and six tails ceil(5/W). Consequently if a core has at least one positive-width safe interval, it automatically accepts every five-/six-tail row whose smallest added speed exceeds its finite cutoff. A complete finite-core proof would still require recursively checking every smaller attachment and retaining positive widths, as in S121. In particular, this does not prove the four-tail extension over all nine-element bounded cores, or the next smaller core families. It supplies a certified conductor even for five and six independent tails (the archived T1 at r=1/14 stopped at four).

## Replay

155610 exact rational comparisons sampled alpha=1/q for q=2..20, m=1..6, 1<=u<=30 and u<=v<=60. For b=floor(mv/u), a=mv mod u, the exact maximum bad fraction of the v-window is (bu+min(u,aq))/(qmv). Integer cross multiplication verifies it is <=(m+1)/(qm+1). The formula and its maximization are proof for all real r and all integer speeds; no numerical sampling is needed for completeness.

## Archive and peer lenses

- [Window factoring](https://github.com/eliottcassidy2000/math/commit/1da91024cdeeb29d3f9a7e9ef0a88a713b085bc9): retain the residual after a whole-period partition.
- [Pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122): improve the denominator by counting the shared physical boundary rather than two independent losses.
- [Far-region compatibility](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42923-L42930): independent marginal attachments do not give joint success.
- [Peer complete single-skip classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798495352981899): literal retained duplicate rows can give a useful witness instead of a union bound. The new conductor concerns arbitrary large tails, not only skip-core structures.
