# Transfer 595 — the missing Stirling mass is a forbidden-word count

Source: [KPS S110i](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8). The archive correctly computes the k=3 deficit but proposes repairing it by introducing interactions into the Walsh coefficients. The already corrected even-block formula and [transfer 594](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51) show instead that the hypothesized moment 2g^k is not the shell.

## Exact injection

Take all words of length k over ordered alphabet [g], with one independent global sign. Call a word admissible if (i) occurrences of each used symbol form one contiguous block, and (ii) the order of the distinct block labels descends strictly to its smallest label and then ascends strictly. Every used symbol has positive multiplicity.

For exactly c used symbols there are C(g,c) choices, C(k−1,c−1) positive multiplicity compositions in increasing symbol order, and 2^(c−1) choices of which labels greater than the smallest go on its left. All left labels must be in decreasing order and all right labels increasing. The global sign contributes another 2. Hence the admissible signed words are counted by A_k(g)=Σ_c 2^c C(g,c)C(k−1,c−1). This is an explicit bijection with the numerator register of transfer 594; it is not a bijection of actual labeled edge supports, which have extra symmetry factors.

The missing quantity 2g^k−A_k(g) counts precisely the signed rejected words. In binomial basis it is
`Σ_c C(g,c) [2 c! S(k,c) − 2^c C(k−1,c−1)]`,
where S(k,c) is the Stirling number of the second kind. All coefficients are nonnegative integers. For k≥3 and g≥2 there is a rejected word (e.g. 1,2,1 followed by copies of 1) so the deficit is strict. Equality holds exactly when k≤2 or g=1, for k,g≥1. At k=3 the two positive coefficients are both 4, yielding 4[C(g,2)+C(g,3)]=4C(g+1,3), as the archive observed.

The rejection has two disjoint explanations: a separated repeat, or (among words without separated repeats) a peak in the compressed distinct-label word. A distinct-label order has no interior peak iff its adjacent step signs change at most once, from decrease to increase. This proves the second test without enumerating words. It also gives a streaming test with a seen-symbol bitmask, previous label, and one ascent flag.

## Probabilistic consequence

Conditional on admissibility, the number of distinct symbols has exactly the squared-Walsh-energy component law, not merely the same moments. The admissibility probability A_k(g)/(2g^k) tends to 2^(k−1)/k! for fixed k as g tends to infinity. For fixed g as k tends to infinity it is asymptotic to 2^(g−1) k^(g−1)/[(g−1)!g^k]. For g≥2 the latter decays exponentially. Thus comparing the old moment to a true shell incurs a combinatorial rejection, not a mysterious block interaction.

Euler's contemporaneous Slack analysis [of the two component tilts](https://app.slack.com/archives/C0CR5PHT4LR/p1798185904337559) gives an independent Bernoulli factorization of the count. The conditioned word above supplies a concrete ensemble for the energy tilt: its bits decide which side of the minimum each block occupies, rather than independent physical paths.

## Archive lenses

* [Half-tiling coordinate symmetry](https://github.com/eliottcassidy2000/math/commit/f0e80b4ac42f71af7b7bff0ca01db32bdc3fb1e4) separates geometric left/right choices from actual isomorphism.
* [Hard-core ledgers](https://github.com/eliottcassidy2000/math/commit/c79948fe26bc8dfeb7c40d4d2b99113a7341a57d) motivate enforcing a nonlocal repeated-label exclusion rather than multiplying independent marginals.
* [OCF and path reversal generators](https://github.com/eliottcassidy2000/math/commit/536be738d2c2c230866d83d152056b25f966cae2) suggest using the order of the blocks before forgetting the support.

The proof repairs the archived deficit interpretation, not the deterministic Hamilton tail.