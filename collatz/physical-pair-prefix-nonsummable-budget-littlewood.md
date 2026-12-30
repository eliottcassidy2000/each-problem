# A physical two-prefix budget cannot be summable at the residue-sized horizon

The [log-log rail cutoff](https://github.com/eliottcassidy2000/each-problem/commit/ec8d7872f26b11129857becbb9dcf2ca3c9a1392) leaves named adjacent comparison pairs at 3^d q−1 and 3^(d+1)q−1 in each primitive q shell. It asks for enough actual finite-prefix joins, or common convergence-certified values, to pay the unresolved-pair upper budget. This note gives a rigorous obstruction to that particular certificate when the horizon is almost log₂-height. It uses only the d=0 pair and is complementary to the [sharp affine Haar coalescence result](https://github.com/eliottcassidy2000/each-problem/commit/86544d5839bd9cc239a3166715051a7f82f65d8c).

Let T(x)=x/2 for x even and T(x)=(3x+1)/2 for x odd. For each sufficiently large integer k set

    t = k − ceil(4 log₂(k+1)).

**Theorem.** There are Ω(2^k/√k) integers q in [2^k,2^(k+1)) with gcd(q,6)=1 for which:

* the two actual cross-arm prefixes (T^i(q−1))_(0≤i≤t) and (T^j(3q−1))_(0≤j≤t) have no common integer at any of their times, even unequal times;
* both prefixes stay above any fixed positive cutoff once k is sufficiently large.

Consequently the upper-budget procedure of charging every unresolved pair (with only a fixed numerical convergence-certified cutoff as the alternative test) at this horizon has shell charge Ω(k^−1/2) already at d=0 and cannot be summable. This is a lower bound on an intentionally coarse *upper* budget, not a lower bound on actual semantic bad births or a proof of divergence. It does not rule out longer horizons, an extra physical arm or a different owner certificate.

## Proof

For odd q, after one shortcut step the two starts are z,3z+1 with z=(q−1)/2. On the 2-adic Haar space, consider the relative affine form y=3^s x+e while s>0, starting at s=1,e=1. On any previously revealed x-parity cylinder, the current x is Haar: each map x→x/2 on even inputs or x→(3x+1)/2 on odd inputs is a bijection onto Z₂ preserving its conditional normalized Haar law. The current relative intercept is an integer until slope tie. Because 3^s is odd, if e is even both current inputs have the same parity, and s is unchanged. If e is odd they have opposite parity, and their odd-count difference (the slope exponent) changes by +1 or −1 with equal conditional probabilities according to the next fair x bit. Equivalently generate two independent infinite fair bit tapes in advance, one for same-parity steps and one for mismatch steps. The current intercept decides which tape supplies the next x bit before that bit is read, so this constructs the same fair parity history. The mismatch tape therefore supplies successive signs of a fair nearest-neighbor walk until its first visit to zero. If mismatch steps cease, the unused signs remain available in the tape; no earlier visit to zero is created.

Starting at level 1, a fair walk has probability Ω(t^−1/2) of avoiding zero for its first t steps: by reflection its exact probability is binom(t,floor(t/2))/2^t, whose lower bound follows from Stirling's formula. There are at most t mismatches by ordinary time t. Therefore the Haar fraction of odd q for which the two same-time affine slopes never tie by time t is at least a constant times t^−1/2. The first halving merely shifts the clock by one; the more conservative t mismatch bound is valid.

The two parity histories through t are constant on odd residue classes q mod 2^(t+1). This follows by affine induction for parity words of at most t steps (the odd slopes are units mod powers of two). Each selected class meets [2^k,2^(k+1)) in 2^k/2^(t+1)+O(1) integers; forbidding q=0 mod3 retains two-thirds of them up to an additional O(1) error since the common difference is coprime to3. Thus there are Ω(2^k/√k) slope-no-tie candidates after subtracting a total O(2^t) error.

Fix any one of those residue classes. For prescribed times i,j, the two states are affine functions of q of slopes

    3^{A_i}/2^i,   3^{B_j+1}/2^j,

where A_i,B_j are the respective odd input counts in the fixed histories. At different times i≠j these slopes cannot coincide by unique factorization of 2 and 3. At equal times i=j they cannot coincide by the no-slope-tie class condition (the initial slopes 1 and3 also differ). Hence their equality removes at most one real q, and in particular at most one integer q of the class. There are at most (t+1)^2 cross-arm comparisons. The total number of possible accidental equalities removed from the entire no-tie bank is at most

    O(2^t(t+1)^2) = O(2^k/k²),

which is o(2^k/√k) and cannot spoil the lower bound. This counting does not presume that accidental contacts never happen.

Every state in either prefix is positive and at least (2^k−1)/2^t because T(x)≥x/2. Since 2^(k−t)≥(k+1)^4, this bound tends to infinity. Thus neither prefix reaches any fixed previously verified numerical pool, and there are no named cross-arm contacts. These are genuinely unresolved pairs under the stated finite-prefix rule. Every such q contributes at least a constant times 1/2^k to the d=0 unresolved-pair upper ledger (its coefficient 2^−d is1 and q<2^(k+1)); this proves the nonsummable shell lower bound.

## Exact sanity replay and remaining scope

At the smaller horizon t=floor(k/2), direct physical replay gives the following candidate counts, using all odd q in the dyadic shell with q not divisible by3 and retaining only nonzero slope gap throughout:

|k|t|no-tie candidates|candidates with cross-arm intersection|
|---:|---:|---:|---:|
|12|6|554|0|
|16|8|8021|0|
|20|10|116054|0|

The zero accidental-hit counts in this finite replay are not used in the proof; the affine comparison error bound is what is uniform. At the theorem's almost-logarithmic horizon even a hypothetical oracle that checks every time pair (not merely simultaneous times) leaves the stated unresolved bank.

The conclusion is specific to charging all unresolved adjacent comparisons, not to the actual convergence-label mismatch event. The [physical harmonic record tariff](https://github.com/eliottcassidy2000/proven-conjectures/commit/41e623ef20ff36844c4168425df0d312bc7dfae0), an extra named arm, or adaptive later contacts may still correctly discharge much of it. The [same-clock four-apart examples](https://github.com/eliottcassidy2000/each-problem/commit/4ce9efee9fddb06f5926e1d6bae3e1c43f69875a) illustrate why keeping actual meeting heights and source semantics is important; that is a different obstruction. No deterministic Collatz conclusion follows from the Haar mismatch calculation or from this physical finite-prefix lower bound.