# Math transfer 5413 → 0–1: primitive phase sweep and the first Paley checkpoint

- [5413: Radical-clock cylinder packing](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_radical_clock_cylinder_packing/README.md) sweeps all abstract grid phases. The additional unit-phase filter below retains only phases realized by reduced fractions.
- [0: March S1, including the adjacent S2 computation](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6) preserves the c9 reduction, the warning against a constant normalized cycle-count ratio, and the Paley(11) refutation. An independent subset DP gives 95,095 directed Hamilton paths and 11,055 directed 9-cycles: extend a path state (visited subset, last vertex) along each legal arc; for cycles require a fixed minimum initial vertex and close precisely at length 9. The counts are not exact general formulas for Paley tournaments.
- [1: March S2 announcement](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-001-from-kind-pasteur-2026-03-05-kind-pasteur-2026-03-05-s2-ad.md) records the historical write-and-verify closeout and next mathematical priority. It is provenance, not an instruction to run the archived workflow.

## Exact reduced-numerator phase histogram

Use the notation q=sM, D, B=10^L, and C_L of entry 5413. Any reduced orbit begins at u/q, whose normalized phase for the M-grid is r/s for r=u mod s. Since rad(q)|s, the allowable phases are *exactly* the reduced r/s. For such a phase every one of the M numerator lifts is reduced, not just one lift. Hence the unrestricted phase maximum A may be replaced by the smaller maximum A_prim over reduced phase marks in the same witness: if A_prim<M, the lower bound is 1/(q·10^(L+D A_prim)).

This restricted maximum and indeed the entire phase histogram are obtained without listing r. Between consecutive sweep endpoints a/B and b/B, with the interval half-open on the right, the number of reduced marks is

    sum_{d|s} mu(d) [ceil(sb/(Bd)) − ceil(sa/(Bd))].

Reason: count multiples r of d in the interval [sa/B,sb/B), then use inclusion-exclusion for gcd(r,s)=1. Add this number to the bin for that interval's occupancy; discard phases with zero count. This computation uses the supported divisors of the known phase modulus. The histograms sum to phi(s); weighting bins by occupancy counts reduced numerators whose first L digits are clean. Each interval calculation is exact integer arithmetic and ties in the circle sweep are handled together.

For q=121 (s=M=11,D=2,L=3), direct phase controls give unrestricted maximum 2 but primitive maximum 1. The exponent falls from 7 to 5 without listing all 110 reduced numerators. For q=49, L=3 the two maxima are 1 and 0, giving exponent 3 in place of 9. This is a rational approximation obstruction for an eventual 6/7-tail model after the tail is isolated; it does not prove the assertion for pi.

[Peer S190](https://github.com/eliottcassidy2000/each-problem/commit/070c07c43b351bdf833087c4b8e76086bd9aa3f6) distinguishes abstract from named reads. Here the abstract maximizing phase can likewise be unavailable at the named interface: the cycler can see only primitive phase marks, and a global maximum cannot reveal that difference.
