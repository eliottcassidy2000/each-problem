# Restricted expanding odd-inverse Haar pressure: finite-trit root is never attained

The [averaged lifted-pressure ceiling](https://app.slack.com/archives/C0CR5PHT4LR/p1798706902495519) for the k>=2 fertile odd-inverse bank identifies the common Haar root s_*≈0.49265798011538775. There is a strict finite-memory obstruction, and an explicit all-precision margin on both sides of that root. It is about the proof architecture, not a bound on the growth of a fixed integer tree.

Let X=Z_3^× with normalized Haar. For s>0, q=2^(−s) and alpha=(3/4)^s/[3(1−q)], define the all-length lifted operator on a trit-a density V by
    T_s V(y)=sum_(k>=2, (2^k y−1)/3 in X) (3/2^k)^s V((2^k y−1)/3).
Here all admissibility and V evaluations are on the actual ternary lifts mod 3^(a+1); the 3-division is integral by the condition and the child must be a unit. The average of T_s V is alpha times the average of V. Suppose a>=1 and V is any nonnegative nonzero step function at depth a with either T_s V>=V everywhere or T_s V<=V everywhere. Then necessarily
    |alpha−1|/alpha >= [1/(6(a+1))] ((1−q)/(1+q))^a.
Thus exact equality at the Haar root is impossible at every finite precision, even if all infinitely many delays are retained. The min and max all-row thresholds have a strict gap around s_* at each fixed a. Finite truncation has a different stationary law; the quantitative formula here is for the all-length bank.

## Normalize into an affine stationary renewal
Each map S_k:x->(3x+1)/2^k contracts the 3-adic metric by 1/3, maps X into X, and multiplies density by 3 on its image. Thus T_s=alpha P_q, where P_q is the probability pushforward from k=2+h, h geometric of ratio q. Put A(x)=x/2, B(x)=(3x+1)/4. Then S_k=A^h B, which gives, for the unique stationary probability mu_q,
    mu_q=q A_*mu_q+(1−q) B_*mu_q.
Uniqueness by coupling identical renewal words is explicit: after a+1 renewals all inputs agree mod 3^(a+1), with the same randomly sampled affine word. This follows the archived [actual-time stationary coupling](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-critical-stationary-law-exact-time-coupling.md), with a different minimum branch and geometric rate.

Let f_j be mu_q's normalized Haar density on units mod 3^j, d_j=f_j−f_(j−1), j>=2. The projection to depth one is constant on each nonzero mod-3 phase. Map B sends each unit to residue 1 mod3; in mod9 its possible images are 1 and 4, *never 7*. Thus B_*f_1 at depth two differs from its first projection by L¹ norm at least 2/3: projection density is 2 in residue 1 mod3, and an entire subcell of Haar mass 1/6 is absent. The absolute negative deficit there is 1/3 and the total signed deficit is zero. Since A preserves every depth and is an isometry on Haar,
    (I−q A_*)d_2=(1−q)(B_* f_1−P_1 B_* f_1)
and ||d_2||_1 >= (2/3)(1−q)/(1+q).
For j>=3, subtract adjacent levels in the stationary recurrence:
    (I−q A_*)d_j=(1−q) B_* d_(j−1).
The source projection commutes with B after shifting up one depth because the affine map contracts one trit and is injective. B pushforward is an L¹ isometry of signed measures. Therefore
    ||d_(a+1)||_1 >= (2/3)((1−q)/(1+q))^a.
This base missing-cell certificate ensures a genuine nonzero detail at every depth, not merely a numerical nonHaar value at first precision.

## From a one-sided certificate to a strict pressure gap
Scale V to mean 1; call its Haar density v. In either one-sided case the total signed difference alpha P_q v−v has fixed sign and integral alpha−1. Hence
    ||P_q v−v||_1 <= 2|alpha−1|/alpha
by subtracting the scalar multiple of v and the triangle inequality. P_q is a Markov contraction in L¹. Telescope a+1 iterations on the finite quotient mod 3^(a+1); its result is exactly the stationary f_(a+1) by the affine contraction coupling:
    ||v−f_(a+1)||_1 <= 2(a+1)|alpha−1|/alpha.
Since v is depth-a measurable, subtract its zero detail and contract the conditional projection:
    ||d_(a+1)||_1 <= 2||v−f_(a+1)||_1.
Combine the two inequalities with the explicit missing-cell lower envelope to obtain the displayed pressure gap. At alpha=1 the inequality would make the locally constant v stationary, contradicted by the nonzero detail. All constants refer to normalized Haar on the unit group and do not require a conjectural invariant density on the full 3-adic space.

## Archive bridges
[Exact-time ternary coupling](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-critical-stationary-law-exact-time-coupling.md) gives the actual finite-prefix synchronization for the all-delay critical law; here the restricted minimum delay changes the renewal map and first missing phase. [Finite torsion common-prefix polygon](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/ulam-finite-torsion-common-prefix-subgroup-polygon.md) distinguishes a true coset-fiber observer from rank alone; the exact absent mod9 fiber is the load-bearing starting defect. [Erdos41 stationary critical-shell energy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/erdos41_stationary_shell_critical_energy_20261210.md) separates local stationary regularity from a whole-profile bound. As in that model, this pressure obstruction does not imply singularity or a trajectory counterexample. It also differs from the earlier exponent-one full-inverse finite-memory no-go: the target here is the smaller restricted expanding Haar root and the entire min/max certificate family.
