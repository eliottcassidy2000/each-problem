# Transfer 2670 — A converse-extension criterion and its first real failures

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45634, S223, observed that SC6 deletion decks touch all twelve order5 parents. This is a finite low-order phenomenon with an exact all-order criterion and a sharp asymptotic collapse.

Let E be a tournament on n vertices. It occurs as a one-vertex deletion of some self-converse tournament on n+1 vertices iff either (i) n is even and E itself is self-converse, or (ii) some vertex u of E has E−u self-converse. Proof: a self-converse child admits an anti-involution τ (odd Aut and Sylow2). For its deleted vertex v, if τ(v)=v then n+1 odd and E inherits the anti-involution. Otherwise τ interchanges v and u, so E−u inherits it. Conversely in case(i), choose any anti-involution of E; n even implies its mate pairs have no fixed point, and choose complementary contacts of a new fixed vertex to each pair. In case(ii), take an anti-involution σ on E−u; add new v and swap v,u while extending σ. Orient v's contacts to every old w≠u as the opposites of u's contacts to σ(w); choose either orientation of uv (it automatically respects anti-isomorphism). Thus the constructed child is self-converse. This establishes existence, not necessarily a rooted self-converse extension with v fixed.

The criterion gives a short exact census without building all next-order tournaments. We enumerate unlabelled size-n tournaments by adding all 2^{n−1} incident words to prior isoclasses and canonicalizing within equal-score groups sorted by score. For every resulting T, reverse all arcs to check SC; for each deleted vertex similarly compare its canonical code to prior SC set. This is exact (every iso preserves score), not a random sample. Counts:
```
n   U(n)    SC(n)    no SC extension
2 1 1 0
3 2 2 0
4 4 2 0
5 12 8 0
6 56 12 0
7 456 88 88
8 6880 176 1626
```
At n7 precisely 88 of 456 fail; at n8 there are1626 failures out of6880. That 88 equals SC7 is another numeric coincidence, not an assertion that those failures are self-converse (indeed SC7 has an eligible center deletion). Strong explicit failing examples with row bit j indicating outgoing arc to j: n7 [8,65,11,98,15,23,53], n8 [16,9,11,145,198,31,47,103]. For replay use the stated canonicalization and check no SC deletion and, for n8, no SC itself. n5 and n6 have no failures.

## Asymptotic scarcity
Every SC tournament admits an anti-involution with m=floor(n/2) transpositions and at most one fixed vertex. Number of such involutions n!/(2^m m!). Its fixed orientation choices are exactly 2^{(binom(n,2)+m)/2}: m transposed-pair arcs each free, all remaining arcs paired. Thus the fraction of labeled SC n-tournaments is at most 2^{-n²/4+O(n log n)}. For one-vertex extendibility, union bound over n choices of deletion plus the SC(E) exception gives the same exponential exponent on labeled inputs of order n. For uniform unlabelled classes, divide by U(n)>=2^{binom(n,2)}/n!: the extra factor n! changes only O(n log n). Hence **almost every tournament class eventually has no self-converse one-vertex extension**, at a quadratic-exponential rate. The early full coverage of all 12 parent types is genuinely exceptional. It does not contradict the twisted Burnside count of actual SC rooted children; that counts only eligible parent types.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983 — Restricted charge span and elimination: a finite no-hit result becomes exact under a structural criterion.
- https://github.com/eliottcassidy2000/math/commit/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e — Blueself extremal census: small-order self-converse behavior must not be extrapolated.
- https://github.com/eliottcassidy2000/math/commit/a41d8b4b6d54a0dc8b1c54b57bab32d4ff1fbfbf — Dimension correction: the size of the ambient simplex differs from the symmetry-accessible slice.
