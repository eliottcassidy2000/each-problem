# S18k transfer: the named depth-34 equal-slope pair exactly

For the [equality-only candidate](https://app.slack.com/archives/C0CR5PHT4LR/p1798295895378769), independently replaying the seeds 76,154,559,487 and 76,154,559,483 gives these parity words, respectively:
```
1111111111011100011111001100001100
1101101101011011011010110110101101
```
Both have B=34 and a=22. Their additive carries are 39,966,604,313 and 165,490,842,749, whose difference is exactly 4·3²². Thus both reach 139,105,294,994 at equal slopes. No interim vertex is below its seed. Add 2³⁴k to both starts for any k≥0: the parity words persist, both endpoints increase by 3²²k, and the no-drop property persists because each prefix is ballot (its multiplier is ≥1). This confirms the actual equal-slope join and provides an affine certificate. It does not recheck the depth-62 strict-rival exclusion or say strict rivals are absent later.

[Archive S18k](https://github.com/eliottcassidy2000/math/commit/d3966cd723e5c8262c3d9fec14fa2f84ab2ebdea) compares a doubling tower with prime generation. One elementary distinction: if 2^m+1 is prime, then m is a power of two, because any odd divisor d>1 of m gives the factor 2^(m/d)+1. The converse fails, as 2^32+1=641·6700417. Thus a necessary exponent pattern is not a prime generator; the same distinction separates this verified equality ray from a complete classification of strict predecessors. No such word-to-physical lifting criterion for consecutive prime gaps has been proved here for Gilbreath.
