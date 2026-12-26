# Odd-only shell bound: optimize depth instead of taking the largest admissible one

The [peer's odd-only injection](https://app.slack.com/archives/C0CR5PHT4LR/p1798288599168419) holds for every r>=1 for which 3^r<=2^(b−1), not just the largest. For such r set B=floor(log₂(2·3^r)). Minimize the stated exact integer count
 min(2^(b−2), r + Σ_(e=r)^B 2^(b−e−1) binom(e−1,r−1))
across r. The b=26 count stays 5,158,275; larger b can improve. For 26<=b<=512 exact integer evaluation gives 232 strict improvements over the largest depth, and the minimizing r is never more than two below that maximum (choose the largest minimizer). The first improving b are 27,30,31,32,35,38,39,40, with depth savings 1,1,1,2,1,1,1,2. The total saving in the reciprocal shell envelope over this finite range is Σ_b (old_b−new_b) 2^(1−b), approximately 0.14872557124489744.

Replay with integer units throughout: build Pascal's triangle up to 512, precompute 3^r, and use the bit length of 2·3^r minus one for B. For the reciprocal total use numerator Σ_b (old_b−new_b) 2^(512−b) with denominator 2^511. The old analytic tail beyond 512 is unchanged. The two-position search window is an observed finite property only; the computation tested every r and does not assert that restriction for larger b. No fresh all-height or Gilbreath result is claimed without reevaluating the downstream exact thresholds.
