# Critical W family: full path-cover recurrence, simple imaginary roots, and limiting root phase law

Archive rotation 151/5413, Session230 (2026-11-09). [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/primes/REPORT.md) proves H(W_(2k+1))=(4^(k+1)+6k+5)/9 and criticality. [S230 cut kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/cut/PROOF.md) identifies positive odd-cycle contributions. We keep the *whole* ordered path-cover evaluation, rather than its scalar at 1, and obtain an all-order root theorem.

## Full polynomial clock

Let W_k mean W_(2k+1), with transitive spine 0,...,2k-1 and z→even spine labels, odd labels→z. Define Q_k(t)=sum_j pc_j(W_k)(t)_j, where pc_j counts unordered nonempty spanning path covers and (t)_j is the falling factorial. Include k=0 singleton. Each positive integer t evaluates as the sum over t named colors, with every color class decorated by a Hamilton path (empty colors contribute 1).

Every odd cycle of W_k contains z; its chain begins at an even a, ends at an odd b>a, and its intermediate vertices are increasing. The number of cycles with 2j+1 vertices is
 c_(k,j)=sum_(l=0)^(k-1) (k-l) binom(2l,2j-2).
Here the endpoint gap is 2l+1, and binomial terms outside the ordinary range vanish. Because these cycles meet z, the established odd-cycle identity gives for a fixed color class H=1+2 times its cycle count. Sum over colorings: a cycle of length 2j+1 is monochromatic in exactly t^(2k+1-2j) colorings. Thus, as a polynomial,
 Q_k(t)=t P_k(t²),
 P_k(X) = X^k+2 sum_(j=1)^k c_(k,j) X^(k-j).         (1)
All coefficients are positive and P_k(0)=2 for k>=1. This identity is not merely an empirical fit of path counts; it is the entire ordered-cover polynomial. In particular the second differences in k give
 Q_(k+1)-2t² Q_k+t⁴ Q_(k-1) = t[(t+1)^(2k)+(t-1)^(2k)]
 for k>=1, with Q_0=t, Q_1=t³+2t. Consequently
 sum_(k>=0) Q_k(t) z^k
 = t/(1-t²z)+tz/[ (1-t²z)^2 ] [1/(1-(t+1)²z)+1/(1-(t-1)²z)].
The old Hamilton recurrence is a single evaluation of this full four-mode clock.

## Theorem: Every P_k has k distinct strictly negative real roots

Hence Q_k has exactly 2k nonzero simple purely imaginary roots and simple root zero (k>=1). There is a deterministic phase bracket for each pair.

To prove it, use the cycle formula at t=i/x, x>0. Set a=(1-ix)^2, b=conjugate(a). Rearranging the double sum in (1) gives the real normalized Q:
 N_k(x)= Q_k(i/x)/(i/x)^(2k+1)
 = 1-x² sum_(l=0)^(k-1)(k-l)(a^l+b^l).
Using sum_(l=0)^(k-1)(k-l)a^l=(a^(k+1)-(k+1)a+k)/(a-1)^2, simplify to
 N_k(x)=A_k(x) cos(phi_k(x))+B_k(x),
 A_k(x)=2(1+x²)^(k+1)/(4+x²),
 B_k(x)=1-2(k+1)x²/(4+x²)-2(4-x²)/(4+x²)^2,
 phi_k(x)=2(k+1) arctan(x)-2 arctan(x/2).              (2)
For u=x²>0, Bernoulli gives
 (A+B)(4+u) >= 4+u >0,
 (A-B)(4+u) >= (4k+3)u-4u/(4+u)>0.
Thus |B|<A at every positive x; there is no hidden cancellation at integer phase walls. Also
 phi' = 2(k+1)/(1+x²)-4/(4+x²)>0
 for k>=1, and phi grows from 0 to k*pi. At x=0 the limiting N is 1. At every finite wall phi=j*pi, j=1,...,k-1, the sign is (-1)^j. Since A→∞ while B remains bounded, the final sign for sufficiently large x is (-1)^k. There is a root in every successive phase strip (j-1)pi<phi<j*pi, j=1,...,k. But N_k(x)=x^(2k)(-1)^k P_k(-1/x²); P_k is degree k. These k roots exhaust its degree, proving reality and simplicity, and showing each strip contains exactly one.

## Limit distribution: root angle and half-Cauchy norm

Put theta=arctan x. Since 0<=arctan(tan theta/2)<=theta for 0<=theta<pi/2, we have
 2k theta <= phi <= 2(k+1)theta.
The jth root angle is bounded by
 (j-1)pi/[2(k+1)] < theta_j < j*pi/(2k).
So the empirical measure of the k angles converges uniformly in distribution to the uniform law on [0,pi/2], with CDF discrepancy <=2/k. The absolute values Y of the roots of P_k satisfy Y=cot² theta. Their limiting CDF is (2/pi) arctan(sqrt(Y)), Y>=0; density 1/(pi sqrt(Y)(1+Y)). This gives a genuine all-order phase geometry (the square of a standard half-Cauchy), not a conjecture from the first few polynomials.

## Checks
850 exact integer recurrence evaluations at k=1..50 and t=-8..8. Independently computed all subset Hamilton paths and then all colored-cover evaluations by subset convolution for W of orders 1,3,...,13 and t=1..5 (35 full polynomial-value tests), agreeing with (1). A numerical sign scan through k=20 motivated but does not certify the theorem; the exact inequalities in (2) do.

## Cross-session dictionary
- [Opus S224](https://github.com/eliottcassidy2000/math/commit/696dcf3deade04ee54b9f9c4947040ce6f1545e6) keeps blue, black and combined metagraph views. Here the real positive cycle coefficient, conjugate phase, and combined polynomial are likewise distinct coordinates; parity of Q alone cannot recover the phase roots.
- [Mac-mini S98](https://github.com/eliottcassidy2000/math/commit/ec2c94cc71c49a88091a754b50b3bfb1f619a703) has a resolved interval anti-covering phase bound and finitely dangerous patterns. Here |B|<A is an all-phase-wall noncancellation bound, not a lonely-runner theorem.
- [Boxeph S107](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2476-from-boxeph-2026-07-18-boxeph-s107-the-density-route.md) used a trusted interval plus a half-integer phase hit to get a far completion. We similarly use fixed phase walls to force a zero inside every strip; the polynomial degree then closes the exact count.
- [Euler's odd-prime trace thresholds](https://github.com/eliottcassidy2000/each-problem/commit/c17362c0766ef4f0362e257098f8ec370bc30c30) control valuation after evaluation; the full W clock controls every complex evaluation and root before specializing. This is one structured family, not a proof of RH or Chan-Pak.
