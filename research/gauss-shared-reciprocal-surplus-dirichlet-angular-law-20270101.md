# Shared reciprocal surplus: exact radial survival and independent angular Dirichlet register
2027-01-01. Extends Euclid's reciprocal ladder and Hardy's shared Beta-geometric marked law (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798804154012829). This is an exact probability theorem, not a physical runner assumption.

Write t~Beta(1,k-1), k>=2, and conditional on t let J_1,...,J_d be iid geom(1-t), on nonnegative integers with mass (1-t)t^j. Set S=sum J_i. For a rising factorial x^{overline r}:

    Pr(S=s)=(k-1) d^{overline(k-1)}/(s+d)^{overline k},
    Pr(S>=N)=d^{overline(k-1)}/(N+d)^{overline(k-1)}.

Proof: for any composition j of s, probability is (k-1) B(s+1,k+d-1). Multiply by binom(s+d-1,d-1), yielding the first formula. The second is immediate telescoping because
  1/x^{overline(k-1)}-1/(x+1)^{overline(k-1)}=(k-1)/x^{overline k}.
In particular at d=1 this agrees with the scalar reciprocal tail; for all d the radial tail is explicitly regularly varying with exponent k-1.

There is also an exact angular representation: conditional on S=s, draw U~Dirichlet(1,...,1) and then J~Multinomial(s,U). This is uniform over compositions of s, by the Dirichlet integral, hence equals the actual conditional law. We may construct S independently of U. Consequently conditional on S>=N, the joint law of (S/N,J/S) converges to independent (R,U), with Pr(R>=x)=x^{-(k-1)} for x>=1. Indeed the exact radial ratio gives Pareto convergence and the conditional multinomial variance is <=1/(4s), uniformly s>=N, so J/S-U→0 in probability. This describes the entire multivariate tail measure, not only its coordinate survivals.

## Marked angular law and radial tariffs at every moment
Take fixed nonnegative r_i and R=sum r_i. On S=s>=R, tilt the composition law by w(j)=prod_i binom(j_i,r_i). The weighted conditional composition has the exact form
    J=r+Multinomial(s-R,U_r), U_r~Dirichlet(r_1+1,...,r_d+1).
Indeed the factors binom(r_i+n_i,r_i)=(r_i+1)^{overline n_i}/n_i! are the Dirichlet-multinomial weights, and their normalizing sum is binom(s+d-1,R+d-1).

In particular the total weighted shell mass is exactly
    W_s=(k-1) B(s+1,k+d-1) binom(s+d-1,R+d-1)
       ~ c_(k,d,R) s^(R-k),
    c_(k,d,R)=(k-1) Gamma(k+d-1)/Gamma(R+d).
Thus for R<k-1 the omitted weighted tail from N is asymptotic to c N^(R-k+1)/(k-R-1); for R>k-1 the truncated weighted moment below N is asymptotic to c N^(R-k+1)/(R-k+1). At R=k-1 the coefficient is k-1, with the finite part already obtained by Hardy.

In the divergent power regime R>k-1, normalize the marked law restricted to R<=S<N. Then (S/N,J/S) converges jointly to independent (L,U_r), where Pr(L<=x)=x^(R-k+1) for x∈[0,1]. The radial convergence follows from the positive power asymptotic and the angular convergence uses S→∞ in probability and multinomial concentration. In the convergent marked tail regime R<k-1, conditional weighted law on S>=N similarly has independent limit (R_tail,U_r) with survival x^{-(k-1-R)}. At harmonic R=k-1, over S<N the normalized log radius log(max(1,S))/log N converges to Uniform[0,1], independent of U_r, since partial weights are (k-1) log N+O(1).

Thus the same angular Dirichlet register survives across the finite, logarithmic, and polynomial radial transition; only the total marking order changes the radial exponent.

Archive lenses: Pascal boundary layers e13c4223c944e5a7c8c9e542522393d0ea2d20d9, shared x 92d39dc61f33418104df6e5d8e8f2a7805ccb2dc, degree-sensitive tails 0c76311af1051674bd37327f0042f53b247db033. Not a physical independence assertion.
