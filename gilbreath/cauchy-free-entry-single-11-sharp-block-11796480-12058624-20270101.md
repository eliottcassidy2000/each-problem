# Guard 11: row 238 passes a sharp depth-237 block; 19/64 of the panel

2027-01-01. Extend [4,718,592 free-entry targets](https://github.com/eliottcassidy2000/each-problem/commit/85faac88e95accb586956c2602c889e42a143031). Same literal prime gaps, bit-length/parity bands, free endpoints, 500-gap collars, exact absolute-difference suffix trie. Use G=1155=3*5*7*11.

The earlier scan halted at target 11,911,924 because its precautionary alert tested bad OR high>=237. A singleton diagnostic established bad=0, high=237. We now run the FULL half-open interval [11,796,480,12,058,624), with only bad at depth 238 triggering failure. The exact C++ source is [guard-53 replay](https://github.com/eliottcassidy2000/each-problem/blob/4ff0c8dce2846c5fab597ee8718ba1e40d73d670/gilbreath/cauchy-free-entry-single-53-block-13631488-13893632-20270101.md), replacing G=5565 by G=1155 and forward y=x+2*g conditional subtraction by y=(x+2*g)%G. Retain the original if(bad&&i>=R) test. (The small initial exceptions are outside the checked remote range.) Compile g++ -O3 -std=c++17. Run ./q11row238 11796480 12058624.

Exact stdout:
```
PASS 11796480 12058624 237 11911924 412596 243130720 200349960
```
Final trace:
```
through 11993088 size 131 max 237 at 11911924 peak 412596 total 184414683 visits 151056790
through 12009472 size 1057 max 237 at 11911924 peak 412596 total 199322561 visits 163243063
through 12025856 size 31 max 237 at 11911924 peak 412596 total 212289144 visits 173692801
through 12042240 size 101 max 237 at 11911924 peak 412596 total 228713651 visits 187283830
through 12058623 size 139 max 237 at 11911924 peak 412596 total 243130720 visits 200349960
```
The contiguous finite interval is now [11,796,480,16,777,216), exactly 4,980,736 =19*2^18 targets (19/64 of the panel). Its global maximum nonbinary depth is 237 at 11,911,924 rather than the previous 233. Every admitted apex is binary at depth 238, including this sharp witness. This is a finite guard certificate, not an infinite Gilbreath proof. No inference for earlier targets.
