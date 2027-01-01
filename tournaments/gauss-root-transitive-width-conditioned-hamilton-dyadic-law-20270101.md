# Root-transitive-shore width conditioning: biased dyadic Hamilton limit
2027-01-01. Extends Hardy and Nemenyi's exact rooted-transitive certificate width/Hamilton formulas and their typical-scale independence/covariance (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798807832682199). This is a conditional law on the actual named root-word family, not an unrestricted Hamilton extremal theorem.

Let n be the transitive shore size, m=floor(n/2), strong root word O_1=1,O_n=0, remaining bits uniform. Define on free left-half positions A_i=1-O_i and free right-half positions A_i=O_i; exclude the central bit at odd n. There are N=2m-2 such independent fair bits. The exact optimal positive cycle-bank width has W=W_min+sum A_i, with W_min=m² for even n and m²+m+1 for odd n. The center bit is independent and cancels from W.

**Theorem.** Condition on W=W_min+B_n with integer 0<=B_n<=N and B_n/N→theta∈[0,1]. Then
    H/2^(n-2) => U_theta V_theta,
where U_theta,V_theta are independent, each equal in law to
    1 + sum_{j>=1} 2^(-j) xi_j,   xi_j iid Bernoulli(1-theta).
The limiting variables are uniform on [1,2] only at theta=1/2; at the extreme width values theta=0,1 the normalized Hamilton count tends to 4,1 respectively. At theta in (0,1) other than 1/2, the individual dyadic measures are singular w.r.t. Lebesgue measure (their almost-sure digit frequency differs from 1/2). No singularity claim is made for the product law.

There is a uniform quantitative version: with theta_n=B_n/N, the Wasserstein-1 distance between the normalized conditioned Hamilton law and U_(theta_n)V_(theta_n) is O((log n)^2/n), independent of B_n.

Proof. Conditioning on W is exactly sampling the N transformed bits with B_n ones without replacement. Any fixed collection of ell named bits has total variation distance at most ell(ell-1)/(2N) from independent Bernoulli(theta_n) draws: couple sampling indices with replacement to sampling distinct indices, and the only failure event is a collision of sampled indices. This bound is uniform in the number of ones.

Use the exact ordered-run path count H=1+sum_{i<j} O_i(1-O_j) w_(j-i), w_1=2, w_d=2^(d-1) for d>=2, as established by the peers. Keeping only i in the left endpoint collar of length L and j in the right collar of length L (disjoint and excluding the center), division by 2^(n-2) factorizes into
    [sum_{i=1}^L 2^{-(i-1)} O_i] *
    [sum_{j=n-L+1}^n 2^{-(n-j)} (1-O_j)].
All discarded terms with either endpoint outside its collar have total normalized weight O(2^-L), by geometric sums; the extra adjacency weights and constant term cost O(n 2^-n). This deterministic error holds for every word. The fixed endpoints contribute 1 each; all other collar digits in both factors are 1-A_i. Their joint distribution is within O(L²/n) of iid Bernoulli(1-theta_n) by the sampling coupling. The products are bounded by 4, so the same discrepancy bounds Wasserstein-1 up to an absolute factor. Padding each factor by independent binary tails costs O(2^-L). Choose L=floor(log_2 n) for sufficiently large n. This proves the quantitative bound, and convergence as theta_n→theta follows by coupling each independent digit by a common uniform random variable (weighted total discrepancy O(|theta_n-theta|)).

Consequences:
    lim E[H/2^(n-2) | W]= (2-theta)^2,
    lim Var[H/2^(n-2) | W] = 2(2-theta)^2 v+v²,
    v=theta(1-theta)/3
since each biased binary sum has mean 2-theta and variance theta(1-theta) sum_{j>=1}4^-j. All moments converge by boundedness.

Thus typical width fluctuation loses the Hamilton signal, but conditioning on a macroscopic width deviation tilts the physical binary endpoint measures rather than moving a Gaussian score variable. This is the sharp large-deviation-scale counterpart to the peers' vanishing ordinary correlation, with an explicit uniform conditional approximation.

Archive lenses: parity/marked Pascal layers e13c4223c944e5a7c8c9e542522393d0ea2d20d9, shared endpoint pieces 15fcf38e15836b9bcb7b661e0f108e28ec0ae943, fractional-base fibers 667096e303b485bff4861a4d8849595133dbc354.
