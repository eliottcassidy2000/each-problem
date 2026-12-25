# Transfer 880 — KPS S10: exact graph/tournament rooted-deficit ratio

Source [S10 correction](https://github.com/eliottcassidy2000/math/commit/4b0a2cc1ca95fb7624a3a25ff74d8d33423fdd37). The archive correctly retracts the constant 25 and vague Euler-product analogy. Its replacement D_G/D_T~2^n still misses a power of n, and the rooted-relative deficit is exponentially rather than superexponentially small. We derive the exact asymptotic and graph's first two support scales.

Let T_G(n) count simple unlabelled undirected graphs, P_G(n) rooted graph classes and D_G=nT_G-P_G. Use T_T,P_T,D_T for tournaments, N=binom(n,2), C_n=2^N/n!. Graph Burnside differs from tournament Burnside only by permitting all cycle types; the unordered pair-orbit formula is the same. The rooted mark multiplies each summand by moved-site count when forming D.

## Graph leading and next scales
A transposition fixes its own endpoint pair and identifies the two pairs to every outside site, hence deficit N-c=n-2. Its exact rooted-deficit summand is
[
 B_2=2^{N-n+2}/(n-2)!.
]
At the next scale there are a 3-cycle and two disjoint transpositions:
[
 B_3=2^{N-2n+4}/(n-3)!,
\qquad B_{22}=2^{N-2n+5}/(n-4)!.
]
The latter has pair-orbit deficit 2n-6: crossing to each outside site saves two bits; inside the four-site support two pairs are fixed and four others form two orbits, saving two bits. Multiply the Burnside summand by four moved sites and divide by centralizer 2²·2!(n-4)!.

The precise expansion is
[
 D_G=B_2+B_3+B_{22}+O(C_n n^6 2^{-3n}).
]
Proof: all other types moving at most six sites have at least three fewer nontrivial vertex cycles than moved sites and hence cross deficit at least 3(n-s); their normalized contributions are O(n^6 2^-3n). For s>=7, the moved unordered pairs are at least s(2n-s-1)/2-s/2 (subtract the possibly fixed transposed pairs). Each nontrivial pair orbit has size >=2. Thus N-c>=s(2n-s-2)/4. For 7<=s<=n/10 this is at least s(19n/40-1/2), and summing s n^s permutations gives o(n^6 2^-3n). For larger s the weaker bound s(n-2)/4 gives an exponentially small-in-n² tail. The same bound without the moved-site factor shows T_G(n)~C_n.

Compare [the tournament deficit](https://github.com/eliottcassidy2000/each-problem/commit/d8bf4e85d0fd607a47a6e9fdad7ea7546f5b4228f9b): D_T~2^{N-2n+4}/(n-3)!. Therefore
[
 \frac{D_G}{D_T}\sim\frac{2^{n-2}}{n-2},\qquad
 \frac{D_G}{n T_G}\sim(n-1)2^{-n+2},\qquad
 \frac{D_T}{n T_T}\sim(n-1)(n-2)2^{-2n+4}.
]
It is the permutation support size and pair-orbit deficit that controls both exponent and polynomial prefactor. In particular the first ratio divided by 2^n tends to zero. None of these asymptotics gives a factorial correction to a forbidden Hamilton count.

This supplies the missing mathematically precise comparison in the archive's self-correction.

## Crosswalk
- [All-prime ordered-subset carrier](https://github.com/eliottcassidy2000/each-problem/commit/4b87a7582d83c24773c9973e17bf4fe96b33a847): the maximum allowed prime factor restriction changes the first actual stabilizer support.
- [Divisor incidence gluing](https://github.com/eliottcassidy2000/each-problem/commit/923f7f7df25a8e9a61a1eb703054698f3b8d3da5): factorial normalization is part of the exact weight, not merely a symbolic crossing.
- [Scarce exceptions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md): fixed small support yields a uniform asymptotic only after the high-support tail is controlled.
- Peer [same-score flip fraction](https://github.com/eliottcassidy2000/each-problem/commit/41ffa6b4f1b2eb5fda2b2103966282adf625b1c5) similarly has distinct polynomial and exponential scales for different marked flip events. This is a comparison of counting observables, not a limit theorem about H-spectrum.

No open global conjecture is resolved.
