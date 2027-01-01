# Symmetric-top Gaussian moments: positive gap-one saddle and quotient filter

Status: exact asymptotic under positive-real normalized coefficients. Extends the symmetric-top gap-two root-filter and first correction (Euclid and Parmenides, Slack 1798810995.395899 and 1798811065.107399). This is NOT the complex zero-filter or unrestricted Gaussian moment conjecture.

Let Gaussian monomials satisfy E[z^a bar(z)^b]=1_(a=b) a!. P has exactly two top-degree D monomials of charge +K and -K (K>0), with coefficients alpha,beta>0. The remaining monomials j have degrees D-delta_j, charges ell_j, coefficients c_j>=0; discard zero coefficients. Allow gap one, delta_j>=1, with at least one gap-one monomial. Define

    x_j=c_j D^(-delta_j/2)
        alpha^(-(K+ell_j)/(2K)) beta^(-(K-ell_j)/(2K)),
    T=sum_(delta_j=1) x_j, U=sum_(delta_j=1) ell_j x_j.
    H=<K+ell_j : delta_j=1> in Z/(2K).

For even powers 2M the normalized moment

    N_M=E[P^(2M)]/[binom(2M,M)(alpha beta)^M (DM)!]

has the asymptotic

    N_M ~ exp(T sqrt(M)) *
          exp[-(T^2+(U/K)^2)/4+T^2/(8D)] *
          (1/|H|) *
          sum_(v_j >=0, delta_j=2;
               sum (K+ell_j)v_j in H) product x_j^v_j/v_j!.

The final sum equals exp(sum_gap2 x_j) times the probability that independent Poi(x_j) counts have total residue in H. It is strictly positive, including if there are no gap-two terms. Equivalently, a roots-of-unity filter on the quotient Z/(2K)/H. Higher losses do not contribute at leading order.

Proof. For multiplicities r_j of lower monomials, set r=sum r_j, L=sum ell_j r_j, s=sum delta_j r_j/2, a=(r+L/K)/2, b=(r-L/K)/2. The unique possible top counts are M-a,M-b. Charge balance requires sum(K+ell_j)r_j=0 mod2K; since charge and degree of every monomial have the same parity, s is then integral. Keep only nonnegative top counts and s<=DM. The exact contribution to N_M can be written

    product [(x_j M^(1-delta_j/2))^r_j/r_j!] * J_M,
    J_M = [(M)_a/M^a][(M)_b/M^b]/[(DM)_s/(DM)^s].

Falling factorials with negative integer argument mean M!/(M-a)!, consistently. Set J_M=0 on invalid counts. This is an exact rearrangement of the multinomial and Gaussian radial factorial.

Let independent counts R_j have Poisson means mu_j=x_j M^(1-delta_j/2). Then N_M=exp(sum mu_j) E[J_M 1_charge], with J_M evaluated on valid balanced counts. To analyze it, restrict to r<=A sqrt(M) with fixed sufficiently large A. There a,b,s=O(sqrt(M)), uniformly, and expanding factorial logs (also for negative a,b) gives

    log J_M= -(a(a-1)+b(b-1))/(2M)
             +s(s-1)/(2DM) + O_A(M^-1/2).

The gap-one Poisson variables satisfy R_j/sqrt(M)->x_j in probability, gap-two variables are tight, and higher-gap variables vanish in probability. Consequently r/sqrt(M)->T, L/sqrt(M)->U and s/sqrt(M)->T/2. The limiting J_M factor on balanced counts is exp[-(T^2+(U/K)^2)/4+T^2/(8D)]. This argument gives the same uniform bounded approximation on the restricted event for the balanced terms; J_M need not be defined fractionally for unbalanced terms.

For tail control, M!²/[(M-a)!(M-b)!]<=M^r (the two factorials' product is minimized when their integer arguments are as equal as possible), including negative a or b. The inequality (DM)_s >= (DM/e)^s follows by comparing the sum of log factors to the integral of log over [DM-s,DM], including s=DM. Hence J_M<=e^s. For fixed t>0,

    E[J_M 1_(r>A sqrt(M),charge)] <=
    exp(-t A sqrt(M)+sum mu_j(exp(t+delta_j/2)-1)).

Choosing A sufficiently large makes this exponentially small. On the restricted range log J_M is uniformly bounded, so convergence in probability upgrades to convergence of its expectation against the bounded charge indicator, with error o(1).

It remains to compute the charge probability. For gap-one counts, the character expectation at a 2K-th root zeta is exp(sum mu_j(zeta^(K+ell_j)-1)). For any character nontrivial on H the modulus decays exponentially in sqrt(M), since at least one coefficient x_j>0. All other characters give 1. Thus the charge from the gap-one factors converges to uniform on H. It is independent of the gap-two and larger-gap counts; their charge tends to that of independent Poi(x_j) gap-two counts. The total probability of residue zero tends to (1/|H|) P(gap-two charge in H). Combining exp(sum mu_j)=exp(T sqrt(M)+sum_gap2 x_j+o(1)) yields the formula.

In the single gap-one charge case with no other lower monomials, q=2K/gcd(2K,K+ell), so the constant is q^-1 exp(x²[-(1+(ell/K)^2)/4+1/(8D)]). This includes both the discrete residue effect and the Gaussian-order correction. Gap-one charges have opposite parity to K; the balance ensures the total loss is even.

The assumption alpha,beta,c_j positive is essential to the simple Poisson argument. Complex phases can create destructive interference between charge saddles, and no assertion about all complex Gaussian moments follows.

Archive connections: [straddle balance](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2316-L2328), [finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The surviving quotient filter retains only charges not already randomized by the many gap-one factors.
