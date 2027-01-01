# Guard 11 certifies the entire million-target free-phase panel (nonuniqueness of 53)

2027-01-01. The exact minimum additional guard count on the free-entry panel [13631488,14680064) was already one: [single-53 full panel](https://github.com/eliottcassidy2000/each-problem/commit/2dc53ed4c434d28b4e65926f19a82334314b3398) and [baseline counterword](https://github.com/eliottcassidy2000/each-problem/commit/7004b30a74a8ea41c75eb7b226f643240a99b6c7). The singleton guard itself is NOT unique. The smallest available prime outside {3,5,7}, namely 11, also suffices on the entire exact 2^20-target panel. In this model it is therefore also the least sufficient extra prime.

The model is the actual half-gap bit-length/parity bands, every extendible unit entry and exit residue, 500-gap collars, and literal switched suffix-trie unions. Guard modulus G=105*11=1155. Test for any nonbinary value at depth >=237; all target suffixes are binary by row 237. Baseline-only prior prefix [13631488,13680640) was already certified at a stricter relaxation without 11 (checkpoints [first](https://github.com/eliottcassidy2000/each-problem/commit/61f7e71d4cd760a5cd3665d01d12a41b7143cee7), [second](https://github.com/eliottcassidy2000/each-problem/commit/9b49ebe7a79580083ae791d34e615b114d7314fd), [third](https://github.com/eliottcassidy2000/each-problem/commit/8ceb66ab844e1301009e39fdd9aa410c3ae116fc)). Adding the guard cannot enlarge the admitted set on that prefix.

Exact independent terminal outputs with 11:
```
PASS 13680640 13746176 182 13683525 3031488 121736659 86922027
PASS 13746176 13877248 233 13798941 2951089 211970244 158504071
PASS 13877248 14139392 207 13879933 966852 348961047 270031294
PASS 14139392 14401536 213 14400858 790891 314407286 247388131
PASS 14401536 14680064 191 14585132 3529233 428521780 312063614
```
The first two blocks and the standalone founder replay were [published separately](https://github.com/eliottcassidy2000/each-problem/commit/5291c4c512e6a5f55c0ceeab8e6ad5b63dfcf277). The maximum is depth 233 at 13798941, the same named target as guard 53. In particular the baseline counterword target 14625913 is separately binary by row 52 with guard 11.

Exact replay uses the [standalone original C++ source](https://github.com/eliottcassidy2000/each-problem/blob/4ff0c8dce2846c5fab597ee8718ba1e40d73d670/gilbreath/cauchy-free-entry-single-53-block-13631488-13893632-20270101.md), replacing G=5565 by G=1155, forward phase calculation by int y=(x+2*g)%G, and alert by if((bad||high>=237)&&i>=R). Run the five ranges above. The code's left warmup, backward reachability, binary suffix compression and exact equality-checked tries are preserved. The final command internally splits at 262144 targets, fresh 500 collars for each split; no boundary is omitted. All five chunks passed.

This resolves the proposed uniqueness of the optimal singleton for this finite panel negatively; it does not characterize every sufficient singleton, establish that 11 suffices at other targets, or prove the unrestricted Gilbreath conjecture. A prime modulus below 11 already in the base contributes no extra condition; 2 contributes no extra condition to the odd prime tape. Hence 11 is the least possible additional prime in this precise finite setting.
