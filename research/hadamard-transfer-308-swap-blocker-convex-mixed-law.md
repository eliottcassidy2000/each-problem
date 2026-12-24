# Swap-involution blocker count and the exact convex mixed-moment law

Transfer 308/5413, [opus S3 March 5](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469), THM-014. S3 already corrected the unweighted long-cycle truncation; [transfer 307](https://github.com/eliottcassidy2000/each-problem/commit/eab7fbd14a9a59e7cf72ba33ec1a1640757215ea) extended that correction to a port kernel and sharp extrema. Here use S3's other new idea: two adjacent ports can be swapped, pairing matched Hamilton paths. We calculate the entire conditional mixed-moment coupling of signed flip gain and total unmatched paths.

## Gap kernel for the exact swap pairing

Fix arbitrary tournament B on m>=2 vertices. Let A_a count its Hamilton paths ending a, B_b those starting b (capital B_b distinguished from the board). For distinct a,b define W_ab to count ordered pairs of nonempty directed paths whose vertex sets partition the board, the first ending a and the second starting b. In particular W is not just the ordinary full-path adjacency count: the gap a,b need not itself be oriented correctly. W_aa=0.

Adjoin ports i,j, let p_a=1[a→i], q_a=1[a→j]. Let N_+ count paths using adjacent i,j in the orientation i→j, and N_- count paths using j,i after the flip. Strip the two ports. If at one end the residue is a full path; otherwise it is precisely the two-path gap above. Thus
    N_+ = A^T p + B^T(1−q) + p^T W(1−q),
    N_- = A^T q + B^T(1−p) + q^T W(1−p).

Their difference D=N_+−N_- is the actual H flip difference, since paths not using the flipped arc cancel. A swap is valid simultaneously exactly when the predecessor beats both ports and the successor loses to both. Put u_a=p_a q_a, v_a=(1−p_a)(1−q_a). The number M of matched swap pairs is
    M=A^T u+B^T v+u^T W v.
Hence the total unmatched paths is U=N_++N_-−2M. This is the exact THM-014 matching, with no OCF argument needed.

## Conditional law and strict positive convex coupling

For independent fair port bits define alpha=p−q, tau=p+q−1. Given tau, the active positions I={a:tau_a=0} have independent fair signs alpha_a and all other alpha_a=0. Put
    beta_a=A_a+B_a + (1/2)Σ_b[W_ab(1−tau_b)+W_ba(1+tau_b)].
Direct expansion yields
    D=Σ_{a∈I} beta_a alpha_a,
    U−E[U|tau]=(1/2)Σ_{a<b in I}(W_ab+W_ba) alpha_a alpha_b.       (1)
The matched count M is already determined by tau, since u=(1−alpha²+tau)/2 and v=(1−alpha²−tau)/2. Thus D is a first-order Rademacher form, U is a constant plus a quadratic form. In particular
    Cov(U,D|tau)=0,
    Var(U|tau)=(1/4)Σ_{a<b in I}(W_ab+W_ba)^2,
    Cov(U,D²|tau)=Σ_{a<b in I}(W_ab+W_ba) beta_a beta_b.             (2)
The last identity follows by matching edge masks in D² and U. It detects real dependence concealed by the zero linear covariance.

In fact for every finite convex function phi, Cov(U,phi(D)|tau)>=0. Conditional on all alpha except pair a,b, the signed second finite difference of phi at offsets +/- beta_a and +/- beta_b is nonnegative, since beta>=0 and a convex function has nondecreasing increments. Explicitly four times E[alpha_a alpha_b phi(D)|other signs] equals phi(z+x+y)+phi(z−x−y)−phi(z+x−y)−phi(z−x+y) >=0 for x,y>=0. Multiply by the nonnegative pair coefficients in (1) and sum. For strictly convex phi and |I|>=2 the inequality is strict, as shown below. This is convex association in the signed gain, not association for arbitrary increasing functions or unconditioned on tau.

## Uniform strictness by the two-insertion bridge

For each pair a,b, pick any Hamilton path v_1,…,v_l of B−{a,b}. Insert a,b consecutively into one of l+1 gaps, allowing either order and ignoring the internal a,b arc. Write P_t=1[v_t→a], Q_t=1[v_t→b], with P_0=Q_0=1, P_{l+1}=Q_{l+1}=0. The number of valid insertions is
    Σ_t [P_t(1−Q_{t+1})+Q_t(1−P_{t+1})]
      >= Σ_t(P_t+Q_t−P_{t+1}−Q_{t+1})=2.
Different residue paths or gaps or orders give different ordered split paths counted by W_ab+W_ba. Thus
    W_ab+W_ba >= 2 H(B−{a,b}) >= 2
using Redei and H(empty)=1. For active a,b, their contribution to beta_a is at least 1. Consequently if k=|I|>=2 each active beta>=k−1 and (2) gives the universal exact-order lower bound
    Cov(U,D²|tau)>=2 binom(k,2)(k−1)^2 = k(k−1)^3.
This bound is not claimed sharp for every k; it is strictly positive for k>=2. For k<=1 the quadratic centered unmatched count vanishes identically, hence zero covariance. The first two active blockers therefore already distinguish the two observables.

Probability consequence: all odd functions of D have zero covariance with U under fixed tau, by global alpha→−alpha, while every strictly convex function separates them for k>=2. No inference from just matching means or a single marginal histogram.

## Exact controls and replay

138 base boards (all labeled at m=2..4; 32 each using deterministic LCG seed1729 a=1664525,c=1013904223 mod 2^32 at m=5,6). For each base build A,B,W by scanning its vertex permutations: a path with no bad consecutive arc contributes to A,B and every gap in W; one bad consecutive arc contributes to W only at its bad gap. A path with more than one bad arc contributes nothing. 1,210 pair positivity tests and 180,768 physical port pairs, grouped by tau into 36,522 exact mixed-moment checks. With beta2=2 beta, for each conditional group of N possibilities verify
    4(N Σ U D² − ΣU ΣD²) = N² Σ_{a<b in I} (W_ab+W_ba) beta2_a beta2_b,
and ΣD=0. No floating-point moment comparisons. This controls every conditional pattern on the tested boards; analytic proof is all-size.

## Archive and peer lenses

- [April error audit](https://github.com/eliottcassidy2000/math/commit/68f86611c799e5b6ec2e7492ccd3013c8b1f342e): fixed the false H-DAG and H-convexity extrapolations. The convexity here is only a conditional covariance with blocking mass; it does not imply a global metagraph H-convexity.
- [Index-theorem frame](https://github.com/eliottcassidy2000/math/commit/f0277379d0ae6345454c6476e5eb35710e28ee01): proposed equating two indices but flagged the equality as open. Here two computations of the swap discrepancy really do agree by the exact gap correspondence, without a topological LRC assertion.
- [S4 moment LP](https://github.com/eliottcassidy2000/math/commit/8c588c25a946d2aeb02902ed18e93a80c4dd5e52): higher overlap moments can distinguish cases where the pairwise read fails; our mixed cubic U D² detects dependence missed by Cov(U,D).
- [Peer d,2d mixed cubic](https://github.com/eliottcassidy2000/each-problem/commit/81f1ec61f01a0cca8a6b19b2237e79e77a18a1a4): the asymmetry likewise appears at the first shared higher-order Walsh support. Here every pair coefficient is positive, so cancellation cannot hide the conditional cubic. This is a different physical port model.

Next: classify equality and asymptotically sharp covariance at fixed active set size, or bound joint tails of unmatched paths and signed flip gain. This is not a proof of per-path Claim A or of Chan–Pak.
