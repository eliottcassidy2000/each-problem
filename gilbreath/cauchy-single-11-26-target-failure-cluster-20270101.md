# Guard 11: a sharply localized 26-target failure cluster and verified right-hand suffix

2027-01-01. After [the depth-237 passing block](https://github.com/eliottcassidy2000/each-problem/commit/64cc5614b379d1aed54324962f3e9d0619f201f8), scan one more backward block [11534336,11796480), same free-entry/exit 500-gap collar model, G=1155, bit-length/parity bands and exact suffix trie. Original fail-fast replay returned ALERT 11660789; a second scan starting 11660790 returned ALERT 11660843.

To count every failing target in the original block, change the guard-11 compiler's if(bad&&i>=R){cerr<<"ALERT "<<i<<endl;return 2;} to if(bad&&i>=R){cerr<<"BAD "<<i<<endl;} and change stdout label PASS to SCAN. No other logic is changed. Continuing is legitimate because emit at depth D=238 records bad if z>1 then returns without using an old suffix at depth D; any next depth-D difference reads only the preceding depth D-1. Truncation at D therefore does not affect subsequent target checks. Table caches are timestamped per physical target, and a cached failing call can only be reused after its first within-target occurrence already set bad.

Exact full scan:
```
SCAN 11534336 11796480 238 11660789 613880 263967338 211388093
```
All 26 failing target indices:
```
11660789
11660843 11660845 11660847 11660849 11660851 11660853
11660855 11660857 11660859 11660861 11660865 11660875
11660877 11660883 11660885 11660887 11660889 11660891
11660893 11660895 11660897 11660899 11660901 11660903
11660905
```
They occupy the 117-site closed interval [11660789,11660905]. Outside that cluster all targets in the full block passed in the free-entry model; this does not mean the actual prime sequence fails. Nor does the finite cluster establish that any particular one of these admissible nonprime tapes simultaneously witnesses all 26 failures.

The suffix [11660906,11796480) was separately checked by the ORIGINAL fail-fast code, with a fresh independent left collar:
```
PASS 11660906 11796480 201 11775475 519484 144273264 112983539
```
Final trace:
```
through 11730944 size 1967 max 191 at 11660916 peak 519484 total 81669187 visits 62897233
through 11747328 size 123 max 191 at 11660916 peak 519484 total 96749567 visits 74612366
through 11763712 size 370 max 195 at 11763440 peak 519484 total 113764200 visits 88403118
through 11780096 size 126 max 201 at 11775475 peak 519484 total 126198209 visits 99108436
through 11796479 size 229 max 201 at 11775475 peak 519484 total 144273264 visits 112983539
```
The contiguous certified final interval is [11660906,16777216), length 5,116,310, with maximum nonbinary depth 237 at 11911924. The immediately preceding target fails in the original free-entry scan; a separate smaller collar could enlarge the set, not establish the absence of the counterword in that original admitted bank. This is not a proof for all earlier targets or prime gaps, and no claim that the guard is globally sufficient.
