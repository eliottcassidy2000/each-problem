# Exact finite-horizon adaptive-star Bellman state and optimal three-star policy

2026-12-30. Extend the [optimal two-star terminal theorem](https://github.com/eliottcassidy2000/each-problem/commit/7d112f4cc53ed9a4725c1595019eed30652b6019) and [iterated verification-pair lower bound](https://github.com/eliottcassidy2000/each-problem/commit/c4bf0d0e765a58e783f385d422fea147804b41b1). The experiment distinguishes a uniform independent tournament from one uniformly planted cyclic three-vertex module; subsequently this determines the leading normalized Burnside defect. Fix h adaptive full stars after r−h fixed stars, with final critical parameter λ>0 as in the earlier proofs. All statements take N→∞ at fixed h and λ.

## General finite-horizon exact Bellman problem

The candidate triples at the initial stage are pairwise disjoint with probability 1−o(1) in either law; under the null their number C tends to Pois(4^h λ). Initial likelihood per candidate is 1/(4^h λ). Retain two counts: u untouched surviving candidate triples, p partially exposed surviving triples with exactly one member queried. When t stars remain, normalized null likelihood is
    (u+p/2)/(4^t λ).
The weight one-half is physical: a targeted first star checks only the two opposite internal arcs, with probability 1/2 under null, instead of checking three equal external arc bits, probability 1/4. Thereafter an untouched or a singly exposed candidate survives an external star with probability 1/4. Its independent new requirements are on distinct arcs to the remaining vertices. A second member queried of a partial candidate verifies with probability exponentially small under null: its full outside row must equal the previously recorded full row. At a fixed horizon the total number of candidates is tight, hence tests at disjoint surviving candidates use disjoint fresh bits for a queried star; the constant many previously queried rows only define the marks. A query to a vertex that is not in any live candidate is a generic external star, even if its own candidate died earlier. These descriptions hold conditionally on every prior complete transcript outside o(1) events; previously queried stars themselves give no gain.

Thus in the limiting null model the only different actions are:
- generic: u'~Bin(u,1/4), p'~Bin(p,1/4), independent;
- start a candidate (u>0): u'~Bin(u−1,1/4), p'~Bin(p,1/4)+Bern(1/2), independent;
- verify a partial candidate (p>0): u'~Bin(u,1/4), p'~Bin(p−1,1/4), independent. A null verification success is negligible; singular planted mass is accounted for by the negative-part identity for TV.

All counts decrease or maintain total; the normalized scale changes with t. Let V_0(u,p)=(1−(u+p/2)/λ)_+. For every t≥1 define V_t(u,p) as the maximum of E V_(t−1)(u',p') across the available actions above. The optimal full-star critical-window TV, conditional on an initial fixed r−h-star prefix and h adaptive stars, is precisely
    E V_h(C,0), C~Pois(4^h λ).
Proof: posterior likelihood is the sum of individual candidate weights, and randomness not involving any surviving candidate does not change those weights. The conditional null transition kernel for each of the three actions depends only on the two counts; no additional identities from the observed arc transcript perturb the kernel. The optimal likelihood decision has TV equal to expectation of the negative part (also for the singular limit). Backward induction gives the Bellman equation; every abstract action is physically realizable on the high-probability disjoint candidate event. Poisson truncation (uniform for fixed h) justifies ignoring rare initial events and passing to the bounded payoff limit. This is a finite state exact decision algorithm for EVERY fixed terminal horizon, not arbitrary adaptive stars from the start and not arbitrary individual arc queries.

## Exactly three adaptive stars: two partials can be better than one verified pair

For any λ>0 define f(z)=(1−z/λ)_+. On the last star, verify a partial if p≥1, otherwise use a generic star. Indeed a generic action retains a possible positive partial weight that verification removes. When comparing verify to starting a new candidate, condition on all contributions except one untouched and one partial. Verification leaves X~Bern(1/4) with weight 1. Starting a new candidate leaves Y=(B_1+B_2)/2 with independent B_1~Bern(1/4),B_2~Bern(1/2). For any decreasing convex function φ (including the payoff after conditioning), Eφ(X)−Eφ(Y)=3φ(0)/8−φ(1/2)/2+φ(1)/8≥0, by monotonicity and midpoint convexity. For p=0, generic dominates starting a candidate by convex order (mean-matched 1 with prob 1/4 versus 1/2 with prob 1/2). This proves the last-step rule.

For two stars remaining and one partial, p=1, a generic followed by optimal last action and immediate verification followed by generic both leave Bin(u,1/16) units. However if u≥1, starting another candidate followed by the last-step rule leaves
    Bin(u−1,1/16) + (1/2)Bern(1/32).
Reason: the old partial and the new partial both survive the first test with probability (1/4)(1/2)=1/8; the final verification can remove only one, and the other survives with probability 1/4. If no or one partial survives, the final rule removes all partials. Independent thinning gives the other untouched contributions. This conditional likelihood is stochastically smaller than Bin(u,1/16), since the extra half-unit Bernoulli can be coupled below the extra full Bernoulli. Thus starting a second candidate is optimal in this state. With no partial, the existing two-star theorem removes one untouched candidate then thins all others; with u=0,p=1, verification is optimal.

At the initial state c candidate triples, h=3, compare starting a candidate now to a generic star now. Couple U~Bin((c−1)_+,1/4) for all others.
- Start now: one partial survives with probability 1/2. With two stars left, if U>0 and the partial lives start a second candidate; if no partial lives, use the optimal two-star verification pair on the U untouched candidates. If U=0 remove any partial. Thus the final null likelihood numerator is
      Z3 = Bin((U−1)_+,1/16) + (1/2) 1[U>0] Bern(1/64).
  The coin 1/64 combines probability 1/2 of the original partial surviving and the further 1/32 two-partial event.
- Generic now: U plus an independent Bern(1/4) from the distinguished candidate remain. Then the optimal two-star policy leaves
      Z2 = Bin((U−1)_+,1/16) + 1[U>0] Bern(1/64).
  When U=0 the final pair can always remove the sole surviving candidate. Otherwise the extra untouched coin survives first and subsequent two generic refinements with probability 1/64.

All displayed coins may be coupled independently of U and the common conditional binomial. Hence Z3≤Z2 pointwise, and the strict optimal three-star formula is
    TV_3(λ)=E[(1−Z3/λ)_+],
    C~Pois(64λ), U|C~Bin((C−1)_+,1/4).
Compared with the optimal two-reserved-star window (one additional preceding generic star), improvement is zero for λ≤1/2 and strictly positive for λ>1/2: conditioned on U>0 and the extra coin surviving, the half-unit and whole-unit negative parts coincide if λ≤1/2; for λ>1/2 the event that the common binomial is zero and the extra coin is one has positive probability and a strictly larger payoff. Thus partial candidates really can beat delete-and-thin pair verification at fixed horizon, but only on the larger critical-window side. We do not claim it beats the infinite fixed-reserve limit.

Direct independent floating-point probability DP checks for 11 threshold parameters λ∈{.1,.25,.49,.5,.51,.75,1,1.5,2,3,7} and c=0..30 (341 comparisons, tolerance 10^-9) agree with the formula. The proof is exact and not dependent on numerical checking.

## Archive lenses

- [Adaptive one-lie query gap](https://github.com/eliottcassidy2000/math/commit/b6317c02c4bf8627135e61a2ecbe9ebae5a83a37): optimal policy depends on the surviving marked partial hypotheses rather than merely the number of questions.
- [Joint-time Poisson thinning](https://github.com/eliottcassidy2000/math/commit/a941bed6e2b1a03c628bd205e8c64bbc892df219): successive masks share a named candidate count, not independent Poisson redraws.
- [Exact feedback regret](https://github.com/eliottcassidy2000/math/commit/5790ff0e55e60ade295cf0fcc72d76b38a96a): preserve the state before charging the next adaptive operation. The half-weight arises from physical internal-arc information.

Scope: fixed initial prefix, fixed finite adaptive full-star horizon; precise null limiting dynamic program and exact h=3 result. No optimal arbitrary growing-horizon or raw-edge adaptive query theorem, and no Chan–Pak conclusion.
