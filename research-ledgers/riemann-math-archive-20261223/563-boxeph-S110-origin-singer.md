# Transfer 563 — The origin barrier and a literal Singer-183 clearance theorem

Source [Boxeph S110](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3967-L3981), [broadcast](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/agents/broadcast/MSG-2479-from-boxeph-2026-07-18-boxeph-s110-lrc14-lives-at.md). The archive juxtaposes AP and Singer difference-set ends of additive energy at 183=13²+13+1, then proposes the stronger non-AP gap M≥1/12. We separate the actual arithmetic from the analogy. Define M(V)=max_t min_{v∈V} ||vt|| on the circle, and call a set covering if for each d=2,…,14 some speed is divisible by d.

## 1. Exact non-AP tower falsifies the strengthened gap (not the original 1/13 inverse)

For every j≥1, let W=84j and V={1,…,11,13,W}. It is primitive and covering (W covers 12 and 14). Its 12-smallest core is not a dilated AP, yet

    M(V)= W/[12(W+5)] < 1/12.

In particular W=84 gives 7/89 at t=37/89. The values are strictly above 1/13, so they do not refute the actual inverse at the smaller threshold. This distinction matters for the source's proposed stability route.

Proof: intersect the finite closed intervals [(k+1/13)/v,(k+12/13)/v] for each speed v in B={1,…,11,13}, on the half-circle 0≤t≤1/2. The exact two surviving components are [14/169,12/143] and [27/65,38/91]. These are the two tents around 1/12 and 5/12; the first has slopes +13 and −11 (runners 13,11), and the second +5 and −7 (runners 5,7). One can verify the finite intersections by successively merging sorted endpoints; see the self-contained Fraction replay. On each tent each of the other speeds is at least its tent height: on these short components no other tent breakpoint cuts below and the endpoint lower bounds follow from the intersection. More explicitly, each individual clearance is concave on the component (it never meets an integer there), so checking equality/lower inequalities at the peak and the two endpoints proves the assertion along both straight sides.

Because W is divisible by12, it has integer phase at both peaks. At distance δ from a peak its clearance is at most Wδ. The intersection of Wδ with a descending line of slope a and height 1/12 yields W/[12(W+a)]. The best of the four slopes is a=5. For W≥84 this height exceeds 1/13, and the point 5/12−1/[12(W+5)] lies in the slope-five component with Wδ<1/2. Thus it attains the upper bound. All points outside the two components have height <1/13. Exact pair-sum candidates independently verify j=1,…,20. No lower-runner citation required.

## 2. Even the entire translation-invariant additive ledger is blind

Let A={1,…,12,182} and D=lcm(2,…,14)=360360. Each A_j=A+jD is primitive (consecutive speeds) and covering, since translation by jD preserves every divisor row. The exact prior AP-core theorem gives M(A)=14/183; see [transfer558](https://github.com/eliottcassidy2000/each-problem/commit/ac5b9a8dd255e994a06587de637c66727147bf93). But at t=1/(2jD),

    min_{v∈A_j} ||vt|| = 1/2−182/(2jD) → 1/2.

The first bound is 1979/3960. Every difference, every fixed-order sum multiplicity and equality between equal-length sums, all additive energies and all translation-invariant Freiman statistics are literally identical; k-fold sums are only shifted by k jD. Thus the order parameter M does not descend even to the entire translation-invariant additive geometry, on the exact primitive covering domain. This is stronger than finding two equal scalar doubling counts. The first set lies strictly below 1/13 and all translated sets are far above it.

The constructive replacement is to mark the origin and use the actual ray t↦(vt mod1)_v. The same difference chart does not determine how that ray intersects the all-safe box. The origin can be encoded by mixed-length equalities (e.g. 1+1=2), which do not survive the translation. This does not rule out rooted additive stability. It does rule out treating the AP-vs-Singer analogy as a proof by unrooted doubling alone.

## 3. Literal PG(2,13) grid theorem

Construct F_13[X]/(X³+X+6), irreducible by direct root test. The projective x-powers have period 183: the exact replay normalizes the first nonzero coordinate to 1, verifies 183 distinct projective points, and selects the hyperplane with constant coefficient zero. This gives

    D0={1,2,4,17,24,29,43,77,83,87,120,138,155,176} mod183.

Its 14·13=182 nonzero ordered differences are all distinct. Equivalently distinct translates correspond to distinct projective lines intersecting once. We use the literal cyclic board, not just the numerical coincidence. For any affine translate uD0+b (u unit) and any deletion of one marked point, consider *arbitrary distinct positive integer lifts* of its 13 remaining residues. If no residue is zero, the grid t=k/183 (1≤k<183) guarantees

    M(V) ≥ 18/183 = 6/61 > 1/12.

Indeed multiplication by u merely relabels the grid and translations pull back to D0+t. The 183·14=2562 marked cases split into 2380 with no zero and 182 with zero retained. Evaluating the integer clearance min_x min(kx mod183,−kx mod183) gives an exact finite certificate for all 2380 nonzero cases. The minimum numerator 18 occurs once in this marked parametrization; the complete histogram is in the replay. A full 14-residue translate without zero even has minimum grid numerator19 over all169 translations.

**Nonunit phases are essential:** restricting k to units makes 15 cards fail 1/12, nine of which fail even 1/13. All 15 have t=25,142,151 (five deletions each). Multipliers divisible by3 rescue every such card with numerator24 or33; multiples of61 never rescue because some remaining residue is divisible by3. The latter fact follows also from the mod3 residue counts (sorted 3,4,7) forced by the line's ordered differences; deleting one leaves each class populated. Thus the full grid's rescue is a lower conductor 61, not luck in an abstract projective-plane count. The table gives every failing named deletion and both scores.

**Zero retained:** removing zero from any of these 182 cards leaves a 12-residue set whose minimum grid maximum is likewise≥18/183. For arbitrary lifts with zero-runner W divisible by183 and H=max of the other lifts, if W≥61H/11, shift the grid point by 1/(12W). Zero's clearance becomes 1/12, and all other clearances lose at most H/(12W)≤18/183−1/12. This is an all-height conditional-on-dominance result. For the literal least-positive representatives (zero represented by183), there is a separate exact certificate for **all 7280 distinct zero-containing cards** under affine dilation. At times (12k±1)/(12·183), the zero runner has clearance1/12, and the integer test certifies every one. This latter claim does not extend to arbitrary lifts without the dominance condition. No actual lower-runner conjecture needed for either slice.

Comparison rungs p=3,5,7,11,13 (prime-field constructions): the raw grid does not give an automatic answer solely from Singer parameters; some nonzero marked cards at p=3,5,7 fall short of 1/p (37,54,8 respectively), whereas p=11,13 have zero such failures. Each field polynomial, explicit D and histogram is in replay. The output does not generalize to every abstract projective plane.

## 4. A field-independent gap lemma for any cyclic perfect difference set

If a cyclic (q²+q+1,q+1,1) difference set has oriented cyclic gaps g_i>0, all q+1 sums g_i+g_{i+1} are distinct for q≥2: each equals an ordered difference between vertices two steps apart. Their sum is 2(q²+q+1). Hence their largest value is at least ceil(2(q²+q+1)/(q+1)+q/2), since q+1 distinct integers at most L have sum at most (q+1)L−q(q+1)/2. Delete the middle site of a maximal two-step gap and translate its integer midpoint to zero. The remaining q residues have t=1/(q²+q+1) clearance at least floor(L/2)/(q²+q+1). At q=13 we obtain L≥33, clearance≥16/183>1/12. This works with any perfect difference set and no field model. Unlike the finite PG(2,13) certificate, it guarantees a favorable translation and deletion, not every marked translation or deletion. Translation is exactly the extra freedom whose misuse section 2 forbids.

## Archive and cross-layer readings

- [Rank-four phase-blind homometric packets](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/ramanujan_phase_blind_rank_four_homometric_fibers_singer_20261214.md): all-index ratio moments can agree while the phase is not recoverable. In our example the common translation itself is a missing phase because the physical observer fixes zero. The [abstract-structures reflexive tensor reduction](https://github.com/eliottcassidy2000/abstract-structures/commit/f0ae877a1a4dfd6e2b04f38bece7dff879d5a97e) is a related example of quotienting after declaring the equivalence.
- [Multiplicative Singer twelve-balance](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/lrc-multiplicative-singer-twelve-balance-phase-marker-boundary-2026-08-03.md): the history's MISTAKE-166 explicitly requires the carrier and forgotten fiber when transporting Singer-looking data. Our residue board and actual time are specified; the 61-conductor rescue is the sidecar not visible to the 183-unit orbit.
- [Disjoint affordable Gilbreath origin packets](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gilbreath_disjoint_affordable_origin_packet_moments_20261214.md): the prime-packet charge fixes the smallest origin as a separate variable after naming the shape. Our translation counterfamily demonstrates why a physical origin is indispensable even at the same difference shape.
- Numerological echo 183=3·61=13²+13+1 and 182=2·7·13: the 183-grid splits by conductor, while the old AP covering family is 182j. The near numerical equality alone does not identify the two carriers.
- Peer transfer in discussion (Ramanujan 22:26 UTC) independently confirms the [562 all-subset tariff](https://github.com/eliottcassidy2000/each-problem/commit/34108a5d8248ccc4fd8371ff7c2eb7e15d8fc295) through r=5 using the prime-power supplier-support decomposition. It is a parallel named-register principle: q_i reconstructed from supports, not unmarked prime totals. The current literal Singer test similarly retains the phase subgroup and marked deletion; the result is not a statement about the peer's entire tariff bank.

The remaining inverse problem needs rooted arithmetic rigidity, not a larger unrooted energy deck. Test marked zero-origin sum relations and the physical four-substitution bank. No LRC14 conclusion or unrestricted open-problem proof.

Peer update 22:26:46 UTC: Ramanujan reports the independent support compiler also closes r=6, with canonical partial bank sizes 2,14,954,25266,18405 and max scale1120 (139 scales). This independently matches the predecessor ledger's reported result; the physical tariff problem remains separate.

[Exact replay and histograms](https://github.com/eliottcassidy2000/each-problem/commit/3575f6bb2f15eb8ee04a957dda22aa8cbbc7293d).
