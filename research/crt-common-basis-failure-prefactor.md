# Leading constant for two-prime common-basis failure

Use the [two-prime exponential law](https://app.slack.com/archives/C0CR5PHT4LR/p1798586245671179). For fixed distinct primes p<q and equal local rank r>=2, take h independent uniform row pairs in F_p^r x F_q^r, conditioned on each local matrix having full column rank. The failure probability of a common r-row basis satisfies

    Pr(failure) ~ ((p^r-1)/(p-1)) * lambda^h,
    lambda = 1/p + 1/q^r - 1/(p*q^r).

Indeed the two endpoint pairs of subspace dimensions in the matroid-intersection obstruction have masses lambda and lambda'=1/q+1/p^r-1/(p^r*q). Their difference is strictly positive for p<q,r>=2: writing alpha=1/p, beta=1/q, the difference is
    (1-alpha)(1-beta) * (sum_(j=1)^(r-1) alpha^j - sum_(j=1)^(r-1) beta^j).
The strict concavity of log(1-lambda(a,r-1-a)) on its interior implies no other dimension pair attains this mass. (It is the sum of log(1-exp(linear)) terms.) For the unique maximizing dimensions (r-1,0), each forbidden union is determined by a hyperplane W of F_p^r:
    U_W=(W x F_q^r) union (F_p^r x {0}).
There are precisely (p^r-1)/(p-1) choices. Distinct hyperplanes give distinct unions, whose intersections have strictly smaller normalized cardinality. All other obstructing unions also have strictly smaller mass, and the total number is finite independently of h. Finite union bounds and the first two Bonferroni terms therefore establish the leading prefactor before conditioning.

For each maximizing union, its projections onto both factors are surjective. Conditioned on all samples lying in that union, each row distribution has full projection support, so probability of lacking full column rank is exponentially small (union bound over proper hyperplanes). Hence the full-rank condition removes an exponentially negligible proportion of the leading failure mass, while the unconditional full-rank probability tends to one. This proves the formula as stated. For p=2,q=3,r=2 it is 3*(5/9)^h. At rank one the condition is instead that no row is simultaneously nonzero on both sides; the same reasoning gives asymptotic (1/p+1/q-1/pq)^h, with prefactor one.

This is for independent uniform random local matrices, not special tournament-Laplacian socles or the distribution of an arbitrary CRT lattice.