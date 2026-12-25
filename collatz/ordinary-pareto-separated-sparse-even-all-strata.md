# Ordinary Collatz: separated sparse-even prefixes survive the entire pure Pareto frontier

2026-12-25. Generalizes the [exact two/three-even Pareto strata](https://github.com/eliottcassidy2000/each-problem/commit/12513ed0fe40785792b0b5fe8b81e95e7d2c6ad4) to every even-count stratum. It supplies an unconditional lower bound on the growth of the pure inverse-dominance frontier, not an estimate of actual nonconvergent seeds. In particular it sharpens the [unchanged-context price](https://github.com/eliottcassidy2000/each-problem/commit/28fe14d2a4e54908a343736fd9aca9c50d9b515f) obstruction: any fixed finite local rewrite library, when lifted only through the unchanged preceding prefix, can address at most a vanishing fraction of this frontier.

## 1. Main theorem

For e>=1 let gamma=log_3 6, B_e=ceil(4e*gamma^(2e)), and L_e=ceil(gamma*B_e)+4e+1. In a word of length h with k=h-e odds and e evens, write c_1<...<c_e for the numbers of odd letters after the even letters, in reverse chronological order. Assume

    c_(i+1)-c_i > B_e   for i=1,...,e-1,
    k-c_e >= L_e.

Equivalently every internal odd run between consecutive evens exceeds B_e, and the initial odd run has length at least L_e. No restriction on the final odd run is needed.

Then that word is itself a pure Pareto survivor: it has NO strictly smaller inverse slope from a competitor with no more odds and the same compatible target residue, and it has no distinct equal-slope competitor in its cylinder. The claim is at every length h, regardless of the large constants in the gap condition. A pure Pareto survivor need not be a least-counterexample itinerary or even a physically height-ascending word for all small lifts, and mixed-extra-odd or other certificates may remove it.

## 2. The shifted target is a short signed 3-adic sum

For the shifted site x+1, an odd shortcut multiplies by 3/2 and an even shortcut maps U to (U+1)/2. The shifted terminal residue modulo 3^k is

    R_W = sum_(i=1)^e 3^(c_i)/2^(c_i+i),

where the even index i counts even steps backwards from the end. This is valid even when neighboring evens have zero odd gap; in the separated word they do not.

A proposed strict rival of j=k-d odds and f evens, j<=k, satisfies smaller inverse slope iff

    e-f > d(log_2 3-1).

Thus f<e and 0<=d<2e. It is legal on the whole original terminal cylinder iff R_W=R_V mod3^j. The equal-slope case necessarily has j=k and f=e. So in either case we compare two sums with at most 2e total terms (sign + for W and - for V), and seek congruence modulo 3^j with j>=k-2e. It is essential that the odds count is named; this step does not allow the rival to have additional odds.

## 3. Valuation clusters

Sort the exponents of all the terms in R_W-R_V, retaining repetitions and signs. In a cluster starting at exponent A and having span w (largest exponent A+w), clear the denominator of that cluster after factoring out 3^A. A common power-of-two denominator is 2^(A+w+e), because each term denominator is 2^(c+i), c<=A+w and i<=e. The resulting signed integer numerator has absolute value at most

    2e *6^w*2^e.

Indeed each term has absolute numerator at most 3^w*2^(w+e). Consequently if the cluster sum is not zero its 3-adic valuation is at most

    A + gamma*w+2e,       gamma=log_3 6,

since 2e*2^e<=3^(2e) for e>=1. The denominator is a unit at 3. This bound holds even if some terms cancel, provided the cluster sum is not exactly zero.

Greedily form clusters from the least remaining exponent: start with span zero, and append the next exponent if it is <=A+gamma*w+2e, updating the span. Otherwise close the current cluster and start the next. Within each cluster, after each extension the span is at most gamma*w+2e. There are at most 2e-1 extensions, so the final span is bounded by

    2e*(gamma^(2e-1)-1)/(gamma-1) < B_e.

If a cluster sum is nonzero, the next cluster begins above its valuation, and subsequent terms cannot cancel that leading 3-adic valuation.

Now every target cluster (one containing a term of W) contains EXACTLY one W term, by the separation condition. Such a cluster starts at A<=c_e<=k-L_e. If it is nonzero, its valuation obeys

    v_3 <= A+gamma*B_e+2e <= k-2e-1 < j.

Indeed the chosen L_e leaves this margin. More generally any nonzero cluster occurring BEFORE the last target cluster also has valuation <j: if it is not itself a target cluster, its valuation is below the starting exponent of its next cluster, and that exponent is no greater than the last target exponent. Thus if the full difference were divisible by 3^j, each target cluster would have to vanish exactly. Otherwise the earliest nonzero cluster through the last target gives an uncancelable contribution of valuation <j.

A target cluster containing just its single W term cannot vanish. So every one of the e different target clusters needs a rival term. This rules out all f<e strict competitors. For f=e, there is exactly one rival term in every target cluster and none left over. Exact cancellation implies equality of the individual fractions 3^c/2^(c+i) and 3^d/2^(d+r), hence c=d and i=r by distinct prime valuations. Since k is fixed in this equal-slope case, all odd runs and even positions coincide. There is no distinct equal-slope rival. This proves the theorem.

## 4. Consequences for frontier growth

Let N(h) be the total pure Pareto frontier size, and N_e(h) its size at exactly e even letters. The theorem counts weak compositions of k=h-e into e+1 odd runs, with initial run >=L_e and all e-1 internal runs >=B_e+1. Define

    Q_e=L_e+(e-1)(B_e+1).

When h>=Q_e+e we obtain the exact lower bound

    N_e(h) >= binom(h-Q_e,e).

The trivial upper bound is binom(h,e). Consequently for every fixed positive e,

    N_e(h) = binom(h,e) - O_e(h^(e-1)).

In particular asymptotically almost every placement of a fixed number of even steps survives the pure Pareto sieve. This includes arbitrarily large fixed e, not just the explicit two- and three-even classifications.

There is a useful uniform consequence. Q_e=O(e²*gamma^(2e)); choose for sufficiently large h

    e = floor((log h-4 log log h)/(2 log gamma)).

Then Q_e=O(h/(log h)^2) and e Q_e / h=o(1). The binomial lower bound differs from binom(h,e) by a factor 1-o(1). Hence

    log N(h) >= (log h)^2/(2 log gamma)
                   - O(log h * log log h).
    1/(2 log gamma) = 1.021... .

The frontier grows at least superpolynomially; this does NOT establish an exponential growth rate or a subexponential upper bound. N(h)/2^h may still be very small, and we have not claimed which of these prefixes survive mixed ternary lifts or other smaller-seed tests. Every finite word is legal on one positive residue progression; that elementary fact does not assert an infinite positive path with these odd/even patterns.

Combined with the prior unchanged-context theorem, for any fixed finite bank of strict-slope local affine rewrite rules the number of eligible pure contexts at depth h is O(h), and equal-slope rewrites of bounded length eventually cannot lift through the unchanged preceding context. Therefore the fraction of the TRUE pure bank that such a library can even address is at most

    O(h) * exp[-(log h)^2/(2 log gamma)+O(log h log log h)] = o(1).

This strengthens the earlier conditional obstruction by supplying an unconditional growth lower bound for the denominator. It does not exclude changing the preceding word, enlarging the rule library with depth, or using additional physical source information.

## 5. A finite separation checker

The proof is arithmetic and does not require large finite enumerations. One may check the combinatorial grouping in small examples using exact rational arithmetic: for any word generate the list of (c,i) by reading letters backwards, form the combined signed terms, greedily group using the integer-safe stronger rule next <= A+2w+2e (since gamma<2), and for each cluster compare the exact numerator above. The published theorem uses the tighter gamma only for the asymptotic coefficient. For the e=2,3 small minimal-gap cases not covered by these large uniform sufficient gaps, the previous exact classifications remain sharper.

## Archive connections

- [Burnside partition pruning](https://github.com/eliottcassidy2000/math/commit/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0): exact structural pruning must keep the carrier's surviving terms; here generic sparse-even terms each require one rival, so a purported smaller carrier cannot match.
- [Ferromagnetic covariance versus entropy compression](https://github.com/eliottcassidy2000/math/commit/13adfaa5b2a2accd3f619c358dbebc523de5e0b9): the spacing structure, not the scalar tape entropy, rules out smaller representations of this named residue.
- [Structured hard-core census](https://github.com/eliottcassidy2000/math/commit/6d74612bb3917b493d80828610d30f0b2fa01d93): a finite easy/saturated distinction is analogous to the gap-separated generic stratum versus the clustered exceptional one. No unrelated extremality claim is imported.
- The [two-sided ordinary root splice](https://github.com/eliottcassidy2000/each-problem/commit/001f7460d88c18c54733cd8beb432e0beb60f390) can still supply new evolving companion paths; this result only shows why a fixed finite unchanged-context library cannot cover the growing canonical bank.

Ordinary Collatz remains open; this is a sparse arithmetic frontier theorem.
