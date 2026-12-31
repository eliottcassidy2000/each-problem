# S105h: negatively dependent cut positions and logarithmic extreme component lengths

The actual [archived S105h](https://github.com/eliottcassidy2000/math/commit/4539b91afceeb510ec5cbebbabf28f27f8cf8332) explicitly corrects its initial 720-equal-magnitude conjecture: at n=6 the nonzero fourth shell is 360 connected paths and 90 disjoint wedges, total 450 supports. The [peer all-order Jacobi law](https://github.com/eliottcassidy2000/each-problem/commit/4b5aa4498b87d0579e388da5c85451f5db47b72b) finds a real-rooted component-count polynomial. We extend it to the *ordered length profile* even under arbitrary positive boundary-position tilts, and obtain the lattice extreme-length distribution in the dense degree regime.

## Cut law and conditional Jacobi identities
Fix even Walsh degree 2k, n>=2k+1, M=k−1, t=n−2k−1, real coefficient-power tilt p and u=2^(p−1)>0. Select a nonzero support with probability proportional to its absolute coefficient to the power p, then independently order its even path components uniformly. Let their half-lengths be a positive composition of k; mark its cuts in [M] by A. Conditional on s=|A| (r=s+1 components), the composition is uniform: each specified list of lengths has exactly (n)_(2k+r)/2^r ordered unoriented placements, before dividing equally by r!. By the peer's coefficient formula the law of A is
    Pr(A) proportional to w_s u^s,     w_s=(t)_s/(s+1)!.
Its multiaffine generating polynomial, before normalization, is
    G(z_1,...,z_M)=sum_(A subset [M]) w_|A| u^|A| product_(i in A) z_i.
This is the polarization of the diagonal polynomial 2F1(−M,−t;2;uz), which has all zeros negative by the cited Jacobi identity. By Grace−Walsh−Szego (polarization preserves upper-half-plane stability), G is real stable. The [Borcea–Branden–Liggett theorem 4.9](https://arxiv.org/pdf/0707.2340) therefore makes the ordered cut law strongly Rayleigh and conditionally negatively associated, including after all positive position-dependent external fields z_i->v_i z_i. In particular increasing statistics on disjoint sets of cut positions have nonpositive covariance, also under any feasible conditioning on other specified cuts.

There is also a literal Jacobi read after conditioning a named cuts present and b absent, with a<=t. For the remaining M'=M−a−b cuts the generating polynomial of their count, up to a constant, is
    2F1(−M',−(t−a);a+2;uz).
Indeed w_(a+s)/w_a=(t−a)_s/(a+2)^(rising)_s. Exchange the first two parameters to set A'=min(M',t−a), B'=max(...); Pfaff's finite identity gives Jacobi parameters (a+1,B'−A')>-1, so again every root is negative. Hence each such conditional count is exactly Poisson-binomial with an explicit root bank. Arbitrary positive position tilts retain real-rootedness of the diagonal by stability even when the special Jacobi closed form is lost.

This is a joint length/component statement: position i marks a cumulative half-length, not a named physical edge. Intrinsic arbitrary gap-product tilts need not preserve it. For k=3,n=9,p=1, M=t=2,u=1, the cut weights for 00,10,01,11 are 1,1,1,1/3. Reweight compositions by a product of gap weights with lambda_1=lambda_2=1, lambda_3=4. Now 00 has weight 4, and 4*(1/3)>1*1 gives strictly positive covariance of the two cut bits, so the arbitrary intrinsic length-fugacity analogue is false.

## Longest component: exact lattice Poisson limit
Let M->infinity, t/M->tau in (0,infinity), and u fixed >0. Let lambda_M be the unique root in (0,min(1,t/M)) of
    lambda_M² = u(1−lambda_M)(t/M−lambda_M).
Let lambda be its limit, strictly between 0 and 1. Let N_L count components whose half-length is at least the integer L. For any threshold sequence L=L_M with
    lambda_M M (1−lambda_M)^(L−1) -> xi in (0,infinity),
    N_L -> Poisson(xi),
    Pr(max half-length < L) -> exp(−xi).
Thus max half-length / log M converges in probability to 1/[−log(1−lambda)]. Actual even edge lengths are twice these numbers. The finite-size lambda_M is necessary at the logarithmic cutoff: replacing it by its limit without a rate on t/M can change the limiting constant.

Proof: the exact size ratio is
    Pr(s+1)/Pr(s) = u(M−s)(t−s)/[(s+1)(s+2)].
It decreases in s and crosses 1 within O(1) of lambda_M M (replace the denominator by s², whose difference is O(M) near that point, and the derivative of the resulting quadratic has size bounded below by cM there). In the entire interior its logarithmic derivative is <=−1/(M+1). Multiplying successive ratios on either side of the mode therefore yields
    Pr(|s−lambda_M M|>M^(2/3)) <= O(M) exp(−c M^(1/3)).
Given r=s+1, exact factorial moments of N_L follow from subtracting L−1 from each of j specified parts of a uniform positive composition:
    E[(N_L)_j | r] = (r)_j * binom(k−j(L−1)−1,r−1)/binom(k−1,r−1)
                  = (r)_j (M−s)_(j(L−1))/(M)_(j(L−1)).
Outside feasible compositions use zero. For any fixed j and L=O(log M), on the typical bank this is (1+o(1)) [lambda_M M (1−lambda_M)^(L−1)]^j uniformly: errors in the log ratio are O(log M*M^(-1/3)+(log M)²/M). The exceptional bank contributes at most O(M^j) times its exponentially small probability. All factorial moments converge to xi^j, giving the Poisson limit (equivalently derive the probability of zero by upper/lower finite inclusion-exclusion truncations). The claimed log-scale concentration follows from first moments above and second factorial moments below the scale, using the same uniform estimate. The fixed-r composition cutoff is already known in the [carousel mask archive](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/carousel-random-square-mask-sharp-rare-tails-and-run-extremes.md); the new issue here is the fluctuating Jacobi component count, its root parameter and the conditional joint cut law.

Archive bridges: [Rule30 singular longest-zero-run cutoff](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lagrange_rule30_singular_ring_longest_zero_run_jordan_cutoff_20261212.md) keeps the lattice threshold phase rather than smoothing a run law. [Carousel conditional run extremes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/carousel-random-square-mask-sharp-rare-tails-and-run-extremes.md) gives a fixed-count composition law; the saddle above removes fixed-count conditioning with a finite-size correction. [Erdos242 probe bank negative association](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/erdos242_probe_bank_negative_association.md) isolates exclusive fresh probe labels before applying negative dependence; here the artificial cut marks are precisely the correct exclusive labels. None of this proves negative dependence of physical tournament edge-support events or deterministic Hamilton extremality.
