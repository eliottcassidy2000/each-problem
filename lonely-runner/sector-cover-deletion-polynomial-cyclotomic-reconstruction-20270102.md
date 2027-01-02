# Complete sector-cover deletion polynomial and first averaging collision

Archive transfer 2486, [KPS S31b commit](https://github.com/eliottcassidy2000/math/commit/a76f1bc74ab6369ed27ed4254a68c2f8b93018a4), [HYP-2839](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/hypotheses/HYP-2839-hp0cap-elementary-cores-and-decorrelation-residual.md) and actual [LRCCoverBound.lean](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/lean/TournamentH7/TournamentH7/LRCCoverBound.lean) read fully. The source proves monotonicity and at least six distinct witnesses; its conditional comparison with a decorrelated cap leaves the analytic residual. This extension gives the entire pointwise deletion read, its sharp coefficientwise extrema and what averaging forgets. No Lean kernel replay.

## Pointwise polynomial

At a marked time, put n_j runners in each of s required sectors (j=1,...,s), and n_0 runners in the remaining sector bank; all n=n_0+sum n_j are distinct marked runners. Let D_r be the number of r-element subsets still covering every required sector. Then the complete deletion polynomial is

    D(z)=sum_r D_r z^r=(1+z)^n_0 product_{j=1}^s ((1+z)^n_j-1).

This follows by independent subset choices on disjoint named groups, with at least one chosen from every required sector. This is a combinatorial independence of subset choices at a fixed time, NOT phase independence of the runners. If any n_j=0 all coefficients vanish, recovering the archived cardinality gate.

If every n_j>0, the polynomial recovers n_0 and the unordered multiset of required occupancies exactly. Substitute y=1+z. The order at y=0 is n_0. The remaining factors y^m-1 have primitive d-th roots with multiplicity equal to the number of required occupancies divisible by d. Descending finite Möbius inversion recovers exact counts of every occupancy size. Thus the marked all-cardinalities count vector genuinely determines the unlabelled occupancy multiplicities at a fixed covered time, but not which sector has which count or the runner names.

## Sharp coefficientwise bounds

For complete coverage and fixed n>=s, the minimum polynomial coefficientwise is

    z^s(1+z)^(n-s),

achieved when every required sector has exactly one runner and all extras lie in the unused bank. Fix one marked runner per sector and freely choose among the extras for the lower bound. Equivalently, moving a runner from an overfull required sector to the unused bank weakly decreases every coefficient: with y=1+z, A_m=y^m-1, we have A_(m+1)-y A_m=z. The maximum has n_0=0 and all n_j as balanced as possible. Moving an unused runner into a required sector increases coefficients by the same identity. If a>=b+2, balancing a,b to a-1,b+1 changes the pair factor by

    A_(a-1) A_(b+1)-A_a A_b = z (y^(a-1)-y^b),

which has nonnegative coefficients in z. Iterating proves a common extremizer for all r, not just the first witness count. Hence if n=sq+a with 0<=a<s, the simultaneous max polynomial is A_q^(s-a) A_(q+1)^a. No claim every extremal assignment is realized over a positive time set by fixed integer speeds.

## Averaging loses a rank

Consider all covered occupancy profiles for s fixed, n>=s. The linear span of their polynomials has dimension exactly n-s+1: they are multiples of z^s with degree<=n; and the n-s+1 profiles with one required occupancy m=1,...,n-s+1, other s-1 required occupancies one, n_0=n-s+1-m have polynomials

    z^(s-1) [y^(n-s+1)-y^(n-s+1-m)].

These are independent by distinct lower powers of y. Consequently the averaged deletion polynomial, even with every coefficient retained, collapses distributions once the number of profiles exceeds this rank. The first such collision for s>=2 is n=s+2 (the number of profiles at n=s and n=s+1 is one and two, independent respectively). For n=s+2 the four profiles give, after dividing by z^s, polynomials

    P0 = 1+2z+z^2          (n0=2, all required singleton)
    P1 = 2+3z+z^2          (n0=1, one required double)
    P2 = 3+3z+z^2          (n0=0, one required triple)
    P3 = 4+4z+z^2          (n0=0, two required doubles).

Then P0+P3=P1+P2. The half-half mixtures yield identical mean D_r for EVERY r, but different individual occupancy distributions; even the probability of having no unused-bank runner differs? both mixtures have probability 1/2, so that particular read ties; instead the event of a required triple has probability 0 versus 1/2, and the event of exactly two unused runners likewise differs. At six required sectors this obstruction starts at eight runners, exactly the first binding cardinality of the archive. It is an abstract phase-profile collision, not a claim these distributions are both realizable by integer-speed phase trajectories.

The integral coefficient E[D_r] is exactly the sum over named r-subsets of their cover probabilities; D_n is the parent cover indicator. Bounds above imply

    p_cover(parent)*binom(n-s,r-s) <= sum_{|S|=r} p_cover(S)
       <= p_cover(parent)*[z^r] A_q^(s-a) A_(q+1)^a

for s<=r<=n, since an uncovered parent cannot have a covering subset. This improves simple monotonicity to two explicit sharp conditional coefficient tariffs. It does not imply the contested absolute decorrelation inequality.

## Exact replay

For s=2..6 and n=s..13 enumerate all nondecreasing positive required occupancy profiles with leftover n_0, compute the polynomial, compare every coefficient against the claimed min and max, and check injectivity of the entire polynomial among profiles. There were 987 distinct profiles checked. The proof applies to all sizes and does not depend on numerical phase experiments.
