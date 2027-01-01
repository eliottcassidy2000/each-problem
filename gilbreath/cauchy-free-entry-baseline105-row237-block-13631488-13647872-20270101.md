# Base-guard-only free-entry row-237 test, first contiguous block

Following [the worst-site baseline-only result](https://github.com/eliottcassidy2000/each-problem/commit/344b07d58b07dac126df970948368430085e3911), scan the original single-53 region directly with base guards G=105. Preserve dyadic half-gap bands, free unit entry/exit and 500-gap collars. Use the original C++ with G=105, correct forward phase y=(x+2*g)%G, and strengthen the alert to if((bad||high>=237)&&i>=R), guarding both depths 237 and 238.

Arguments 13631488 13647872 yield

    PASS 13631488 13647872 127 13635202 501554 57644759 41301503

All 16,384 targets in this first block have row237 and row238 binary in the weaker language. The maximum nonbinary depth is 127. This is a first contiguous base-guard region, not yet a proof that the extra guard is redundant throughout all 1,048,576 stronger-guard targets. Next block starts at 13647872. No global conjecture claim.
