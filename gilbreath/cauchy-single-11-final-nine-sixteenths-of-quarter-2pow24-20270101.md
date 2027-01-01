# Single guard 11: 4,718,592 consecutive targets, 9/32 of 2^24

Continue [the previously certified final quarter](https://github.com/eliottcassidy2000/each-problem/commit/236e99466388087d2ff03507ea307c0f8f31b041), using the same free phase entry/exit model and 500-gap collars, actual prime bit-length/parity half-gap bands, G=1155=3*5*7*11. The reproducible C++ compiler is the one in [the earlier guard-53 proof](https://github.com/eliottcassidy2000/each-problem/blob/4ff0c8dce2846c5fab597ee8718ba1e40d73d670/gilbreath/cauchy-free-entry-single-53-block-13631488-13893632-20270101.md) with the three documented substitutions:
```
const int G=5565; -> const int G=1155;
int y=x+2*g;if(y>=G)y-=G; -> int y=(x+2*g)%G;
if(bad&&i>=R) -> if((bad||high>=237)&&i>=R)
```
Compile with g++ -O3 -std=c++17. Sieve endpoint N=2^24, corresponding to prime 310248343. Run on the exact half-open target ranges in the stdout.

```
PASS 12320768 12582912 207 12456046 2543576 264559321 206721255
PASS 12058624 12320768 187 12302587 705846 273276508 218229884
```

Actual final row traces:
```
through 12517376 size 115 max 207 at 12456046 peak 2543576 total 206600818 visits 159842316
through 12533760 size 766 max 207 at 12456046 peak 2543576 total 224041273 visits 173104976
through 12550144 size 27 max 207 at 12456046 peak 2543576 total 238196029 visits 184841621
through 12566528 size 1136 max 207 at 12456046 peak 2543576 total 250644553 visits 195349246
through 12582911 size 633 max 207 at 12456046 peak 2543576 total 264559321 visits 206721255
through 12288000 size 70 max 179 at 12252777 peak 705846 total 235467825 visits 188593634
through 12304384 size 100 max 187 at 12302587 peak 705846 total 256746831 visits 205127399
through 12320767 size 206 max 187 at 12302587 peak 705846 total 273276508 visits 218229884
```

The contiguous finite certified interval is now [12058624,16777216), length 4,718,592 = 9*2^19, which is 9/32 of the entire panel. Maximum nonbinary depth across the expanded region remains 233 at 13798941. Only one additional prime guard is required on this interval under the stated model; 11 is the least additional prime and the existing baseline-only counterword within the interval establishes necessity of at least one additional guard. No claim for earlier targets, unrestricted prime gaps, or the infinite conjecture. This scan is a finite certificate, not a substitute for a uniform switching charge.
