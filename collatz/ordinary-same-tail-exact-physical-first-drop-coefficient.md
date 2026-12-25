# Ordinary Collatz: exact same-tail join deficit at the actual first-drop clock

2026-12-25 UTC. Transfers the [sharp formal phase minimum theorem](https://github.com/eliottcassidy2000/math/commit/4e7b5d5441bf05361ceb6c41c5802068a15ec221) and [growing-denominator transition](https://github.com/eliottcassidy2000/each-problem/commit/2438e3c4d1fbd7515bf733d1b5fce39a232b3e5f) through the [exact same-tail physical compiler](https://github.com/eliottcassidy2000/each-problem/commit/168b14b103a44e46b59f39728097b78167bf9690). It sharpens the conservative deterministic deadline to the true first-direct-drop deadline in conditional natural density. It uses the stated phase theorems (which themselves use the pinned Plasma lemma and the specified stopped ordered-path result), not universal integer Collatz convergence.

Let

    lambda=log(3/2),   mu=log 2-(log 3)/2,
    kappa=lambda/mu=2.818841679306... .

For a long initial odd run a and a FIXED named following tail W beginning E, put t=|W|, T=ord_(2^t)(3) (T=1 at denominator 2). Consider all smaller same-tail roots m_s=(n+1)/2^s-1 for positive multiples s of T with s<a. The conditional fraction of the integer root rail having NO adjusted join to any of them strictly before its first direct descent satisfies

    failure ~ (2/sqrt(pi*kappa)) T/sqrt(a).

The coefficient 2/sqrt(pi*kappa)=0.6720780585...; for the EOE rail (T=2) it is 1.3441561171... on the 1/sqrt(a) scale. This is the actual height-marked conditional density, not an unconditional divergent-set estimate and not a statement about every individual integer.

## 1. The first-drop clock concentrates

The named root rail is n=2^a u-1 with u odd and one u residue modulo 2^t fixed by W. Its shifted action after W is

    x=r+3^(a+k)u/2^t,    r=D/2^t-1,

where k is W's odd count and D its shifted intercept. The remaining free bits of u give a fair central parity tape. For the next j shortcuts, the logarithm of the root multiplier is exactly

    S_j=a lambda + log(3^k/2^t)
                      + J_j log3-j log2.

Here J_j is Bin(j,1/2) on the fair prefix, and the centered count walk has independent increments along this single track. Mean S_j=a lambda+O(t)-mu*j. Correlations with the companion tracks are irrelevant to this height estimate; in particular do NOT condition the fair walk on a successful or unsuccessful join.

Allow t=O(log a) (fixed t is a special case). For large a the initial O^a W prefix cannot have multiplier <1, as even the worst multiplier (3/2)^a 2^-t tends to infinity. Set

    H_- = floor(kappa*a-a^(2/3)),
    H_+ = ceil(kappa*a+a^(2/3)).

A union bound over j<=H_- with Hoeffding, or a maximal martingale bound for the centered count, shows probability exp(-c a^(1/3)) up to a polynomial factor that any multiplier becomes <1 through H_-. Indeed the smallest mean margin on those times is mu*a^(2/3)-O(log a). At H_+ the mean is negative by that same margin; the chance that the multiplier is still >=1 there is exponentially small on the a^(1/3) scale. Thus the first multiplier drop lies between these two times with probability 1-O(exp(-c' a^(1/3))).

For ACTUAL integer direct descent, the same estimates hold as conditional natural density for each a and W. On every fixed finite parity word the actual forward state is an increasing affine function of the initial n with that multiplier and a nonnegative intercept. A multiplier >=1 prevents descent for every positive input. A multiplier <1 implies descent for all sufficiently large positive lifts of that dyadic address. There are finitely many words through H_+, so all exceptions to the latter implication have zero natural density, without any uniform assertion over tiny lifts. The same observation applies to all earlier words. This is why replacing the true clock by its multiplier counterpart here is legitimate in density but not at each fixed integer.

## 2. No loss from the finite initial-run budget

By the exact same-tail compiler, the formal companion bank at r at horizon H equals the actual smaller-root bank when the excess odd count s is an allowed positive multiple of T and s<a. Previously we imposed H<a to guarantee this condition automatically. At H_± approximately 2.82a that is no longer true, but the excluded high slots are exponentially rare.

For every formal companion slot s positive divisible by T, the affine relation from the central free state is Y_s=r+3^(-s)(X-r). This is an invertible affine map of Z_2 (the order condition makes its intercept integral in Z_2), whether or not the corresponding positive smaller root is defined for the initial run. Both formal companion and central parity words have Bin(H,1/2) odd counts. An adjusted coalescence at slot s requires their raw count difference to equal s. By two marginal Hoeffding bounds,

    P(slot s matches by H) <= 2 exp(-s²/(2H)).

No independence of the tracks is used. Sum over s>=a, with s<=H (larger is impossible from the count range). At H=Theta(a) this is at most 2H exp(-c a). So removing all the ineligible s>=a from the formal bank changes its miss probability by exponentially little. The remaining s<a have an actual positive smaller source m_s=(n+1)/2^s-1 and physically legal words, exactly as proved in the same-tail equivalence. Matching is absorbing for each named companion, so existence of a hit by H is the same predicate as matching at H.

## 3. Sandwich the literal height-safe miss probability

Let F_a be the conditional natural-density probability of no adjusted same-tail join STRICTLY before the first direct drop. It has a well-defined density: take finite join and direct-drop horizons, and use the central fair walk's negative log drift to make the proportion not yet having a slope drop at a large horizon tend to zero. The finite word descent predicates differ from slope predicates at only finitely many lifts. The case of no direct drop ever has zero conditional density; no individual exception is ruled out.

On the overwhelmingly probable event that central direct descent first occurs after H_- and no later than H_+, a miss before actual drop is sandwiched between the miss events at H_+ and H_-. In particular, with M_H(r) the formal maximum-odd endpoint-minimum fraction,

    M_(H_+)(r)-O(exp(-c a^(1/3)))
      <= F_a <=
    M_(H_-)(r)+O(exp(-c a^(1/3))).

Adjust the exponential constant to absorb the finite-factor Hoeffding bound and Section 2's exponentially small truncation error. This sandwich uses only inclusion of events and an unconditional height deviation error, NOT the distribution of join duration conditioned on coalescence.

For fixed W, the bound |r| is fixed, T is fixed, H_±~kappa*a, and Ramanujan's cited rare-fiber theorem gives

    M_(H_±)(r) ~ (2/sqrt(pi)) T / sqrt(H_±).

Hence F_a has the announced exact coefficient. More generally the same asymptotic is uniform on varying named tails with bounded |r|, t=O(log a), and T=o(sqrt a), using the uniform fixed-phase theorem. If only a uniform order bound is available, the earlier Theta(min(1,T/sqrt a)) transfer still applies.

## 4. Gaussian crossover at physical first descent

For varying named W with t=O(log a) and T/sqrt a -> b in (0,infinity), log(2+|r|)=O(t+1)=O(log a) by the shifted intercept estimate. The cited growing-denominator transition therefore yields

    M_(H_±)(r) -> erf(b/sqrt(kappa)).

The same sandwich gives the actual height-safe miss limit

    F_a -> erf(b/sqrt(kappa)).

If T/sqrt a -> infinity with t=O(log a), sum the count-deviation bound over all potential slots s=jT<=H_+. The sum 2 sum_(j>=1) exp(-j² T²/(2H_+)) tends to zero; hence virtually no eligible same-tail joins occur before first drop and F_a->1. In the subdiffusive case without a bound on |r|, the previously proven uniform upper misses still vanish for T=o(sqrt a), but the exact coefficient from the rare-fiber theorem should not be asserted without its hypotheses.

Thus the transition from a near-full smaller-root bank to an ineffective one occurs at a literal tail order T of size sqrt(a), with the physical first-drop clock multiplying that transition scale by sqrt(kappa). This identifies a finer threshold than the conservative all-tape safe deadline.

For a fixed W the total natural-density mass of height-safe misses in the same named rail with a>=A is asymptotic to

    2^(1-A-t) * (2T/sqrt(pi*kappa*A)).

Indeed each a-guard has density 2^(-a-t) and the slowly changing square-root factor can be summed against the geometric weights. This is an aggregate of disjoint initial odd-run guards for one fixed tail, not a lower bound on any nonconvergent set. Earlier direct root certificates or rivals outside this same-tail bank may eliminate the residual.

## Archive and peer links

- [Grid-symmetry tile pairing](https://github.com/eliottcassidy2000/math/commit/ce4bc445bf091913eb9c1f73918a34b34365313e): the named dyadic address determines an entire paired fiber, not merely a matching histogram.
- [Apex-lift certificate sheaf](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-931-from-opus-2026-06-02-codex-s579-apex-lift-certific.md): the two deterministic safe clocks give explicit comparison certificates and the residual is charged separately, rather than identified with the average.
- [Master fiber quartic and sporadic-vs-family distinction](https://github.com/eliottcassidy2000/math/commit/24d8faf1fd20494b0f9497026b0b4017c636d807): the exact formal fiber determines the event; passing to physical families requires the extra lift and height conditions.
- [Lagrange's quarter-seed height-loss tail](https://github.com/eliottcassidy2000/each-problem/commit/8a2ede40ed2737207c3c621f6c83c72f9e9ba70e) prices one named companion; the present result concerns the entire same-tail minimum bank and gives its actual-clock coefficient via the newer uniform rare-fiber theorem.

Ordinary Collatz remains open. No finite or asymptotic density statement above asserts convergence for every integer.
