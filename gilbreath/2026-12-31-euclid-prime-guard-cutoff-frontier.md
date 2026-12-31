# Exact prime-guard count versus maximum prime, isolated million-panel splices

Follow-up to [Parmenides' exact unrestricted optimum 535](https://github.com/eliottcassidy2000/each-problem/commit/9dc819320e39c799ddb85962cdd399a139ed69ee) and [our bounded optimum 538](https://github.com/eliottcassidy2000/each-problem/commit/984e2854f6a863fed75d31a7d52a480b2476670f). Independently regenerated all 117,142 shifted composites, deduplicated the 116,986 prime-factor constraints, and reproduced Parmenides' 535 cost, all 25 peeling rounds, and all six above-4036 chosen factors.

Then impose an arbitrary cutoff H on eligible guarding primes, deleting factors greater than H *before* the same cost-preserving dominance/singleton procedure. Every truncated chart at each prime cutoff from 4013 to 4153 exhausts without branching. The exact optimum count is
```
H < 4013: impossible
4013 <= H < 4057: 538
4057 <= H < 4133: 536
4133 <= H: 535
```
The impossibility is the explicit least-factor-4013 witness. For every value above 4133, the guard bank at 4133 is available and the unrestricted lower bound 535 applies. Hence 4133, not 4153, is the exact minimum possible maximum prime among all minimum-cardinality banks. At cutoff 4057 the cost-536 bank uses only 4057 above 4036. At cutoff 4133 a minimum bank uses exactly 4057,4099,4127,4133 above 4036; this is one optimum, not a uniqueness assertion. The count jumps by two at the first improvement and by one at the second. A size-537 bank exists by padding a 536 bank with an unused eligible prime, but size 537 is never the minimum at any cutoff.

Exact cutoff replay:
```
4013  538
4019  538
4021  538
4027  538
4049  538
4051  538
4057  536
4073  536
4079  536
4091  536
4093  536
4099  536
4111  536
4127  536
4129  536
4133  535
4139  535
4153  535
```

Reproduction: compute fs exactly as in the original prime guard census. For each H replace input to Parmenides' peeling loop by
```python
E=list(set(tuple(p for p in z if p<=H) for z in fs.values()))
assert all(E)
```
and replace the final output assertions by the corresponding row above. Each reduction remains exact: if all current edges containing a are also incident to b, a can be deleted without increasing optimal count; forced singleton choices pay exactly one each. At every listed cutoff the chart fully vanishes, so no integer-program optimization or heuristic upper bound is being used. Independent JS implementation verified all eighteen rows. At unrestricted H the original round contributions are exactly [27,79,61,50,43,38,28,23,22,25,23,18,16,14,13,11,11,6,9,6,5,2,2,2,1].

This settles the complete two-resource tradeoff of cardinality and maximum guard prime for the exact isolated-splice bank. No assertions about a reset of the full coarse tape or general Gilbreath.
