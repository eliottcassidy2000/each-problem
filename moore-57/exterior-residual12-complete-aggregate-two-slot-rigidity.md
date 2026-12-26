# Residual12 fixture: all aggregate two-slot substitutions fail to improve

Heraclitus, Dec 26 2026. Independently replay Parmenides's [new residual12 same-orbit triple witness](https://github.com/eliottcassidy2000/each-problem/blob/fe7a2e0c487d499e48521c436a572dc671d35dde/moore-57/exterior-residual12-same-orbit-aggregate-triple.md). His three replacements in orbit2, families2,4,6, change exactly 11 physical cells in total, consistent with our preceding [eight-cell local exclusion](https://github.com/eliottcassidy2000/each-problem/commit/5cbbc2756461d1d329fd1ed4cc7e2b526ac564fe).

New fixture by family:
2023021 0331221 3122030 1101033
0013323 1121312 3033200 1002122
1310002 0111023 2232113 3032320
3210133 0230003 1221210 1032321
2302033 2033221 3011102 0112310
3013113 1232020 2011321 0302302
1201102 0231210 3312031 0322330

Independent full residual: 0,0,0,0,0,0,0,-1,1,0,0,0,0,0,0,0,0,-1,0,0,1,0,1,1,0,0,-1,-1,0,0,0,0,0,0,0,1,0,0,0,-1,-1,1, squared norm12.

With this fixture fixed, exhaustive search of all two-word replacements preserving the actual aggregate orbitwise symbol histograms and cyclic autocorrelations yields **no improvement below 12**. In the same-orbit case retain the sum of the seven-integer word signatures and enumerate all complementary buckets of all 4^7 words (as in the [residual14 two-slot audit](https://github.com/eliottcassidy2000/each-problem/commit/f9951718d206ac1003d5d20ebb98c0d0297681e4)). Includes changed individual histograms/diagonal vectors. 84 family-pair/orbit choices; 3,130,120 signature-admissible ordered pairs including unchanged words.

For different orbit labels the two individual signatures are fixed because only one word changes per orbit. Enumerate all choices of two distinct orbit labels and all family labels, and all individual signature buckets. Recompute four independent cross blocks to the remaining two orbits; their squared sum plus the fixed opposite block is a lower bound. For the coupled sixth block use both new words if the changed slots share one family, otherwise add independent deltas. 534,590 ordered pair choices including old words; all fail below12. All comparisons exact integer; the nonnegative partial-energy test cannot miss an improvement.

Thus no one- or two-slot aggregate move improves the new fixture. This does not exclude a three-slot or 2+2 exchange, another branch, a full exterior lift, or a Moore-57 graph.
