# Actual consecutive-prime packets: exact rank-to-rarity transfer

Follow-up to the [uncapped fixed-depth flat-packet theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798491980704059), extending [the archived growing capped-shape sieve](https://github.com/eliottcassidy2000/math/blob/8b67220d93c0108dc37ed6ab01e854f5b4a9a393/research/ramanujan_gilbreath_long_early_flat_prime_packets_large_sieve.md). The rank formulation handles equality of selected, nonadjacent folded entries and arbitrary finite palette patterns, not just a completely flat row.

**Theorem.** Fix n>=2. Let C be a finite union of rational linear subspaces of R^n, each dimension at most d<=n−1. Among actual consecutive-prime starts in [X,2X], count packets of n positive half-gaps with gap vector in C. The count is
[
O_C\bigl(X/(\log X)^{(n+1)/(d+1)}\bigr).
]
There is no gap cap or log-log loss. In particular the proportion among prime starts tends to zero. Any subspace forcing a zero adjacent gap has no physical packet and can be removed.

Proof. Large-gap starts with some half-gap >H contribute O_n(X/H): sum actual consecutive gaps over the slightly extended interval (PNT suffices for the fixed number of extra endpoint primes), and observe that each gap can appear in only n packets. On each rational subspace, choose d'<=d coordinate projections providing an injective linear chart; its integer physical points with all gaps<=H are parameterized by d' integers in [1,H], with every gap a fixed rational linear function. Clear a fixed denominator. The n+1 prime offsets are fixed linear functions in these coordinates, and all pair differences Δ_j are nonzero on physical points.

For each fixed packet use the fixed-size prime tuple upper bound from the same [Montgomery–Vaughan large sieve used in the original theorem](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf#page=2). With s=n+1 and p>2s, it bounds translates by
[
\ll_s X/(\log X)^s\;\prod_j\prod_{p\mid \Delta_j}(1+C_s/p).
]
The finite denominator primes can be absorbed into the constant. For completeness, the squarefree large-sieve sum restricted to p<=X^(1/(32s)) retains at least half its full Euler-product weight by Markov on log d; collision defect s−ν(p) is bounded by the number of offset pairs congruent mod p. This gives the stated product bound uniformly in the finite packet for H polylogarithmic.

Average the collision weight over the d' free coordinates, restricting to nonzero physical differences. By Hölder it is enough to average a fixed power of each factor for one nonzero linear form. Its weight is bounded by the divisor expansion Σ_(q|Δ, q squarefree) A^ω(q)/q for a fixed A. Clear the denominator and select a nonzero integer coefficient a of the form. For q<=O(H), fixing all other coordinates leaves O(H gcd(a,q)/q+1) solutions in the selected variable. The complete sum is therefore
[
O(H^{d'})\sum_q A^{\omega(q)}\gcd(a,q)/q^2
+O(H^{d'-1})\sum_{q\le O(H)} A^{\omega(q)}/q
=O(H^{d'}).
]
The first sum converges (a is fixed); the second is polylogarithmic and absorbed by H. Subspaces with d'=0 contain only the zero vector, and are irrelevant. Thus the capped count is O_C(X H^d/(log X)^s). Balance with the discarded mass at H=(log X)^(s/(d+1)), proving the result.

**Fold-palette corollary.** Fix depth r and require that the resulting row D^r (of length n−r) has at most k distinct values, with k<n−r. The count of consecutive-prime starts satisfies
[
O_{n,r,k}(X/(\log X)^{(n+1)/(r+k+1)}).
]
For every possible sign chamber of the absolute-value folds, the map from gap vector to its first r gaps and full rth row is an invertible triangular linear chart: reconstruct successive gaps using the named signs and previous entries. A selected palette partition into at most k classes gives k value coordinates, and hence a rational subspace of dimension at most r+k. There are only finitely many sign chambers and palette assignments. Apply the theorem. More generally, m independent homogeneous linear relations among entries at one fixed depth constrain the dimension to at most n−m in each chart, giving exponent (n+1)/(n−m+1). This includes one specified equal-entry comparison without requiring every other cell to be flat.

The theorem does not assert rarity of a full-dimensional inequality family, and does not itself constrain the moving data feeding the prime-2 Gilbreath wall; a strict comparison sign or a height failure can be open inside a chamber and need not reduce rank. It is a genuine arithmetic rarity theorem for literal consecutive primes, not a proof of the infinite conjecture.

Three lenses: [inverse fold register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-staircase-address-survival.md), [cap-three pulse delay](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-cap-three-single-contact-dyadic-delay.md), [depth-two cap frontier](https://github.com/eliottcassidy2000/math/blob/558c40d2c60df108fa7c3bad6eeeb692cf70f9dd/research/gilbreath_depth_two_unit_toll_all_prime_cap_frontier_20261214.md).
