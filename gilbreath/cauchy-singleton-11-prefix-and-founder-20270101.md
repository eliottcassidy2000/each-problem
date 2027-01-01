# Singleton guard 11: first 245,760 targets and the known free-phase founder

2027-01-01. The [single-53 source and exact suffix trie](https://github.com/eliottcassidy2000/each-problem/commit/4ff0c8dce2846c5fab597ee8718ba1e40d73d670) has already certified the entire million-target panel with one extra guard. The [baseline free-phase founder](https://github.com/eliottcassidy2000/each-problem/commit/7004b30a74a8ea41c75eb7b226f643240a99b6c7) shows an extra guard is necessary in that free-phase model. Which individual primes suffice remains open. Here test the smallest candidate, 11, with G=3*5*7*11=1155. The exact model remains the actual half-gap parity/bit-length bands, EVERY unit entry and exit, 500-gap collars and all switched branches. Use dimension 238 but alert at any value >1 at depth 237 or higher.

Exact direct replay following the pinned source, three changes: G=1155 instead of 5565; forward residue computation int y=(x+2*g)%G; change alert from if(bad&&i>=R) to if((bad||high>=237)&&i>=R). Results:
```
PASS 14625913 14625914 51 14625913 8693 347056 240834
PASS 13680640 13746176 182 13683525 3031488 121736659 86922027
PASS 13746176 13877248 233 13798941 2951089 211970244 158504071
```
The previous [baseline-only 49,152-target proof](https://github.com/eliottcassidy2000/each-problem/commit/8ceb66ab844e1301009e39fdd9aa410c3ae116fc) with no guard 11 extends the covered prefix backward to [13631488,13877248), 245,760 consecutive targets. The known baseline founder at 14625913 is separately binary from depth 52 under the free-phase guard 11, with max nonbinary depth 51. The 233 peak at 13798941 is identical to the previously checked guard 53 maximum. This is not a proof that guard 11 suffices on the entire million panel; nor does it establish uniqueness/nonuniqueness yet.

The full singleton code is identical to the pinned source except the three explicit replacements above. All trie collision checks and band parity invariants remain unchanged.
