# Exact nonlattice asymptotic for the mixed-radix square-sum frontier

Archive S124 [mixed schedule theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session124_mixed_radix_square_rays_20261031/TERNARY_SCHEDULE_THEOREM.md) gives three prefix-decodable operators A,B,C (radices 25,25,49), a certified cycle for each compatible prefix, and exact maximal coded antichain count f(X) within product budget X=(2N+1)/85. It established f(X)=Θ(X^α) with 2·25^(-α)+49^(-α)=1. We sharpen this to a limit constant and joint frontier statistics using the actual prefix tree.

Set a=log25, b=log49, p=25^(-α), q=49^(-α), μ=2pa+qb. Then

    f(X) ~ [(1−p)/(α μ)] X^α,
    α=0.3205317161995925...,
    constant=0.5884729391645906....

Thus the number of certified distinct cycles at interval size N is asymptotic to 0.1769197016352284... N^α **for this maximal coded antichain count**. It is a lower bound on the actual number of Hamiltonian cycles, not an asymptotic for all cycles.

## Renewal derivation

A word is a leaf of the full feasible product tree exactly when X/25<R_w≤X, because its two smaller-radix children fit iff 25R_w≤X, and its larger child cannot fit if those fail. Its proper prefixes all fit automatically. This includes the root for X<25, and for large X all words counted are nonempty.

Write t=log X, S_n as sum of independent step lengths a or b with probabilities 2p,q; equivalently draw A,B each with probability p and C with q. Each particular word w of length n has probability exp(−α log R_w). Consequently

    e^(−αt) f(e^t)
       = Σ_(n≥0) E[e^(−α(t−S_n)) 1{0≤t−S_n<a}].

This is a bounded compactly supported renewal reward, not a guess that the logarithms are equidistributed. The steps are nonlattice: any common lattice span would make a/b rational, giving a nontrivial equality of powers of 25 and 49, contrary to prime factorization. Their mean is μ>0. By Blackwell's [Extension of a renewal theorem, Theorem 1](https://msp.org/pjm/1953/3-2/pjm-v3-n2-p03-p.pdf), the renewal measure of every translated bounded interval tends to length/μ as the translation tends to infinity. Approximate e^(−αu) on [0,a) from above and below by finite step functions; possible endpoint atoms have vanishing mass (bound them by intervals of any fixed positive width and then shrink). Thus the right-hand side tends to (1/μ)∫_0^a e^(−αu)du=(1−p)/(α μ). This is a concrete application of the classical renewal theorem; no new renewal result is claimed.

## Exact limiting utilization and schedule distribution

Uniformly sample a leaf word. The residual logarithmic budget u=log(X/R_w) lies in [0,a). For any subinterval J of that range the same step approximation gives limiting probability

    P(u∈J) → α/(1−p) ∫_J exp(−αu)du.

Equivalently the product utilization y=R_w/X has limiting density α y^(α−1)/(1−p) for 1/25<y≤1. So the spare budget is not uniformly distributed over logarithmic cells.

For any fixed finite prefix v, all remaining leaves in its subtree are exactly the frontier at X/R_v for large X. The proportion of leaves beginning with v therefore tends to R_v^(−α). Jointly with the residual u in J, the limit is that prefix probability times the utilization integral above: fix v, replace t by t−log R_v in the same renewal theorem. This gives independent letters in the limiting finite-prefix law, A/B each p and C q.

Moreover under uniform frontier sampling the entire word length divided by log X converges in probability to 1/μ, and its empirical A,B,C fractions converge to (p,p,q). Proof: draw the iid letter process and stop at its first S_n>t−a; if S_n≤t its prefix is a feasible leaf, otherwise discard the sample. Every leaf lies at such a first crossing and has weight exp(−αS_n). Under the iid process the strong law gives n/t→1/μ and the empirical limits almost surely, since the stop index tends to infinity and overshoot is bounded. The mass of any exceptional leaf set is thus o(1). Its uniform fraction is at most X^α times that mass divided by f(X), which is bounded by a fixed multiple of the mass for large X. This proves the same limits for actual uniformly sampled certified prefixes.

For the archived prefix length 2+2#A+4#B+4#C, the typical length divided by log X tends to (6p+4q)/μ. This makes the shape of the actual ray certificates quantitative without implying a uniform distribution on Hamiltonian cycles.

## Cross-links

S122's biased binary capacity deficit gives a singular CDF in physical binary position; here two incommensurate square radices destroy a log-periodic staircase and yield an absolutely continuous limiting slack law. S69's exact positional-label tariff distinguishes the true mixed operator prefix from abstract scalar numeration; S119's ordered adjacent swap carry and S123's valuation-sensitive union loss both show why merely retaining the product cannot recover the scheduled trajectory. The new result counts words only where the actual prefix certificate guarantees distinct cycles. The classical Gerbicz construction and S124 verified operators remain credited.
