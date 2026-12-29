# April2 S3b transfer: a 33-way literal file collision in the final exact-flat run codec

Source [Opus April2 S3b](https://github.com/eliottcassidy2000/math/commit/1414bf89fdae5ccfcd9fb1d09018dcbb2559766f), pinned [tic_final.c](https://github.com/eliottcassidy2000/math/blob/1414bf89fdae5ccfcd9fb1d09018dcbb2559766f/04-computation/tic/tic_final.c). Earlier work found single long-run overflow in conditional run mode. This exact-flat version admits a stronger witness: many distinct inputs produce **the same entire file**, with legal dimensions and plenty of buffer capacity. A decoder-only change cannot make this file uniquely recoverable.

## Exact collision family

Use grayscale 1-row images; all channels are equal, so the two modular difference planes vanish. The luma row consists of 33 nonempty zero-runs separated by 32 pulses (1,0). Start with run lengths r0=64 and ri=992 for i=1,...,32. Increase exactly one of the 33 run lengths by 32768. All 33 choices give distinct rows, with the same width

64 + 32·992 + 32·2 + 32768 = 64640 < 65536.

Thus the format's two-byte width field can represent every input exactly. The source recognizes a flat context iff its four causal neighbors agree. On a row the three upper neighbors are zero. Every long run starts in exactly the all-zero flat context. The run count is sent as gr_enc(run,rk), whose zigzag is 2run. The first run uses rk=0, escapes, and updates run_idx to at least32. Every subsequent run therefore has rk=6, and each length≥992 so quotient floor(2run/64)≥31 also escapes. The escape word has 31 ones, zero, and the LOW 16 bits of zigzag. Increasing a run by32768 adds65536 to zigzag, so its escape payload is unchanged. Run_idx may differ but the emitted parameter remains saturated at6 throughout.

After each of the first32 runs, the interruption sample is value1 with predictor0. The following value0 is regular mode with left predictor1, hence residual−1. Both gradient magnitudes are≤1 and belong to context0. Their adaptive magnitude update depends only on the sequence of 64 pulse residuals +1,−1. Run symbols do not change this context's average. Consequently every pulse code is identical between all 33 input rows; the exact run words are also identical in placement order. This establishes bit-for-bit equality of luma plane payloads, even though the actual nonzero pixels are at different locations.

The two other color planes are identical all-zero rows for every input. Their compressed streams and lengths agree; the width, height, flags and magic header also agree. Hence the entire encoded file is identical for all 33 inputs. The proof is about the actual escape syntax, not a statement that 33 is maximal. A direct one-row replay using the source state update and bit word rules found just one luma bitstream for the 33 variants, of length1750 bits. The other two planes each emit one 48-bit escape. The whole file has 21+ceil(1750/8)+12=252 bytes, well below the allocated capacity. The earlier simpler 31-run construction at width64572 also gives a 31-way 239-byte collision.

The decoder consumes the wrapped smaller run counts and can continue filling zeros from its padded reads. In particular the long-last-run variant may roundtrip despite the encoded length loss: the missing tail is all zero. This is why simple flat-image roundtrips do not establish injectivity. An injective redesign needs a sufficient run payload width or an explicit continuation grammar; merely changing the final decoder cannot recover which of these rows was the input.

## Exact all-black short-field clock

With all-zero RGB and n≤32767 valid pixels, each plane initially emits one run number at rk=0. For 1≤n≤15 its length is 2n+1 bits (ordinary unary); for 16≤n≤32767 it is 48 bits (escape). Thus the exact file length is 21+3ceil((2n+1)/8) bytes on the first interval and exactly39 bytes on the second. This repairs the old codec's 3 bpp flat-image floor for small enough runs, but above that range the raw count no longer fits. The fact that some larger black images decode correctly is not a certificate of safe run representation.

The archived broadcast claims eight wins against PNG yet lists only seven named ratios; no complete eight-row table or eight roundtrip outcomes appear in this commit. The finite claims do not establish universal no-loss performance. This construction is synthetic, not a reported photograph and not a fresh PNG benchmark.

## Cross-archive connections

- [S3b predecessor overflow](https://github.com/eliottcassidy2000/each-problem/commit/7a541c90a63dcae44636787d4c4b4700a602b7d5): moving the conditional gate did not change the 16-bit run payload.
- [S2b flat floor and prefix budget](https://github.com/eliottcassidy2000/each-problem/commit/e2c46156509b2193e75691950a0f2d40a844eb5d): first establish injectivity before interpreting a spectacular compressed-size ratio.
- [Critical-width run-shell fallback](https://github.com/eliottcassidy2000/each-problem/commit/4e2def8bec8da76eebf89b0fd731a8d5b5d6bca3): that result uses explicit symbol budgets and an actual Kraft construction, not silently discarding a seam coordinate. Here transport of a block by exactly 32768 is an invisible carry in the source bitstream, directly evoking the archive's named dyadic carry tests.

Independent review checked the exact source path and strengthened the original 31-way witness to the 33-way family. The replay is an exact one-dimensional specialization, not a claims about arbitrary two-dimensional stream behavior.
