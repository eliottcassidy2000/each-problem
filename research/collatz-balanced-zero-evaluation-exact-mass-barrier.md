# Exact balanced mass barriers on the zero-evaluation line of the binary macro grammar

Fix coprime integers P>Q≥2 and the binary macro law QN_(i+1)=PN_i+s_i, s_i∈{0,1}. This isolates the formal zero-evaluation line C(P/Q)=0 in the pinned [Plasma L9959 argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/burst_compression/L9959_bounded_run_macro_sourceful_prices/_proof.md), complementing the [peer's all-relations theorem at mass below Q](https://github.com/eliottcassidy2000/each-problem/commit/3dbc5dba25e96944b9b2157a1f4eabca81aac0bc). All statements here concern polynomial coefficient budgets in this restricted model.

For a nonzero integer polynomial C with C(P/Q)=0 and a zero of order at least m≥1 at z=1, each sign mass is at least

    mP+Q.

This is sharp for m=1 and m=2, even if the actual height relation and the signed digit relation are required to vanish through *every* start of a prescribed finite window. For m=1 the exact threshold is P+Q (17 for GE3, 4235 for GE11); for m=2 it is 2P+Q (26 and 6422). This does not extend the peer's theorem for arbitrary C outside the formal zero-evaluation line, nor give a finite-height exclusion for a native Collatz orbit.

## Coefficient lower bound

Gauss's lemma gives C(z)=(Qz−P)B(z) with B integral; since P≠Q, B retains the zero of order m at 1. The zero at 1 makes C balanced. The positive and negative parts of B, interpreted as multisets of exponents with repetitions, have the same cardinality h and the same power sums at degrees 1,...,m−1 (derivatives at 1 give the falling-factorial sums first). If h<m, Newton identities identify the two multisets from the first h power sums. Their support sets are disjoint by definition, so this is impossible and ||B||_1≥2m.

The nonzero coefficients of B, in exponent order, have at least m sign changes. Otherwise choose a real polynomial of degree at most m−1 with a simple root in each gap witnessing a sign change, and choose its global sign to match B at all nonzero coefficients. Pairing this polynomial with B would be strictly positive, contradicting vanishing of the power sums (including degree zero). Consequently there are at least m+1 nonzero same-sign runs, even if zeros split a run further.

Let b_i be the coefficients of B, padded by zeros. Each |Qb_(i−1)−P b_i| is at least P|b_i|−Q|b_(i−1)|. At the end of each contiguous nonzero same-sign run, b_(i−1) is nonzero and b_i is zero or opposite sign, so that term improves the bound by at least 2Q. Thus
    ||C||_1 ≥ (P−Q)||B||_1 + 2Q(m+1) ≥ 2mP+2Q.
Each sign mass is half of this. The cancellations here retain a real run address; replacing the polynomial by a bound on its largest coefficient would lose the threshold.

## Sharp vanishing examples, even through long finite windows

For any integer B, the macro equation telescopes exactly:
    sum_i C_i N_(i+r) = sum_i B_i s_(i+r).
And the corresponding digit sum for C is Q times the next B-digit sum minus P times the current one. Therefore it suffices to arrange zero B-digit sums for all required r and one extra.

For m=1 choose B=z^I−z^J at two starts with the same sufficiently long binary block. Pigeonhole gives such starts in every infinite binary word. The two isolated coefficients (or adjacent opposite ones) give sign mass P+Q for C, and the exact zero relations follow.

For m=2 color each integer j by its sufficiently long binary block starting at j. By van der Waerden there are three starts I,J,K in arithmetic progression with the same block. Choose B=z^I−z^J−z^(J+1)+z^(K+1). Its coefficients have zero total and zero first moment; it is not the zero polynomial. Equal blocks give s_(I+r)=s_(J+r) and s_(K+1+r)=s_(J+1+r) on the whole requested window. Its three sign runs have lengths 1,2,1, with magnitudes one. Thus the lower-bound calculation is attained exactly, with ||C||_1=4P+2Q even when I,J,K are consecutive. The same coloring argument with m+1 starts and an mth finite difference yields an upper mass bound 2^(m−1)(P+Q) for arbitrary m, not asserted sharp beyond m=2.

This also explains why unbounded flatness through finite windows without a span bound cannot by itself certify a nonzero evaluation once the budget crosses these thresholds. The argument relies on no existence of an infinite positive ordinary orbit: it is an algebraic obstruction from repeating digit blocks, conditional on a height recurrence being available on the selected finite window.

Three archive lenses: [odd divisor rails](https://github.com/eliottcassidy2000/math/commit/65eef8b2fd7e97a1928cb9aa3ccbe24f8e97811c) separate an exact orbit parameter from a loose size estimate; [support-resolved cyclotomic jets](https://github.com/eliottcassidy2000/math/commit/7a8f599b9a51347236f82c44db5e523d3643a9c1) keep vanishing order instead of only evaluating at one point; [Bernoulli divisor chains](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50) distinguish a finite rung equality from continuation through other rungs. None is used as a Collatz convergence premise.
