# Transfers 833–835: directed Steiner fibers and two Burnside tails

Original sources: [S20bo](https://github.com/eliottcassidy2000/math/commit/d6983c16b32e0610cb08dbdbcc6d1f46f467d42d), [S20bp](https://github.com/eliottcassidy2000/math/commit/9a2633098bfa25aa755f08aaf2d49b5a16d1af49), and [S20bq](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90). This replaces neither archival implementation nor source.

## Which tournaments give a cyclic-triple design?

For an arc i→j the number of cyclic triples containing it is d⁺(j)−|N⁺(i)∩N⁺(j)|. On a regular board this is independent of the pair iff the board is doubly regular; ordinary regularity gives the global count, not a BIBD. For an explicit regular counterexample even at integral expected multiplicity, the cyclic interval board on 7 vertices (steps 1,2,3) has cyclic multiplicities 1 and 3 on arcs of steps 1 and 3. On Paley 7, the 14 cyclic supports are the two disjoint translation orbits of {0,1,3} and {0,1,5} modulo 7, not two directions on the same seven lines. Each base triple is a difference set: its six ordered nonzero differences occur once, so each orbit is itself a Steiner triple system. The orbits are distinct and exchanged by negation.

## Ordinary and converse-twisted Burnside in one calculation

For cycle lengths l_i put O=Σ_i floor(l_i/2)+Σ_(i<j) gcd(l_i,l_j), and z_λ=∏_j j^(m_j)m_j!. Just counting pair orbits by 2^O, as in the archived S20bp loop, is not valid on all cycle types. An even vertex cycle contains an antipodal unordered-pair orbit whose return swaps the endpoints. Its orientation cannot be invariant. Thus the ordinary fixed count is 2^O if all l_i are odd, and zero otherwise.

For the converse-twisted count, an orbit of length t is admissible iff the endpoint return swap has parity t mod 2. This excludes every odd cycle of length at least 3 (its ordinary distance-one orbit), and excludes two singletons. Each even cycle must have l_i≡2 mod 4 because the incident antipodal orbit has length l_i/2 and swaps endpoints. Conversely these conditions suffice: the other within-cycle orbits have even return length with no endpoint swap, and cross-cycle orbits have even lcm with no swap. Under these conditions the twisted fixed count is 2^O.

Let A_n be the ordinary orbit count and S_n the number of self-converse ordinary classes. Sum ordinary and twisted weights, respectively, dividing each fixed count by z_λ. The twisted sum gives S_n because taking the converse quotients the ordinary classes by an involution and its orbit count is (A_n+S_n)/2. S20bq reports a further tracing bug but does not include that program in its commit; the cycle-type formula and independent ordered-return replay bypass it.

## The first rare cycle types and their scales

Write (n)_k for the falling factorial and N=n(n−1)/2. Then

    A_n n! / 2^N = 1
      + (n)_3 · 2^(−2n+4)/3
      + (n)_5 · 2^(−4n+12)/5
      + (n)_6 · 2^(−4n+14)/18
      + O(n^9 2^(−6n)).

The explicit terms are a single 3-cycle, a single 5-cycle, and two 3-cycles. For moved support s, all unordered-pair orbits involving it have length at least three whenever the other endpoint is fixed or also in the support. The loss from N is at least (2/3)[s(n−s)+s(s−1)/2]. At s=7,8,9 the exact cross loss alone is at least 6(n−s), and there are O(n^9) contributing permutations. For 10≤s≤n/10, the loss is ≥0.63sn for sufficiently large n and there are at most n^s permutations for that s. For s>n/10 the loss is quadratic while n! is only exp(O(n log n)). These estimates control the displayed error.

For n=2m+s with s∈{0,1}, the leading twisted type is all 2-cycles and the required singleton. Its weight is B=2^(m²+sm)/(2^m m!). Then

    S_n/B = 1
      + (4/3)(m)_3 · 2^(−4m+6−2s)
      + (16/5)(m)_5 · 2^(−8m+20−4s)
      + (8/9)(m)_6 · 2^(−8m+24−4s)
      + O(m^9 2^(−12m)).

The first three corrections are one 6-cycle, one 10-cycle, and two 6-cycles. To bound the rest, write even lengths as 2d_i with odd positive d_i, Σd_i=m, and ℓ=m−#cycles. The pair-orbit loss relative to the all-2 type is ≥mℓ by gcd(d_i,d_j)≤(d_i+d_j)/2. It is also ≥2mℓ−3ℓ²/2−ℓ by gcd(d_i,d_j)≤1+(d_i−1)(d_j−1)/2. The centralizer ratio is at most 2^ℓ m^(3ℓ/2): at most 3ℓ/2 original 2-cycles belong to the nontrivial lump sizes. There are at most 2^ℓ lump-size partitions. The ℓ=6 terms give O(m^9 2^(−12m)); for 8≤ℓ≤m/5 the second loss is ≥(1.7m−1)ℓ, and for ℓ>m/5 the first loss is quadratic. This gives summable errors rather than a fixed-order approximation.

## Independent ordered-return replay

For each cycle partition through order 16, run the permutation on a representative ordered pair (i,j) until its unordered pair first returns. Record whether the returned ordering is (i,j) or (j,i), and whether the return length is odd. The two admissibility checks above agree for all partitions, and summation gives (starting at n=0):

    A: 1, 1, 1, 2, 4, 12, 56, 456, 6880, 191536, 9733056, 903753248, 154108311168
    S: 1, 1, 1, 2, 2, 8, 12, 88, 176, 2752, 8784, 279968, 1492288

The [one-flip self-converse parity law](https://github.com/eliottcassidy2000/each-problem/commit/81b0970d335bc55d420e3405411a5f79810355fb) reads anti-involutions on a named repair. The Burnside sum additionally prices non-involutory anti-automorphisms; the first correction is a 6-cycle rather than a freely selectable 3-cycle.
