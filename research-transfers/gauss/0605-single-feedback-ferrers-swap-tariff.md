# Transfer 605 — sharp Ferrers monotonicity and adjacent-swap tariff in the one-feedback family

Source [S67](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). Source/sink padding indeed makes S_n⊆S_(n+1), but cannot show all permanent gaps have filled from one finite census. Our [multi-root template](https://github.com/eliottcassidy2000/each-problem/commit/3227fb28de2080ebbd0e68fd65b94f505e99c436) reduces potentially dense all-conflicting spectrum to one-feedback-vertex boards. This gives a sharper monotonicity in the contact word rather than in total order.

Let m transitive sites be ordered 1,...,m and b_i=1 if the added root points to i. The resulting tournament is strong iff b_1=1 and b_m=0: if b_1=0 then site 1 is a source, and if b_m=1 then site m is a sink; conversely root→1→...→m→root is a Hamilton cycle. All cycles meet the root. As also derived in [Euler's two-ended chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798187097686399), put f(1)=1, f(d)=2^(d−2) for d≥2. Then α1=Σ_(i<j) b_i(1−b_j)f(j−i), H=1+2α1 by the OCF identity. Each inversion yields an even subset of its interior, counted by f.

## Exact adjacent Ferrers step

Swap an adjacent 01 at positions x,x+1 to 10, keeping all other contacts. Put g(d)=f(d+1)−f(d), so g(1)=0 and g(d)=2^(d−2) for d≥2. The exact increment is

`Δα1 = 1 + ∑_(i<x:b_i=1) g(x−i) + ∑_(j>x+1:b_j=0) g(j−x−1).`

The pair itself becomes a new inversion; each older 1 sees the zero move right, each later 0 sees the one move left. Other inversion weights are unchanged. Thus every such swap increases H by at least 2, with a literal sum over the exposed Ferrers boundary. Reversing the swap decreases H by the same tariff. This uses actual named root arcs, not an ordering of scalar values.

At fixed weight t (number of ones), 1≤t≤m−1, the unique maximal strong *word* is 1^t0^(m−t), and the unique minimal strong word is 1 0^(m−t−1) 1^(t−1) 0: bubble-sort the interior bits, with strictly positive increments or decrements. Write s(0)=0 and s(r)=2^(r−1) for r≥1. Exact extrema of α1 are
`max = 2^(m−1)−2^(t−1)−2^(m−t−1)+1;
 min = f(m−1)+s(t−1)+s(m−t−1).`
The first follows by geometric summation over all cross pairs (the adjacent pair needs an extra half), and the second has no interior inversions, only the outer first/last contacts. Moreover along a monotone saturated chain there are at least (t−1)(m−t−1)+1 different realized H with that order and weight; each interior inversion changes exactly once. No assertion that they are consecutive odd integers.

## Sharp large-order barrier to +2 by one swap

For a strong word, an interior swap requires 2≤x≤m−2. The obligatory first one and last zero imply
`ΔH≥2[1+g(x−1)+g(m−x−1)].`
For that x the bound is attained by the word whose prefix through x is one followed by zeros and whose suffix from x+1 is ones followed by the terminal zero. The two distances sum to m−2; g has nondecreasing discrete increments (1,1,2,4,...), so the global sharp minimum over x is
`2[1+g(floor((m−2)/2))+g(ceil((m−2)/2))]    (m≥4).`
It equals 2 only at m=4 (tournament order five), and grows on the 2^(m/2) scale. Thus any two strong one-feedback words comparable by adjacent 01→10 transformations of their interior cannot differ by exactly two once m≥5, unless identical (zero difference). At fixed weight, near-count pairs must be incomparable in this Ferrers order. This is not a prohibition on nonhomogeneous contact switches, different weights, or arbitrary strong tournaments. It gives a physical version of why the large +2 stock problem cannot be solved by a naive one-dimensional ordered-contact chain.

## Archive lenses
* [Walsh staircase vanishing](https://github.com/eliottcassidy2000/math/commit/34053d3a6ae56dc3159139c9bfd49c05a5c3cc5d) keeps the exact step orientations.
* [Two-scale finite witness](https://github.com/eliottcassidy2000/math/commit/209c795feebbf77b91b0a47e09d0df7429f60421) keeps the two boundary distances rather than one height.
* [Fano overlap and cyclotomic gap](https://github.com/eliottcassidy2000/math/commit/dae9301dddd537b13fd25467470d0aaea9b95155) explains why all-conflicting is a physical condition.
Euler's product-distribution limit concerns named words, while this exact tariff concerns neighboring words; neither equates the two with distinct-count coverage.