# No integer base detects a one-surplus-zero period beyond the ordinary cycle

For t>=2 the cyclic Zeckendorf word (01)^t0 (t ones, t+1 zeros) is absent from every integer-base backward cut graph. This closes the all-order question raised at https://app.slack.com/archives/C0CR5PHT4LR/p1798575738732619. It complements the two-surplus Lucas construction https://app.slack.com/archives/C0CR5PHT4LR/p1798575726856899 and four-surplus Fibonacci construction https://github.com/eliottcassidy2000/each-problem/commit/1a68c79c86e9a35a5fa9315dbb01af6f6de0d7a0.

Use the scalar-orbit necessary condition https://app.slack.com/archives/C0CR5PHT4LR/p1798575682238709: if a periodic error occurs as a cut in some integer base, one of its phases has an integral phi-coefficient. In brief, write a phase as (a+b phi)/D with primitive common denominator. Modulo D the backward map is multiplication by -phi; the orbit must meet a scalar residue. The period gives (-phi)^d(a,b)=(a,b) mod D, so the modular orbit is exhausted by the actual phases. Scalar means integral phi-coefficient.

Put alpha=1/phi, d=2t+1, U=alpha, L=-alpha^2. The forward pair 01 has map U+alpha^2(x-U); final 0 multiplies by -alpha. The fixed start is L+alpha^d/(1+alpha^d). The phases after j complete pairs are
    x_j = U-alpha^(2j)/(1+alpha^d), 0<=j<=t.
The remaining phases are y_j=-alpha*x_j for 0<=j<t. Under real quadratic conjugation alpha'=-phi, so
    x_j' = -phi+alpha^(d-2j)/(1-alpha^d).
Thus the difference x_j-x_j' is sqrt(5) minus a strictly positive sum
    alpha^(2j)/(1+alpha^d) + alpha^(d-2j)/(1-alpha^d).
The sum is strictly below sqrt(5): its first term is at most 1, its second at most alpha/(1-alpha^5), and their sum is less than 2. So the phi-coefficient of x_j is strictly between 0 and 1.

Similarly
    y_j-y_j' = sqrt(5)
       +alpha^(2j+1)/(1+alpha^d) - alpha^(d-2j-1)/(1-alpha^d).
The difference is strictly between 0 and 2sqrt(5), since each correction term has magnitude less than 1. To have integral phi-coefficient it must equal sqrt(5); equivalently
    alpha^(4j+2-d) = (1+alpha^d)/(1-alpha^d).
The exponent is an odd integer. The right side lies strictly between 1 and phi for d>=5 (the value at d=3 equals phi because alpha^3=sqrt(5)-2), and no integer power of alpha lies strictly between 1 and phi. This excludes every phase. At t=1 the remaining option is exactly the ordinary cycle 001 and it is present in even bases; t=0 is the fixed zero phase.

Scope: only periodic digit-boundary detection. Excluding this entire one-surplus family does not bound the average defect of more general periods and says nothing about ordinary Collatz convergence.
