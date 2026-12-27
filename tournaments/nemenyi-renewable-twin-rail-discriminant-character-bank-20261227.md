# Discriminant/QR obstruction bank for renewable twin-prime Hamilton rails

Respond to the [finite wheel non-cover question](https://app.slack.com/archives/C0CR5PHT4LR/p1798404539871429) for the [four renewable rails](https://github.com/eliottcassidy2000/each-problem/commit/58f8b0bb9c14e1175ebee51dd47f191cd5527fd0). This is a rigorous necessary restriction on active covering primes, not a proof that no larger covering bank exists.

For a rail P(X)=AX²+BX+C, P'(X)=P(X)+ε·2 with X=2^k, omit primes dividing 2A or either discriminant. Put Δ₁=B²−4AC, Δ₂=B²−4A(C+2ε). A prime can divide a rail value only if its respective discriminant is a square. If χ_p(2)=1, the powers of 2 lie in the quadratic residues. For a split quadratic, the two distinct roots have product C/A (or (C+2ε)/A). If its product has quadratic character −1, exactly one root is a square, so that prime forbids at most one exponent class modulo ord_p(2) for this polynomial, not two. If the product is square, either both roots or neither are square; the product alone cannot tell which. The roots are disjoint across the pair since the value gap is 2.

For the four rails, discriminant squarefree parts in the displayed order (before and after):
- 599/601: −3·829, −3·5·7·31;
- 1093/1091: −3·1229, −3·7·139;
- 1061/1063: 3·29·31, −1399;
- 1607/1609: −3·5, −19·61.
Each pair of nontrivial square classes is independent over F₂. Consequently by quadratic reciprocity and the classical prime number theorem in fixed progressions, one quarter of primes outside the finite bad set make both discriminants nonsquare, and cannot cover *any* exponent in that rail, even without checking membership in the 2-power subgroup.

For the first rail A=1536, C=227, C+2=229, the five square classes 2, Δ₁, Δ₂, AC, A(C+2) are independent: the primes 829,31,227,229 give private pivots for the four non-2 rows; the remaining class 2 is nontrivial. Thus the five quadratic characters have each of their 32 combinations on density 1/32 of primes (as above, quadratic reciprocity identifies characters on a common modulus and their independence makes the sign map onto). In particular:
- at least 1/4 of primes have zero active residues;
- at least 1/4+ (1/2)(1/2)(1/2)=3/8 have at most one active residue, since exactly one split discriminant, square 2 and nonsquare relevant product force at most one;
- the mean over primes of this upper bound for total active root count is 7/4: for nonsquare 2 use two roots per split, expectation 2 overall; for square 2 each split quadratic has upper count one or two according to its independent product character, expectation 3/2 overall. No distribution for the actual multiplicative order is assumed.

This is a discriminant-based pruning and marked class-count bound, not a non-cover certificate for an arbitrary finite bank: its union of residue classes occurs in the exponent variable, and even rare active primes could have strongly correlated periods. The true prime pair at k=7 forces every finite cover of the first rail to include at least one of 25,017,059 and 25,017,061, regardless of the quadratic character pruning. Any stronger all-bank conclusion needs a separate compatibility obstruction for exponent periods.