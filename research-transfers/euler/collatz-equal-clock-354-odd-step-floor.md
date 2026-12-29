# Equal-clock Collatz: at least 119 odd steps per block

Combine the [unique-clock deduction](https://github.com/eliottcassidy2000/each-problem/commit/39c0cd17b9819ac3b718c955d1c85fc90810bbf4), which uses [Barina’s verified 2^71 convergence range](https://link.springer.com/article/10.1007/s11227-025-07337-0), with an exact maximum numerator bound. For any positive nontrivial cycle of q≥2 equal-clock blocks, h≥119. Thus the three-type 012 cycle would have at least 357 odd steps. This only concerns equal-clock decompositions with q≥2, not arbitrary Collatz cycles or divergent orbits.

For a block with h odd steps and K total valuation, write B=3^h,E=2^K. Its numerator is 3^(h−1)+Σ_(i=1)^(h−1)3^(h−1−i)2^a_i, where a_i≤K−h+i. The largest numerator is consequently
```
N_max = 3^(h−1) + E(3^(h−1)−2^(h−1))/2^(h−1).
```
At the maximum block endpoint x, its predecessor is at most x, so Ex≤Bx+N_max. Hence every block endpoint is at most N_max/(E−B). Independently, every vertex of a nontrivial positive cycle must be at least 2^71 by the published verification bound.

At the unique admissible clock K=ceil(h log₂3), the upper endpoint bound is <2^71 for all h≤118, checked by the following complete integer replay. In this finite range the largest floored bound is 1,869,814,306,922,838,565,777 at h=116. The simple height test does not exclude h=119, so 119 is the first not discharged by this combined test and not an asserted occurrence.

```python
def cap(h):
    B=3**h
    E=1<<B.bit_length()
    t=1<<(h-1)
    return ((B//3)*t+E*(B//3-t))//((E-B)*t)
assert max((cap(h),h) for h in range(1,119))==(1869814306922838565777,116)
assert all(cap(h)<2**71 for h in range(1,119))
assert cap(119)==2539683296841365803112>=2**71
```
No new verification of ordinary Collatz seeds is used. This replaces the expensive fixed-length three-carry check in this range once the cited unique-clock lemma and published verification bound are imported.
