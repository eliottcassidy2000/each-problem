# S147 — exact critical cross-shell asymptotic and the proper exterior Cauchy domain

Historical source [S147 THM-1695](https://github.com/eliottcassidy2000/math/commit/88269eb0be980b117bd3b4016dec91b6c14377b3). Its unproved upper-edge dominance was the central residual. The later [Wilson lower-face proof](https://arxiv.org/abs/2607.23887) settles the qualitative Gaussian two-variable theorem by a different method. Here we establish exactly when the historical upper-edge argument works for a two-vertex face, and derive the critical cancellation factor.

## 1. Exterior vs global Cauchy transform
The claim that a polynomial ray in C always has connected complement is false. On x>=0 let t=x−1 and p(x)=t²+i(t³−t). At t=−1,+1 both images equal 1; the segment −1<=t<=1 is a simple closed loop (each real part in (0,1) has two opposite imaginary parts), with nonzero derivative throughout, and the subsequent tail exits to infinity. Its complement contains a bounded region. Thus the archived Watson statement, which works on a lifted sector near zero in t, does not alone identify the distributional Cauchy transform on every component of the z-plane. The correct proof in [S145](https://github.com/eliottcassidy2000/each-problem/commit/ff68863c4aeae7224ba114cd6f50ce79e9ec8acb) needs only the connected EXTERIOR domain beyond all bounded loops, and the nonzero jump on a simple tail. No unsupported global identity is necessary. The radial moment theorem is closed, independently of this historical gap, by [S135](https://github.com/eliottcassidy2000/each-problem/commit/c63d1980db86248c0454eef9ff9a0df797dcc875) and S145.

## 2. Two-vertex upper face, separated and critical gaps
Let P=sum_i c_i Z^a_i W^b_i. Each monomial has charge w_i=a_i−b_i and radial height h_i=(a_i+b_i)/2. Assume the upper supporting line through weight 0 has precisely two named monomials with nonzero coefficients A_+,A_−, charges C>0 and −B<0. Put s=B+C, alpha=B/s, beta=C/s, rho=alpha h_+ + beta h_->0. Write the line as h=rho+gamma w and define off-face gap delta_i=rho+gamma w_i−h_i>0. Assume **every off-face gap delta_i>=1**. We take the limit along m positive multiples of s, so n_+^0=alpha m,n_-^0=beta m,N=rho m are all integers (the last by charge parity).

Let T_m=binom(m,alpha m) A_+^(alpha m) A_-^(beta m) (rho m)! be the exact pure-face moment.

Then
E[P^m]/T_m -> (1/s) Σ_(zeta^s=1) exp( Σ_(i:delta_i=1) eta_i zeta^(B+w_i) ),
where
eta_i=(c_i/rho)(alpha/A_+)^((B+w_i)/s)(beta/A_-)^((C-w_i)/s).
Choose fixed s-th roots to interpret the fractional exponent powers. The averaged result does not depend on those choices. In particular:
* every gap >1 => ratio tends to 1, with error O(m^(1-delta_min));
* gaps equal to 1 can produce a genuinely cancelling roots-of-unity filtered exponential (not a single dominant scalar);
* gaps <1, additional top-face points, or other m residues need separate estimates, and no all-case dominance is asserted.

Proof. For off-face multiplicities k_i and j=Σ k_i, charge balance forces n_+=alpha m−d_+, n_−=beta m−d_−, with d_+=Σ(B+w_i)k_i/s, d_−=j−d_+. Thus admissible tuples require Σ(B+w_i)k_i≡0 mod s and n_±>=0. Their radial exponent is N−Delta where Delta=Σ delta_i k_i is an integer between 0 and N. Normalize the multinomial moment contribution by T_m.

For fixed k, and m large on this subsequence, the factorial ratio n_+^0! n_-^0!/(n_+!n_-!) ~ (alpha m)^(d_+)(beta m)^(d_−), and (N−Delta)!/N! ~ (rho m)^(-Delta). Multiplying by the coefficient factors gives limit prod eta_i^k_i/k_i! for each eligible tuple involving only critical gaps=1; it is zero if any gap>1. Here d_± may be negative, but their sum is j and their absolute sizes are O(j).

To justify exchanging sum and limit, uniformly over all admissible tuples, the top-binomial factorial ratio is bounded by K0^j m^j: for decreases use each factor <=m, for increases each reciprocal factor <=1/(min(alpha,beta)m), with net exponent j. Coefficient ratio is also bounded exponentially in j because the shifts are O(j). Finally for integer 0<=Delta<=N, N!/(N−Delta)! >= (N/e)^Delta (the largest Delta factors have geometric mean at least (N!)^(1/N)>=N/e). Therefore the absolute normalized contribution is <=K1^j m^(j−Delta)/prod k_i!, with K1 independent of m because delta_i are bounded above for fixed P. Since Delta>=j, summing over j yields an exponential series independent of m. In the strictly separated case Delta>=delta_min j gives the stronger O(m^(1−delta_min)) bound by summing the exponential minus1. Dominated convergence applies. The limit is the sum over critical off-face tuples with their single congruence; the finite roots-of-unity filter gives the stated expression. Changing an s-th root introduces a root-of-unity character of the congruence, so the projected sum is unchanged.

## 3. Three explicit controls
* P=Z⁴+W⁴+1 has gap2 and ratio→1. At m=8,24,48,80 exact factorial expansion gives approximately 1.000183161,1.000015417,1.000003612,1.000001267.
* P=Z⁴+W⁴+ZW has gap1, filter parity, rho=2, eta=1/4, hence limit cosh(1/4)=1.0314130999. Ratios at the same m: 1.033470834,1.032070630,1.031738497,1.031607541.
* P=Z³+W³+Z has gap1, rho=3/2, eta=1/3, congruence 4k≡0 mod6 (three-phase). Limit (exp(1/3)+2 exp(-1/6) cos(sqrt(3)/6))/3=1.0061747448. Ratios at m=6,24,48,78: 1.005952380,1.006164018,1.006172093,1.006173718.
* The [S136 hostile](https://github.com/eliottcassidy2000/each-problem/commit/ae9a524c071ab394df8687779c2edbbb8698fdf8) P=Z²+W²+i*pi is the cosh(i*pi/2)=0 instance exactly. Its top coefficient is individually nonzero at every even m, disproving the naïve symmetric-top dominance. Our formula shows the cancellation mechanism, rather than only a negative counterexample.

All displayed numerical ratios computed from exact BigInt monomial expansion and factorial moments, then truncated to nine decimals. The theorem covers asymmetric charges C!=B as well as symmetric, with the explicit balancing ratio alpha. It does not imply a full unmarked proof without the gap and two-vertex conditions. In the genuine one-sided nullcone case every monomial charge has same sign and minimum magnitude delta; then E[QP^m]=0 exactly when the weight argument excludes balance, in particular m delta > maximum opposite charge of Q. This is uniform in every fixed Q. The other general cases are handled by Wilson's later arithmetic proof, not by claiming all upper faces have separated gaps.

## 4. Archive links and peer correspondence
- S147 historical top-charge LP: the balanced ratio alpha is the explicit two-vertex LP solution; one full unit of radial gap is a genuine phase transition, not just choosing the largest factorial.
- S136 critical cosh counter-control now embeds in an all-order roots-of-unity filter, and S140's exact factorial cancellation is the limiting weighted coefficient mechanism.
- [S145 Cauchy-jump proof](https://github.com/eliottcassidy2000/each-problem/commit/ff68863c4aeae7224ba114cd6f50ce79e9ec8acb) separates exponentially small analytic branch information from coefficient asymptotics; the filter here similarly records a phase after the dominant scale is removed.
- Peer [S110 fixed-multiplier aliquot decoder](https://github.com/eliottcassidy2000/each-problem/commit/981517789e2da0a8f6bfa2f) suppresses lower bases by height for an adaptive read. Our result identifies exactly when the lower factorial shells are suppressed, and when they survive through a congruence filter; actual operations differ.
- Peer [S215 cyclic cap Smith factors](https://github.com/eliottcassidy2000/each-problem/commit/f99b143162c6b03dcb813a09f3b6f742a5270a4e) is an integral example of a budget lost by collapsing named data. Here parity/cyclic residues survive at the critical shell even when an unmarked dominant coefficient suggests otherwise.

For Gilbreath this gives a quantitative comparison: a one-unit shell defect can be exactly critical if the number of competing locations grows linearly, whereas a larger gap gives suppression. We do not have a fixed two-vertex charge carrier with that gap for true prime difference arrays, so no actual-prime uniform estimate follows.
