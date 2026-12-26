# Transfer 1563 — exact integral-base run-limited encoder, no fractional capacity overhead

Source: https://github.com/eliottcassidy2000/math/commit/2d6ddad7324ae78f7422d5b311dce27bbe40bf18 (Oracle May 10 S2).
The archived ternary no-adjacent-active constraint has an exact one-bit-per-symbol encoder, not just asymptotic rate. The phenomenon extends to a quadratic alphabet family, giving a direct finite transducer.

For base b>=2 let the output alphabet have q=b(b-1)+1 symbols: zero and one nonzero symbol for each pair (a,c) with a in {1,...,b-1}, c in {0,...,b-1}. A legal output has no adjacent nonzeros. Given an arbitrary length-m base-b input word, scan from the left:
* If the next digit is zero, emit zero and consume one.
* If the next digit a is nonzero and a further digit c remains, emit symbol (a,c), followed by zero; consume both.
* If only a final nonzero digit a remains, emit (a,0) and stop.
The output has exactly m symbols and obeys the constraint. Decode left-to-right: zero not belonging to the previous pair gives input zero; a nonzero with a following zero gives its two digits and skips that zero; a terminal nonzero must have second coordinate zero and gives its first digit only. This is lossless, deterministic, and uses at most one digit lookahead. It does not claim that every legal output has an input of that size.

Capacity and exact maximal integral-base block length: let A_m count legal outputs. A_m=A_(m-1)+b(b-1)A_(m-2), A_0=1,A_1=q, hence A_m=[b^(m+2)-(1-b)^(m+2)]/(2b-1). For m>=1, b^m<=A_m<b^(m+1); the lower follows from the explicit transducer and the upper from recurrence by induction (A_0=1<b and A_1<b²). Thus floor(log_b A_m)=m at EVERY length: the encoder is maximally efficient among fixed-length base-b input word banks. In particular b=2,q=3 realizes exactly m input bits on m constrained ternary symbols, with the other A_m-2^m legal words unused. As m grows, fraction used tends to (2b-1)/b², which is 3/4 at b=2. No entropy or asymptotic statement alone gives that decoder.

For arbitrary q and exactly k active positions, the legal count is binom(m-k+1,k)(q-1)^k (subtract one from each successive gap); if k>(m+1)/2 it vanishes. Enumerative ranking at fixed k can encode precisely that constrained set, but a real variant sequence containing adjacent variants is not in this set. The archive's proposed genomic compression assumes the constraint and sparsity as separate premises; it cannot be claimed for actual genomic profiles without data and an escape code. This is a theorem about constrained words, not a medical or storage benchmark.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f24c5853162bd145f8d47f53eae742aabca6b3bb — kind-pasteur-2026-05-30-S2: formalize unordered bucket balance layer
- https://github.com/eliottcassidy2000/math/commit/a5b4839da2a1752a6094d017c583be131bad795d — kps-2026-06-22-S30: measure-level D(E)<=p0(E) formalized (LRCDenseCovers extended)
- https://github.com/eliottcassidy2000/math/commit/52644929bdb8df9890905bce78997503490d3d9b — mac-mini-2026-07-06-S28: mediant-attainer TRICHOTOMY -- F(N)={1..N}\{N-1}u{3(N-1)} gap member <=> N=1 mod 6 (verified N=5..30); crux N=12 fails BY PARITY (even => 3/35>2/25) not 38=2*19 compositeness; binder in {2,3,5} @ Q in {3N-1,3N,3N+2}, speed-2 killed by even Q; S27 prime hyp REFUTED; HYP-4572 CONFIRMED
