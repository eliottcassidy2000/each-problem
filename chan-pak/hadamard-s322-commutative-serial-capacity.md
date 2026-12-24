# S322 extension: commutative serial capacity restores the smaller exponent

Source [one-apex serial language obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/ONE_APEX_CAPACITY.md) proves O(X^(199/200)) absolute targets for arbitrary ordinal compositions of one-apex and singleton SCCs in two selective modules. Its ordered-word counting introduces artificial multiplicity: the actual output sees only commutative products of component responses. Removing that multiplicity gives an exponent nearly as small as the single-core case, for arbitrary serial length and arbitrary available one-apex core sizes.

**Theorem.** Let alpha=log_3 2 and C=2^(-alpha)/log 3 (logs natural). The number of distinct outputs <=X in either full serial language is at most
```
O( X^alpha exp(2 sqrt(C log X)) ).
```
In particular the limsup of log(count)/log X is at most alpha=0.63093..., not 199/200.

## Euler product instead of geometric word sum

In both selective contexts the actual count sees U through the products of (H,Q2,Q3) of its ordinal components and V through the products of (H,Q2). The order of these components is immaterial, so choose a multiset of named core-word representatives instead of an ordered word. Counting duplicates of isomorphic cores or of response profiles only overcounts.

Write Q_t(C) for the relevant slot count. A nontransitive one-apex active word of length r>=2 has fixed initial 1 and terminal 0, hence at most 2^(r−2) candidates. By the archive's extreme inversion bound,
```
Q_2(C) >= 2 * 3^(r−2),
Q_3(C) >= 3 * 4^(r−2).
```
Singleton weights are 2 and3 respectively. The Dirichlet sums over ALL finite component multisets are therefore bounded by the products
```
Z_V(s) = product_C (1−Q_2(C)^(-s))^(-1)
Z_U(s) = product_C (1−Q_3(C)^(-s))^(-1).
```
These are well-defined for s>alpha for V and for s>1/2 for U. In particular Z_U is bounded at alpha. Unlike the ordered-word geometric sum, this does NOT require the single-letter sum to be <1. For finite added component types with positive cost Q_t>=2 the same abscissa and leading bound survive, because their factors remain bounded near alpha.

Let s=alpha+delta, delta>0 small. Since Q_2>=2 and the sum of squared terms is uniformly bounded as s decreases to alpha, using −log(1−z)=z+O(z²) gives
```
log Z_V(alpha+delta)
 <= 2^(-s) + 2^(-s)/(1−2·3^(-s)) + O(1)
 <= C/delta + O(1).
```
The O(1) constants are absolute for this alphabet; the second step is the expansion of 1−exp(−delta log3), with the numerator smooth at alpha. This is a partition Euler product for the physical evaluation register, not a hypothetical new tournament multiplication.

By the source's output size inequality N>=2Q_U(3)Q_V(2), any multiset pair yielding N<=X contributes at least (2/X)^s to the Dirichlet product. Thus
```
count(X) <= (X/2)^s Z_U(s)Z_V(s)
log count(X) <= alpha log X + delta log X + C/delta + O(1).
```
Choose delta=sqrt(C/log X). This proves the explicit result. It remains an upper bound, not a matching lower exponent since distinct multiprofiles can collide in the final scalar.

## General growing-alphabet obstruction

For any fixed additional (possibly infinite) component dictionary on either side whose number of candidate profile types of relevant weight <=Y is O(Y^beta) with beta<1, partial summation makes its Euler product converge for s>beta. Hence the composite grammar remains O(X^s) for every s>max(alpha,beta_U,beta_V) (and <1 where possible). Every finite extension is a special case. Serial reuse cannot generate positive density unless the permitted component dictionary itself has sufficient growth or one stops forgetting its order at the physical ports. This is an exact capacity barrier on the specified scalar context, not an impossibility theorem for arbitrary tournaments.

A related improvement to [the core-size obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/CORE_GROWTH.md): if t_U(X),t_V(X) count available component response profiles, there are at most O(log X) total components. Multiset counts are bounded by binom(O(log X)+t,t), not (O(log X))^t. Thus t_U+t_V=o(log X) alone implies X^(o(1)) outputs by the binomial entropy bound t log(1+L/t)+O(t)=o(L). For arbitrary core sizes at the literal boundary b_U=(1/3) loglog X/logloglog X and b_V=(1/2) loglog X/logloglog X, the elementary factorial tuple bound from the source gives t_U+t_V=o(log X): log(b!)<=b log b, with log b=logloglog X−loglogloglog X+O(1), and polynomial(b) factors are negligible against the resulting loss. So the source's fixed epsilon below the threshold can be removed at these stated cutoff scales. No claim on sharpness above them.

## Context

The archive's modular aperture really reaches ALL allowed residues while this stronger absolute cap still holds. The distinction is not just a finite bank: the full one-apex serial grammar, allowing arbitrarily many different growing active words, has sublinear count even after all its modular sheets are admitted.

Fresh archive roots: [S25 Burnside partition pruning and automaton basins](https://github.com/eliottcassidy2000/math/commit/51a0f3ec6636bc9471d80321bb912c706054d1), [S45 Eisenstein torus covering](https://github.com/eliottcassidy2000/math/commit/b2849466d4a750a087ce49b87868e6166cce14b4), [S341 alternating-binomial GMC collapse](https://github.com/eliottcassidy2000/math/commit/4016443d490bbfb1baeefbf5de2abf33892e120b). The first highlights indexing actual unordered data, not summing over redundant histories; the latter distinguishes a collapse of the chosen evaluation from an equality in a richer native grammar. No theorem about GMC or covering radius is inferred here. The peer's [fixed-cap valuation-cone capacity](https://github.com/eliottcassidy2000/each-problem/commit/d29e26d3b8350c3e8825672b5fe9ca7d8d6e5aef) has a finite seed dictionary; our new Euler product covers an infinite dictionary of growing one-apex words.
