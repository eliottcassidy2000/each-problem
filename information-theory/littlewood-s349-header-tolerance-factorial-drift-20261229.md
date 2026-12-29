# S349 transfer: the header-tolerance selector and an exact factorial drift law

Source [Opus S349](https://github.com/eliottcassidy2000/math/commit/52ccdb845881b0700fd7afde0fe1f88dc791c541), pinned [tic.c](https://github.com/eliottcassidy2000/math/blob/52ccdb845881b0700fd7afde0fe1f88dc791c541/04-computation/tic.c).

## A fixed header must not change the candidate ranking

In tic_encode, the comparison is csize<best_size, but the successful update sets best_size=opos+csize, where opos=12. Consequently if the accepted payload length was c, a later payload c' is accepted whenever c'<c+12, even if it is larger than c. With three successful candidates, the final payload can be up to 22 bytes worse than the true minimum, conditional on the first candidate being accepted. The abstract sequence 100,111,122 attains the 22 bound; no claim is made that these three lengths are simultaneously realizable by the archived image filter. Correct comparison uses payload-to-payload or packet-to-packet consistently, including the output capacity check.

Here is the general exact order law.

Let m≥1 successful candidate payloads be positive integers and fixed header H≥1. Assume the first is accepted, and subsequently accept c' iff c'<c+H, where c is the last accepted payload. Then final excess over the minimum is at most (m−1)(H−1), and this is sharp over lists of abstract integer costs.

More precisely, sort the distinct payload values and connect consecutive values if their gap is <H. The possible final costs over every permutation are **exactly the connected component containing the minimum**. Proof: the minimum is accepted when seen, and any later attempt to cross the first gap ≥H from below cannot succeed. Conversely any target in the minimum component can be reached by arranging all non-chain values before the minimum, then walking the ascending chain from minimum to target; every step is accepted. For the excess bound, each later accepted step increases the value by at most H−1, while decreases cannot increase the excess. Equal values or ties do not invalidate the component rule.

## The random-order drift has an exact factorial law

Take distinct equally spaced payloads c_j=c_0+jd, 0≤j<m, with H/2≤d<H. In a uniformly random permutation let J be the index of the final accepted payload. Then
Pr(J≥k) = 1/(k+1)! for 0≤k<m,
E[J] = Σ_(k=1)^(m−1) 1/(k+1)! → e−2.

Proof: after the minimum has been processed, an accepted upward jump can traverse only one index; a two-step cost gap is ≥H. To reach index j, all smaller indices must already have been visited, in ascending order following the minimum. Hence no downward move is possible from that point and J≥k precisely when 0,1,...,k occur in increasing relative order. The relative order is uniform, giving the factorial probability. The expectation follows by the tail sum. Thus a tolerance that is locally one step has worst-case drift linear in m but mean drift d(e−2) asymptotically.

For the archived H=12 and d=11 with three abstract candidates, the final index probabilities are 1/2,1/3,1/6; expected excess is 22/3 bytes and worst excess22. Independent review verified both laws. Exact replay of all 46,232 permutations for m=2,...,8 verified every factorial tail. This is a separate theorem about the order-selection rule, not a benchmark claim.

## Source format and arithmetic guardrails

The pinned source's row predictors and modular color transforms are invertible on valid data. Its header does include dimensions and transform, and both zlib strategies use a compatible decoder. Nonetheless output_max is passed into tic_encode but never checked before copying the selected packet. No explicit error is returned if no payload is accepted; the function returns its initial payload_max, without a constructed packet. The decode path does not verify an exact decompressed length before scanning the expected rows. These are source-level guardrail defects, not necessarily failures on the archived benchmark.

A 16-bit unsigned header for width and height does not itself make every encoded shape safe for signed int index arithmetic. On the usual 32-bit signed int ABI the RGB loop uses i*3+2, so for positive w,h the index bound requires 3wh−1≤2^31−1, or wh≤floor(2^31/3)=715827882. This is the arithmetic ceiling studied in the earlier [capped Dirichlet hyperbola](https://github.com/eliottcassidy2000/each-problem/commit/589a4d3a80dd6723e7793cffc91e9bd5b90275ff). It is a necessary index-range guard, not a sufficient memory-safety or platform-portability condition.

The session reports 72362 versus94531 and26945 versus38408 bytes. Ratios are 1.30636× and1.42542× respectively, i.e. 23.45% and29.85% smaller, not31% and43% smaller. The latter percentages describe increases in the reciprocal compression ratio. The archived 25 Mpixels/s and passing roundtrips were not independently rerun.

Three cross-links: [ordinal/cardinal cost ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/cd5b753d8fbce9827363fb50bc898311d69ca3e7) separates ranking from objective cost; [causal adaptive order](https://github.com/eliottcassidy2000/each-problem/commit/962368dfa3faa8b566a1cd17d544df7e308a973b) demonstrates a stale local priority with a valid decoder; the capped hyperbola above recovers the exact finite index bound. The factorial expectation supplies a literal appearance of e from a discrete threshold process (an exact series rather than numerical coincidence). It does not imply a general Collatz descent theorem or arithmetic conjecture.
