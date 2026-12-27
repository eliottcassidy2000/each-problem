# Deterministic zero-density phase mixing attains the founder endpoints

Let A,B be regular tournament founders of odd sizes a,b>=3, with log(a)/log(b) irrational. There is an explicit heterogeneous tournament graphon tree using only A and B, with B occurring on every branch only at a predetermined zero-density set of levels, such that its absolute skew singular count satisfies

    lim_(x↓0) x N(x) = M_A(1)/log(a),

where M_A(1) is the sum, with multiplicity, of the nonzero singular values of the founder's skew matrix divided by a. Interchanging the founders attains the other endpoint. In particular the two directed circulants of orders 3 and 5 attain their respective endpoints 1.0510537250... and 0.9454794213... by deterministic sparse trees, not an average or random choice of trees. Together with [finite-type and spine interpolation](https://app.slack.com/archives/C0CR5PHT4LR/p1798388364511819), this realizes the closed interval using just those founders.

This complements the [random sparse endpoint argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798388422981899): a binomial phase below is only the mass distribution of branches in a fully specified deterministic tree. It also complements the [finite-template renewal rule](https://github.com/eliottcassidy2000/math/blob/280efa8f0dc628896e6370c271b22e0ffed37319/research/heterogeneous-tournament-towers-almost-sure-harmonic-smoothing.md), since the sparse epochs are not repetitions of any finite template.

## Construction and exact branch accounting

Use ordinary A at every level except the special depths n_j=2^(j+2), j>=0. At each special depth, put B precisely at the nodes which are their parent's first child, and A at all other nodes. The parent at depth n_j−1 is always A. Split mass equally at each node. Each branch thus encounters B only at O(log d) of its first d levels; as a mass-random branch traverses special levels, its B choices are independent Bernoulli with p=1/a, because each parent chooses one of its a children uniformly at the relevant previous level. There are no independent random labels on the tree.

Write L=log a and η=log b−log a≠0. Along a branch the negative logarithm of the mass at depth i is iL+η K_i, where K_i counts B among the preceding special depths. Write g_F(u)=e^(−u)N_F(e^(−u)) for the normalized local founder count. Since each founder matrix has norm at most one after normalization, g_F(u)=0 for u<0 and g_F(u)≤C e^(−u) for u>=0. Orthogonality of the mean-zero child spaces [as in the finite-template proof](https://github.com/eliottcassidy2000/math/blob/280efa8f0dc628896e6370c271b22e0ffed37319/research/heterogeneous-tournament-towers-almost-sure-harmonic-smoothing.md) gives the exact deterministic count as a branch expectation:
 
    e^(−t) N(e^(−t)) = E sum_(i>=0) g_(founder at i)(t−iL−η K_i).

Every contribution outside a deterministic depth window |i−t/L|≤D log t is o(1) uniformly over branches, for D large fixed. Indeed a nonzero term first requires i≤t/min(log a,log b), hence K_i=O(log t); after that depth-window restriction, terms below the lower edge have t−iL−η K_i≥log t. Since log mass increases by at least min(log a,log b) per step, that earlier tail sums to O(t^−1), while later terms vanish. The same tail estimate applies to the pure A comparison with a fixed shift ηq, q at most the number of special depths up to the window.

## Crossing a rare epoch is harmless uniformly in the threshold

The logarithmic window contains at most one special depth for large t. Let m be the number of special depths strictly before it, meaning strictly before the whole window; m→∞. A pure A comparison uses a single K∼Bin(m,p) shift through the window. Before the exceptional level, if any, it agrees exactly in law. After it the actual shift is Bin(m+1,p), whose TV distance from Bin(m,p) is p times the TV distance of Bin(m,p) from its unit translate. By unimodality that distance is its maximum atom O(m^−1/2). For every shift q the sum of all post-epoch g_A terms is uniformly bounded, by exponential decay along the arithmetic depth lattice and its one-sided support. Thus the entire post-epoch contribution changes by O(m^−1/2), not that error times the number of levels.

At the exceptional level itself one term may use g_B instead of g_A. For either local function g_F the sum of g_F(u−η q) over q between 0 and m is uniformly bounded by a geometric tail with spacing |η|. Multiplying by the maximal binomial atom shows this level also costs O(m^−1/2). This comparison covers thresholds centered right on a special level, not only points lying deep between two rare levels.

Now periodize the pure A forcing, Π(s)=sum_(j∈Z)g_A(s−jL). It is bounded with finitely many jumps per period; its period average is M_A(1)/L by integrating each local singular-value indicator. The negative-depth tail is exponentially small because t−ηK→∞ uniformly. Thus the count differs by o(1) from E Π(t−ηK). For every fixed nonzero integer frequency h the Fourier coefficient of ηK mod L is

    (1−p+p exp(2π i hη/L))^m → 0.

Irrationality makes the base modulus strictly less than one. Trigonometric approximation gives equidistribution against continuous functions uniformly in the translating t. Bracketing the bounded, finitely discontinuous Π by continuous upper and lower functions of arbitrarily close averages gives the same for Π. This proves the exact limit with no threshold subsequence and no assumption that a dominant pure tower already smooths.

Finite regular realizations are available too: at depth d use (ab)^d vertices, with each leaf represented by its exact odd mass multiple, fill every leaf with a regular tournament, and preserve the equal child clusters at every old node. The resulting normalized kernels converge in L² as the maximum cylinder mass tends to zero.

## Three archive parallels

* [Binomial-clock component of smooth staircase reads](https://github.com/eliottcassidy2000/math/commit/1aa6b4224e3327c23deac5376ea2c460971e35cc) separates one explicit binomial register from the conditional geometry; here the phase marks are binomial while the graphon is deterministic.
* [Sparse mass defects and dark tournament phases](https://github.com/eliottcassidy2000/math/commit/b0fcd6f96eb1bdc848c2a2401b20784d057b83ea) stresses that low defect density need not mean no phase effect. Our infinitely many defects erase the phase without changing its limiting founder average.
* [Exact ternary retirement-rebate phase range](https://github.com/eliottcassidy2000/math/commit/a551ac237be54bc250438c7b15d209a5b962c010) distinguishes actual phase extremes from their average; here the construction replaces the surviving lattice waveform by its genuine circular mean at every threshold.
