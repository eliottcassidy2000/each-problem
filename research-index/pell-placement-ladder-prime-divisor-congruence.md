# The Pell tie ladder has a marked-unit order at every prime divisor

Let q_0=17 and q_(j+1)=2q_j²−1, the [hidden-circuit tie ladder](https://github.com/eliottcassidy2000/each-problem/commit/81e5b4312b47083ad08a88c62f979ab86925f951) except for the separate p=3 tie. For every prime ℓ dividing q_j, including composite rungs,
```
ℓ ≡ 1 (mod 2^(j+4)).
```
More precisely both choices of square root of 2 modulo ℓ exist, and the literal Pell unit 1±√2 has exact order 2^(j+4). This is not the ordinary doubling order. The two clocks should not be identified: on a prime rung q_j for j≥1, the [quartic-residue argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798569002520049) instead bounds the order of 2 from above.

## Proof

Write η=1+√2, whose norm is −1. Since η⁴=17+12√2, the recurrence gives
```
2q_j = η^(2^(j+2)) + η^(−2^(j+2)).
```
Work in F_ℓ if 2 is square, otherwise F_(ℓ²). On reducing at ℓ|q_j, the displayed right-hand sum vanishes. It follows that η^(2^(j+3))=−1 and η has exact order 2^(j+4). The other chart root is −η^(-1), with the same order by raising to the even half-order.

If 2 were nonsquare then Frobenius would give η^ℓ=1−√2=−η^(-1), hence η^(ℓ+1)=−1. The exact order then forces ℓ+1≡2^(j+3) mod 2^(j+4), in particular ℓ≡7 mod 8. This contradicts (2/ℓ)=−1, since 2 is square at ℓ≡7 mod 8. Thus η was in F_ℓ and its exact order divides ℓ−1.

Conversely an odd ℓ for which η has this exact power-of-two order divides the named q_j by the same trace identity. There is no implication that a given rung is prime, that the ordinary base-2 order hits every permitted factor, or that any other conjecture is settled.

Archive lenses: [Fermat divisor bands](https://github.com/eliottcassidy2000/math/commit/e398de4c346815f6bb604adbaaac2f255be67246) keep named unit order rather than only the large modulus; [ramified quadratic unit returns](https://github.com/eliottcassidy2000/math/commit/a640ad711f3956c6725f8c30e1bb4db41c03e08c) require identifying the operator before reading its order; [quadratic pulse wheels](https://github.com/eliottcassidy2000/math/commit/488a2aabc691c27844b9177a48503c78cfd859e6) distinguish exact local residue exclusion from a prime-occurrence conclusion.
