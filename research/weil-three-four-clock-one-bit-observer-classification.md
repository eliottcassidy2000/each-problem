# One-bit observers: finite decoding is not always causal decoding

The four-site directed clock S→E→D→I→S, with shortcuts S→D and E→I, has three return words: D=SEDI, I=SDI, F=SEI (each includes its initial S and omits the next S). A complete history concatenates these words; initial reset and finite terminal boundary are known. A binary state observer assigns one bit to each site; complement globally to make S=0.

If E and D have equal bits, the two shortcuts have identical length-three words, so finite decoding is impossible. If E and D are distinct, all four assignments give uniquely decodable finite histories. Entire classification, in order (E,D,I):
- (0,1,0): words 0010,010,000; prefix-free.
- (0,1,1): words 0011,011,001; sole proper prefix ambiguity 001 is resolved by one following bit since all words start 0 and the fourth bit of 0011 is 1. Terminal boundary resolves a final 001.
- (1,0,1): words 0101,001,011; prefix-free.
- (1,0,0): words 0100,000,010; unique finite decoding, but no finite delay on all infinite histories.

Proof for the last case: after aligning unequal initial words, the only residual is 0 (010 is prefix of 0100). Comparing that residual against the next codeword gives residuals 100,00,10. Residuals starting 1 cannot match any word or prefix; 00 matches 000 and returns residual 0. The reachable residual graph never reaches empty, hence two distinct finite histories cannot coincide (cancel common leading words and follow residuals). Yet infinite histories D I I I ... versus F I I I ... give exactly the same infinite bit stream 010 followed by zeros. The residual cycle is an actual indefinitely deferred distinction. Both histories have initial S and valid directed returns.

Therefore the one-bit alphabet suffices for all finite complete histories with exactly four of the eight normalized state assignments, but only three are lossless on infinite streams. In two cases decoding is instantaneous at word completion, one requires one-bit lookahead, and one relies essentially on the terminal boundary. This is finite recognizability without uniform online observability. No inference about psychological abilities or Collatz convergence.
