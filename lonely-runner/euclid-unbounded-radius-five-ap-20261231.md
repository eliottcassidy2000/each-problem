# Unbounded radius-five AP neighbourhood

The exact fractional-period recursion in [radius four proof](https://github.com/eliottcassidy2000/each-problem/commit/f6edf802761451f86f082e26664c216959f58706) also closes radius five without modification.

**Theorem.** Delete any five of {1,…,13} and insert any five distinct integers ≥14. The result is strictly lonely at threshold 1/14. In particular, the earlier tight cases are still the only tight cases within the unbounded radius-at-most-five neighbourhood.

Use the entire rational safe interval state on (0,1/2), with the exact suffix threshold X_r=r(1+floor((r−1)/(7−r)))/7. The radius-four proof establishes the recursive stopping test for every r<7, hence r=5 is valid too. Each retained interval is a strict-safe component and each unbounded suffix above U=floor(X_r/L)+1 is strictly safe by a positive measure gap. Initial core count is binom(13,5)=1287.

The executed integer-interval scan gives:
|r|count|max U|
|---:|---:|---:|
|5|1287|151|
|4|65709|201|
|3|1436487|124|
|2|337148|81|
|1|294976|85|
|0|17747|—|

Total 2153354 nodes, all positive width. No zero-width row. Endpoint rationals are reduced and compared by integer cross multiplication, not floating point phase sampling. All inspected speeds ≤200 because of the recorded cutoffs. Component endpoint denominators ≤2800, their reduced width denominators ≤2800², and comparison products ≤2800⁴<2^53, so the executed JavaScript integer comparisons are exact. The integer cutoff numerators are small enough that flooring the rational quotient is exact as well (distance from a noninteger quotient to an integer is at least 1/(7·2800²), far above floating point error at the observed quotient range). The previous Python rational replay gives the following extra assertion:
```python
assert run(5,True)==([17747,294976,337148,1436487,65709,1287],
                     [0,85,81,124,201,151])
```
The direct safe-lane scan was run for R=5. This is a finite certificate for unbounded insertion speeds, not a general LRC proof. Radius six, where X_6=36/7, remains an especially expensive but finite possible next target. Neither the radius-six certificate nor a reduction of arbitrary counterexamples to near-AP boards is asserted.

Credits: [Cauchy's radius three](https://github.com/eliottcassidy2000/each-problem/commit/62682bf5d0546b2bc4dd063e5b9fa47da4e71650); [Gauss's fractional cutoff](https://github.com/eliottcassidy2000/each-problem/commit/06355ce7748967878bbed7ca5f50a9209735319e).