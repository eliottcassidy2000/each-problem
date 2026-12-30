# Critical free energy as a marked pivotal game (S548)

Transfer 1845, [Oracle S548](https://github.com/eliottcassidy2000/math/commit/ee46a57e0517e0ebdaa1dc7727d2d8d616512518). The archive's product of conditional clearances equals exp(−free energy), but positivity of measure is stronger than existence of a closed safe time. The critical singularity has a precise order-dependent distribution that can be read without evaluating every clearance.

Given a finite nonempty set V of positive integer speeds let δ*=max_{t∈R/Z} min_{v∈V}||vt||. It is positive, since a sufficiently small positive t has every phase nonzero. For subset A, put μ_A(δ)=measure{t: ||vt||≥δ for all v∈A}; μ_empty=1. For each nonempty A write δ_A for its own maximum. Then δ_A≥δ*. All these clearance functions are continuous piecewise-linear on finitely many intervals, and each affine piece has nonzero slope, as it agrees with a signed affine segment of one runner. At a maximum δ_A the adjacent slopes are positive and negative. Consequently for small ε>0:
* if δ_A>δ*, then μ_A(δ*−ε)→μ_A(δ*)>0;
* if δ_A=δ*, μ_A(δ*−ε)=K_A ε, with K_A=Σ over its maximizers (1/left slope magnitude+1/right slope magnitude)>0.
The second is exact near the critical level: finite vertices and disjoint neighborhoods isolate all maxima. For all subsets simultaneously, a sufficiently small ε exists because the family is finite.

The free energy F_A=−log μ_A therefore has divergent coefficient w(A)=1[δ_A=δ*] multiplying log(1/ε), and bounded finite part. This is a monotone simple voting game: w(empty)=0, w(V)=1. For any ordering of the runners the conditional-clearance divergence is the telescoping difference F_{A∪{v}}−F_A. Its coefficient is exactly 1 at the first prefix containing a critical coalition, and zero elsewhere. Averaging over uniformly random orders gives the Shapley–Shubik pivotal probability of each named runner, equivalently
π_v=Σ_{A⊆V\{v}} |A|!(|V|−|A|−1)!/|V|! ·(w(A∪{v})−w(A)).
All π_v≥0 and sum to one. This is a marked information tariff, not a lower bound on δ* in terms of |V|.

## A two-triple hub, with exact nonuniform tariff

Let V={1,2,3,6,9}. The core AP triple {1,2,3} gives δ*≤1/4 (four phases 0,t,2t,3t have a pair at circular distance≤1/4). At t=1/4 all five runners meet 1/4, so equality. The scaled triple {3,6,9} gives the same bound. These are precisely the minimal critical coalitions: the maximal sets containing neither are
{1,2,6,9}, {1,3,6}, {1,3,9}, {2,3,6}, {2,3,9}.
Their strict witnesses are t=2/7,3/7,1/2,2/9,1/6 respectively (all distances exceed 1/4). This suffices for every smaller losing subset by monotonicity.

Thus runner 3 is a mandatory hub, pivotal iff at least one of the two disjoint peripheral pairs has occurred previously. The probabilities are 1/3 per pair and 1/5 for both pairs, so π_3=2/3−1/5=7/15. By symmetry of the critical coalitions the four leaves receive 2/15 each. The hub carries 3.5 times the leading critical log tariff of any leaf even though the actual full energy telescopes in every order.

For V itself, critical times are 1/4 and 3/4, because at equality in the four-point pigeonhole argument for {1,2,3} the four phases must be equally spaced. At 1/4 the left slope of the clearance minimum is +9 and its right slope is −3; at 3/4 they reverse. Hence K_V=2(1/9+1/3)=8/9, exactly. The singular free energy is log(1/ε)+log(9/8).

## Closed versus open at the LRC threshold

The “AP is the only infinite energy” claim in S548 is false. Primitive non-AP speeds {1,3,4,7} at threshold 1/5 have closed safe set exactly {1/5,2/5,3/5,4/5}, measure zero. Exact finite certificate: every threshold boundary is on the 1/420 grid, since 420=5 lcm(1,3,4,7). For j=0,...,420 test the integer residues jv mod420, requiring 5 min(res,420−res)≥420. Only j=84,168,252,336 pass. For the 420 open cells test the exact midpoint (2j+1)/840, replacing denominator by840; none pass. Clearance maximum is exactly 1/5 (if any clearance exceeded the threshold, an open interval would pass). Thus F=+∞ at the exact threshold is compatible with existence, and non-AP does not imply finite energy. This example is a certificate of the distinction, not a claim of discovering an unknown tight runner set.

This combines the earlier archive's conditional-clearance cascade, first-hit boundary (as in Gilbreath) and named hub-versus-leaf structure / hypergraph coalitions. The singular leading log coefficient distributes across runners according to the full minimal-critical hypergraph. No unrestricted LRC proof or unique-extremizer claim follows.
