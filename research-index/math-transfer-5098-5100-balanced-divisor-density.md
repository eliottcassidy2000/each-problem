# Entries 5098–5100, and how often the balanced divisor shapes occur

- [S82: decimal labels and square sums](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session82_decimal_aliquot_square_sum_20261028/README.md). The anchor obeys A+B=C+2, not A+B=C; one square-sum edge is genuine and the third label is isolated. The parameterized Pell analysis is a different statement from the near-additive decimal mnemonic.
- [S83: divisor-term classes](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/README.md). Exactly three proper-divisor terms means the exponent shape p³ or pq, not an arbitrary three-summand rewriting. A perfect source M adjoined with a coprime prime produces a fixed excess 2M.
- [S84: the guarded F=U+S frontier](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session84_guarded_unification_20261028/README.md). The exact balanced shapes are p,p³,p²qr (distinct primes in the mixed shape). The prime set is contained in the squarefree set; this is a count equality, not a literal partition.

## Count at actual integer height

The number of balanced integers 2≤N≤X is asymptotic to

    (sum over primes p of p^(-2)) · X loglog X / log X.

Thus mixed p²qr dominate numerically, while the prime and prime-cube classes each have lower order. The p index, q and r unordered, is uniquely identified by the exponent pattern; no presentation multiplicity is inserted.

Proof. Let B(Y) count products of two distinct primes up to Y. Summing over the smaller prime gives B(Y)=Σ_(q≤√Y)(π(Y/q)−π(q)). The subtraction is O(Y/log²Y). The prime number theorem applies uniformly at Y/q≥√Y. Also 1/log(Y/q)=1/log Y+O(log q/(log Y)²) uniformly there, and Σ_(q≤√Y)log(q)/q=O(log Y) by partial summation. The prime reciprocal sum is loglog Y+O(1). These give B(Y)∼Y loglog Y/log Y and a uniform upper bound by a constant multiple of that expression for large Y.

For fixed p, at most π(Y/p) products counted by B(Y) use p as one factor, hence the forbidden repeats are lower order. Taking Y=X/p² yields the claimed contribution p⁻² in the normalized count for each fixed p. For p≤X^(1/4), the normalized contribution is bounded by C/p², because Y≥√X. The tail p>X^(1/4) contributes at most Σ_(p>X^(1/4)) X/p²=O(X^(3/4)), even counting every possible remaining integer product. Dominated convergence gives the result. Primes contribute O(X/log X) and cubes O(X^(1/3)).

The contrast with [Weil's named insertion tariff](https://github.com/eliottcassidy2000/each-problem/commit/38b439a60a057f24d21c571587b811ee80b51842) is precise: an operation-relative normal form can make a count exact, but the asymptotic comes only after retaining multiplicity and the actual height. No relation to H spectra is inferred.
