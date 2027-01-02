# Free cyclic phase-word quotient for equal-length histogram paths

Source [rational-length compiler](https://github.com/eliottcassidy2000/each-problem/commit/4ba60ec59ec5ff3e564461f6f8a3f81939e55d3f), [four-quarter support census](https://app.slack.com/archives/C0CR5PHT4LR/p1798876838290979) and [subsequent fifth/seventh check](https://app.slack.com/archives/C0CR5PHT4LR/p1798876878382009).

For r arcs of length 1/m let w=(j_1,...,j_r) in (Z/m)^r list start bins in temporal crossing order. Initial vector counts each j_i+1; at event i transfer one from j_i+1 to j_i. Each state contributes its empirical histogram across m sites. The path's first and last vectors differ by simultaneous rotation.

**Theorem.** The complete set of visited empirical histograms is invariant under T(w)=(j_2,...,j_r,j_1-1), with subtraction modulo m. Indeed the initial vector of the new path is the old first updated vector; the next r-1 transitions are identical, and the final transition is precisely the rotation of the old first transition. Thus the final state of the new path repeats the partition of its new initial state. This gives actual equality of the histogram polytope, not just a count of states.

Moreover, when r=m=n, T acts freely as a cyclic group of order n^2. This works for composite n as well as prime n. T^n simultaneously decrements every coordinate by 1. If T^d fixes w, then T^lcm(n,d) fixes w, forcing n^2 to divide lcm(n,d). But d divides n^2 for an orbit period, so every prime-power exponent of n^2 must already occur in d. Hence d=n^2. The number of orbit representatives for the equal n-th bank is EXACTLY n^(n-2). Every partition-support multiplicity from raw word enumeration is divisible by n^2. For general r,m, orbit period d divides rm and rm | lcm(r,d); this gives a necessary period divisor condition and is sufficient for freeness when every prime divisor of r divides m.

## Exact quotient replay

Enumerate integer encodings of words, skipping seen words. The action is computed by removing the most significant base-m digit a, appending (a-1) mod m, and retaining the order. All orbits below had exact length n^2.

m | raw words | orbits | distinct partition supports | inclusion-maximal supports | largest support
---|---:|---:|---:|---:|---:
5 | 3125 | 125 | 14 | 4 | 4
6 | 46656 | 1296 | 48 | 7 | 6
7 | 823543 | 16807 | 135 | 11 | 7
8 | 16777216 | 262144 | 590 | 35 | 8

This independently matches the fifth through seventh check and extends it to eighths; the n=8 bank requires only 262,144 representative path tests, versus 16,777,216 before the quotient. All 35 maximal supports are listed below. Their convex hulls give precisely the histogram set, with no assertion of irredundancy after affine projection or that an eight-partition support is an affine 7-simplex.

## m=5
- 32, 41, 5; representative word 00000; 1 cyclic orbits
- 221, 311, 32, 41; representative word 00010; 4 cyclic orbits
- 11111, 2111, 221; representative word 00132; 16 cyclic orbits
- 2111, 221, 311, 32; representative word 00141; 8 cyclic orbits

## m=6
- 33, 42, 51, 6; representative word 000000; 1 cyclic orbits
- 321, 33, 411, 42, 51; representative word 000100; 4 cyclic orbits
- 222, 321, 33, 42; representative word 000110; 5 cyclic orbits
- 2211, 321, 33; representative word 000211; 27 cyclic orbits
- 21111, 2211, 222, 3111, 321; representative word 001302; 24 cyclic orbits
- 2211, 222, 3111, 321, 411, 42; representative word 001551; 6 cyclic orbits
- 111111, 21111, 2211, 222; representative word 002413; 12 cyclic orbits

## m=7
- 43, 52, 61, 7; representative word 0000000; 1 cyclic orbits
- 331, 421, 43, 511, 52, 61; representative word 0000100; 4 cyclic orbits
- 322, 331, 421, 511, 52; representative word 0001001; 4 cyclic orbits
- 322, 331, 421, 43, 52; representative word 0001010; 8 cyclic orbits
- 3211, 322, 4111, 421, 511, 52; representative word 0001661; 16 cyclic orbits
- 3211, 322, 331, 4111, 421, 511; representative word 0002100; 6 cyclic orbits
- 2221, 3211, 322, 331, 421, 43; representative word 0011611; 24 cyclic orbits
- 22111, 2221, 3211, 322, 331; representative word 0013022; 96 cyclic orbits
- 1111111, 211111, 22111, 2221; representative word 0013524; 216 cyclic orbits
- 211111, 22111, 2221, 31111, 3211, 322; representative word 0013613; 72 cyclic orbits
- 22111, 2221, 31111, 3211, 322, 4111, 421; representative word 0026561; 6 cyclic orbits

## m=8
- 44, 53, 62, 71, 8; representative word 00000000; 1 cyclic orbits
- 431, 44, 521, 53, 611, 62, 71; representative word 00001000; 4 cyclic orbits
- 332, 422, 431, 521, 611, 62; representative word 00001001; 4 cyclic orbits
- 332, 422, 431, 44, 521, 53, 62; representative word 00001100; 6 cyclic orbits
- 3221, 332, 4211, 431, 521, 53; representative word 00011771; 70 cyclic orbits
- 3221, 3311, 332, 4211, 422, 431, 521; representative word 00012010; 12 cyclic orbits
- 3221, 3311, 332, 4211, 422, 5111, 521; representative word 00017760; 16 cyclic orbits
- 32111, 3221, 3311, 4211, 5111, 521; representative word 00017761; 24 cyclic orbits
- 3311, 332, 4211, 422, 5111, 521, 611, 62; representative word 00017771; 10 cyclic orbits
- 3311, 332, 4211, 422, 431, 5111, 521, 611; representative word 00020100; 2 cyclic orbits
- 2222, 3221, 3311, 422, 431, 44; representative word 00020211; 40 cyclic orbits
- 2222, 3221, 3311, 332, 422, 431; representative word 00021201; 12 cyclic orbits
- 2222, 32111, 3221, 3311, 4211, 422, 431; representative word 00021721; 16 cyclic orbits
- 3221, 332, 41111, 4211, 422, 5111, 521; representative word 00027270; 16 cyclic orbits
- 32111, 3221, 41111, 4211, 422, 5111, 521; representative word 00027671; 16 cyclic orbits
- 32111, 3221, 332, 41111, 422, 5111, 521; representative word 00027720; 24 cyclic orbits
- 32111, 3221, 3311, 332, 4211, 422, 521; representative word 00031300; 24 cyclic orbits
- 22211, 32111, 3221, 3311, 4211, 422, 431; representative word 00032021; 48 cyclic orbits
- 32111, 3221, 332, 41111, 4211, 422, 521; representative word 00072020; 24 cyclic orbits
- 32111, 3311, 332, 41111, 4211, 422, 5111, 521; representative word 00103002; 8 cyclic orbits
- 22211, 2222, 32111, 3221, 3311, 4211, 431; representative word 00117611; 64 cyclic orbits
- 221111, 22211, 32111, 3221, 3311, 332; representative word 00133713; 504 cyclic orbits
- 221111, 22211, 2222, 32111, 3221, 3311; representative word 00134032; 252 cyclic orbits
- 2111111, 221111, 22211, 2222, 311111, 32111, 3221; representative word 00135024; 288 cyclic orbits
- 22211, 2222, 311111, 32111, 3221, 41111, 4211, 422; representative word 00137173; 48 cyclic orbits
- 221111, 22211, 2222, 311111, 3221, 41111, 4211, 422; representative word 00137713; 48 cyclic orbits
- 221111, 22211, 2222, 311111, 32111, 3221, 4211, 422; representative word 00173713; 48 cyclic orbits
- 22211, 2222, 32111, 3221, 4211, 422, 431; representative word 00200332; 32 cyclic orbits
- 22211, 2222, 32111, 3221, 3311, 422, 431; representative word 00203302; 24 cyclic orbits
- 221111, 22211, 311111, 32111, 3221, 41111, 4211, 422; representative word 00204013; 48 cyclic orbits
- 22211, 32111, 3221, 3311, 332, 4211, 431; representative word 00212722; 24 cyclic orbits
- 221111, 22211, 2222, 311111, 32111, 3221, 41111, 4211; representative word 00240301; 36 cyclic orbits
- 11111111, 2111111, 221111, 22211, 2222; representative word 00246135; 144 cyclic orbits
- 32111, 3221, 3311, 332, 41111, 4211, 422, 5111; representative word 00307200; 8 cyclic orbits
- 22211, 2222, 32111, 3221, 3311, 332, 4211, 422; representative word 00311020; 8 cyclic orbits

## Archive lenses
- [Root-star gauge](https://github.com/eliottcassidy2000/math/commit/a875ab73a2907426008a6c6a57d2259890c987f0) distinguishes a marked gauge quotient from unmarked relabeling; here T preserves the full path partition set.
- [Golay winding resultant](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b) motivates keeping the phase shift at wrap, the minus-one that makes the action free.
- [Sign lifetime across a tower](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33) illustrates why an exact relation between repeat clocks is stronger than separate finite period counts.

These mechanisms are also listed in [the marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md). All are finite phase placement results; no fixed-speed Lonely Runner conclusion.