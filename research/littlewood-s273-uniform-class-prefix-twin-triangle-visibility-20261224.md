# Where finite uniform-class bias becomes visible: exact twin/triangle-module prefix law (S273)

Source: [S273 conditional Burnside/Doob growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/SYNTHESIS.md), [S271 support tail](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/SYNTHESIS.md), and Noether's independent [S271 mean bias](https://github.com/eliottcassidy2000/each-problem/commit/23e5667b6ae9ba8271170b97b17e52b8dec577ab). S273 proved uniform-in-prefix TV≤global relative Burnside error. We identify the complete leading prefix correction, prove its visible fraction and obtain an exact two-motif observer at the first rare symmetry layer. No claim that finite uniform-class marginals are projectively consistent.

## 1. The named support-three density

P_N is uniform labelled tournaments on N vertices; Q_N is a uniformly selected ordinary isomorphism type and then uniformly labelled. As in S273,

    dQ_N/dP_N = |Aut(T)|/(1+δ_N),
    δ_N = E_P |Aut(T)|−1.

For n≤N let t be the named prefix tournament, h_n(t)=E_P[|Aut(T)| | t]. Define:
- P(t) = number of unordered twin-module pairs in t (two vertices have the same orientation to every other prefix vertex);
- C(t) = number of directed cyclic triples that are modules in t (every outside prefix vertex is uniform to the triple).

We use P(t) for a count, P_n for the reference law. Put b_N=2^(−2N+4). A fixed 3-cycle permutation is an automorphism of an independent fair tournament with probability b_N: the internal triangle orbit costs two bits, and the N−3 external vortex orbits each cost two bits. There are exactly two 3-cycles per support triple.

Condition on a prefix t. If its vertex set meets the permutation's support in r vertices, the conditional automorphism probability, divided by b_N, is:

- r=0 or1: 1. No edge orbit has more than one prescribed old arc.
- r=2: 2^(n−2) if those two prefix vertices are a twin module, zero otherwise. Each old exterior vertex prescribes two equal oriented arcs in one 3-orbit, gaining one bit; the single prescribed internal edge gains none.
- r=3: 4^(n−2) if the triple is a cyclic module, zero otherwise. The fully prescribed cyclic triangle gains two bits; each of n−3 old exterior vertices gains two bits.

This is direct conditional counting of orientation orbits, not independence of automorphism indicators. Hence the total support-three contribution equals exactly

    h_n^(3)(t)=2 b_N [binom(N−n,3)+n binom(N−n,2)
                      +(N−n)2^(n−2)P(t)+4^(n−2)C(t)].

The fair prefix expectations are E P(t)=binom(n,2)2^(−n+2) and E C(t)=binom(n,3)4^(−n+2). The second uses the cyclic probability 1/4 and external-module probability 1/4 independently per exterior vertex. Therefore the centered leading correction is 2b_N G_n(t), where

    G_n(t) = (N−n)[2^(n−2)P(t)−binom(n,2)]
             + 4^(n−2)C(t)−binom(n,3).

For n≥3 this expression is exact at the support-three layer, for EVERY t.

## 2. Sharp uniform remainder

Every automorphism of a finite tournament has odd order, so its permutation has only odd cycle lengths. Support size other than zero or three is at least five. Let R_N be the sum of probabilities of all such nonidentity supports ≥5. The source's pair-orbit loss envelope gives

    0≤R_N≤(N−4) max{N^5 2^[−5(2N−6)/3],
                       N^N 2^[−N(N−1)/3]}

for N≥5, with the absent-small-support convention when N<5. In particular R_N=O(N^6 2^(−10N/3)) as N grows. This bound is sufficient; the sharper disjoint-cycle expansion is not needed.

Write Z_n(t) for conditional expectation of the remaining nonnegative automorphism contributions. E Z_n=R_N, so E|Z_n−R_N|≤2R_N by positivity. Exactly,

    d(Q_N|prefix)/dP_n −1
       = [2 b_N G_n(t)+Z_n(t)−R_N]/(1+δ_N).

This formula gives a uniform-in-n L1 error, including n increasing with N, and so

    | TV(Q_N|prefix,P_n) − b_N E|G_n|/(1+δ_N) |
         ≤ R_N/(1+δ_N).

It also gives a uniformly pointwise expansion for fixed n: a nonnegative Z_n(t) is bounded by 2^binom(n,2) R_N. This is not a pointwise error bound uniform in growing n; that is why the L1 proof matters.

## 3. Macroscopic fraction of visible symmetry bias

Define M=(N−n)binom(n,2)+binom(n,3). Always G_n≥−M, with equality whenever there are neither twin pairs nor cyclic modules. Since E G_n=0,

    E|G_n|=2E[negative part G_n].
    2M(1−η_n) ≤ E|G_n| ≤ 2M,
    η_n=binom(n,2)2^(−n+2)+binom(n,3)4^(−n+2),

by the union bound on the two motifs. Thus for every n(N)→∞ with n≤N,

    TV(Q_N|prefix,P_n) ~ 2 b_N [(N−n)binom(n,2)+binom(n,3)].

The relative remainder is uniform over such sequences: η_n→0, δ_N→0, and R_N/(b_N M)→0 already for n≥3, N→∞. For n=N this recovers global TV ∼2 b_N binom(N,3), which is the rare support-three Burnside correction (the global upper bound is asymptotically tight).

For n/N→α∈[0,1], n→∞, division by the global TV gives

    visible fraction → 3α²−2α³.

This is precisely the limiting probability that a uniformly chosen unordered three-element support meets the named prefix at least twice. A lone moved vertex is invisible; two disclose a twin test; all three disclose a cyclic-module test. At small α the effect is quadratic, not linear. At α=1/2 the visible fraction is 1/2 (a three-point majority cutoff). E.g. α=1/4 gives5/32; α=1/8 gives11/256. For n fixed the exact G_n expression retains the small-motif distribution rather than claiming η_n→0.

### Concrete three-vertex bias

A transitive prefix of order3 has P=2, C=0; a cyclic prefix has P=0,C=1. Thus G_3=N−4 for transitive and −3(N−4) for cyclic. The labelled fair probability of a cyclic triple is 1/4. Consequently

    Pr_Q_N(cyclic prefix3)
       = 1/4 − (3/2) (N−4) b_N/(1+δ_N) + O(R_N).

Eventually the uniform-class terminal law prefers transitive triples in its small prefix, though the uniform order3 class law itself puts mass1/2 on the cyclic class. This is a signed finite-horizon-correction statement, not a monotonicity claim across all small N. The leading term at N4 vanishes exactly; the archive's observed cyclic probability1/4 holds there.

The Doob birth law from S273 is now explicit to first rare-symmetry order, using only these two named motif counts at each prefix. Recomputing their updates still requires adjacency sidecars; the scalar G_n alone is not asserted to be a Markov state.

## 4. Exact finite checks

For each N=3,...,6 and 3≤n≤N, enumerate each permutation, generate signed unordered-edge orbits, discard contradictory return sign, and project orbit constraints onto the named prefix. For every compatible prefix assignment, the number of remaining assignments is 2^(number of wholly unprescribed orbits). All conditional weights are exact dyadic rationals at these orders. Separately accumulate support-three permutations; compare at EVERY prefix with the formula in Section1. 35040 exact prefix checks, no failures. Displayed TV values below are decimal evaluations of the exact dyadic weights normalized by the global count, not exact decimal rationals; “leading” is b_N E|G_n| before dividing by1+δ_N and higher-layer adjustment.

```json
[
  {
    "N": 3,
    "n": 3,
    "TV": 0.25,
    "leading": 0.375,
    "globalDelta": 0.5
  },
  {
    "N": 4,
    "n": 3,
    "TV": 0,
    "leading": 0,
    "globalDelta": 0.5
  },
  {
    "N": 4,
    "n": 4,
    "TV": 0.2499999999999998,
    "leading": 0.375,
    "globalDelta": 0.5
  },
  {
    "N": 5,
    "n": 3,
    "TV": 0,
    "leading": 0.0234375,
    "globalDelta": 0.40625
  },
  {
    "N": 5,
    "n": 4,
    "TV": 0.016666666666666663,
    "leading": 0.0703125,
    "globalDelta": 0.40625
  },
  {
    "N": 5,
    "n": 5,
    "TV": 0.23697916666666716,
    "leading": 0.263671875,
    "globalDelta": 0.40625
  },
  {
    "N": 6,
    "n": 3,
    "TV": 0.007142857142857131,
    "leading": 0.01171875,
    "globalDelta": 0.23046875
  },
  {
    "N": 6,
    "n": 4,
    "TV": 0.015476190476190478,
    "leading": 0.0234375,
    "globalDelta": 0.23046875
  },
  {
    "N": 6,
    "n": 5,
    "TV": 0.05022321428571458,
    "leading": 0.069580078125,
    "globalDelta": 0.23046875
  },
  {
    "N": 6,
    "n": 6,
    "TV": 0.16873604910705306,
    "leading": 0.1444244384765625,
    "globalDelta": 0.23046875
  }
]
```

The source's global mixture and support bound are inherited. New statements are the conditional support-three law, L1 approximation and all-growing-prefix sharp visibility fraction.

## 5. Structural dictionary and connections

- S273 conditional growth and local infinite homogeneity: named restriction depletes a symmetry detector before the global distribution becomes nearly fair. The proof isolates its first physical observer rather than invoking weak convergence alone.
- S271 support-defect transseries and Noether mean bias: the support-three terms are positively correlated through actual cycles. Our result describes rare-event VISIBILITY, not the unconditional mean H correction.
- [S268 affine Boolean chronicle](https://github.com/eliottcassidy2000/each-problem/commit/038b8f425311253956ea48443882d4cbce036620) and [S271 spectral single-apex shadow](https://github.com/eliottcassidy2000/each-problem/commit/4eec5d5b654fb98fd9510a2867c0516abba7103a): partial reads hide named internal coordinates; here exact missing-support probabilities determine the leading loss, rather than an existence countermodel.
- [S272 finite nonabelian window](https://github.com/eliottcassidy2000/each-problem/commit/b418d37b4082fd0e5df82a3994ce07b2814fc193): a local read's TV can be computed through the likelihood and its sign. Our prefix law is another literal conditioned-measure example, not a field-theory identification.
- [S273 microscopic sampling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S273.md) detects hidden cyclic cores at cubic sampling cost. This different terminal symmetry tilt starts at QUADRATIC visibility because a support-three automorphism is already detectable via two coincident exterior rows. Neither replaces the other.
- Shannon [rotational gauge](https://github.com/eliottcassidy2000/each-problem/commit/7bd4d041750317162341706f94d4756a188f9668): counting fixed symmetries rather than unlabelled state mass is essential; the present exact correction uses actual permutation constraints.

Next target: a support-five conditional law with partial twin classes of sizes2,3,4 and full cyclic-five modules, then disjoint-three-cycle cross-orbit interactions. This would refine the Doob predictor beyond its first rare layer without pretending the limiting homogeneous tournament has captured exact finite A000568 arithmetic.
