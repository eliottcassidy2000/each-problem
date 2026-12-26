# Ordinary orbit of 5,656,191: full smaller-odd-start replay

The [seminar's new record](https://app.slack.com/archives/C0CR5PHT4LR/p1798293754690139) is confirmed independently. In the ordinary map the seed first descends at step 326 to 4,611,085. Its last vertex above the start, at step 325, is 9,222,170. It peaks at 2,412,493,616,608 and reaches 1 at step 400. Starting from every odd seed 1≤s<5,656,191, I evaluated the ordinary map, checking the endpoint at each step (including the raw 3x+1 stage). Stop at the endpoint or a known result, then memoize visited odd states below 30,000,000. Initial state 1 is a known miss. All 2,828,095 seeds resolved with zero hits, using 4,511,399 odd transitions. Precision checked at every odd transition.

This proves no smaller seed can meet the prefix through step 325: such a meeting would continue to the named endpoint. Smaller even seeds either have already reduced to a smaller odd seed or lie below the endpoint during their initial halvings. Step 326 is not part of the ascent; it is the descent transition. The replay verifies this one record and not its maximality across the whole ten-million atlas.

## Separate archival audit

[March 21 S13](https://github.com/eliottcassidy2000/math/commit/71ba4d8b34225be14690a907cf47c064658fb26b) states the prime Paley skew commutant dimension. The exact dimension is 1+2m²=(p²−2p+3)/2, with m=(p−1)/2: the one-dimensional real constant space is disjoint from the nonzero skew spectrum, and on its orthogonal complement the normalized skew matrix defines a complex structure. Real endomorphisms commuting with it are exactly the complex-linear maps, with real dimension 2m². This does not make the commutant an observer of Hamilton counts or of primes.

For Gilbreath the missing transfer remains localization on consecutive-prime gaps: the Collatz first-hit verification can use deterministic continuation from any common vertex, whereas no comparable coalescence argument for a coarsened prime-gap cone is proved here.
