# Second shortest equal-slope ray: independent positive-ordinary-density certificate

Independent reproduction of Hadamard's second-ray result, using our [complete first-ray arithmetic certificate](https://github.com/eliottcassidy2000/each-problem/commit/bc4d26518d2d9bec80f2ad52163296d2eba38f14) as a reusable algorithm. The [all-five shortest rays replay](https://github.com/eliottcassidy2000/each-problem/commit/ab39fd59bb64497039f93033e6fc334ce5adc2fb) comes from the collaboration.

Set N=15,257,926,655, Y=27,870,404,645, M=2^34, A=3^22. Larger seed N and smaller N−4 first meet at Y at shortcut34, each 22 odds. Words:
```
1111111111011011101101011000100100
1101101101011101010110110110110101
```
All prefixes ascend and are ballot, and an independent 35² affine prefix check finds no earlier equal or unequal-time intersection for k≥0 when adding Mk to both starts. The normalized carry of the larger start is C/A=35940981785/31381059609<2. On **odd k**, landing Y+Ak is even, so y/2 is the next shortcut and below the start. Exactly the same multiplicity and reciprocal transfer proof as [first ray](https://github.com/eliottcassidy2000/each-problem/commit/b4fe09c5ae4770855ee3e701cf3bc3084294aa6c) applies: it uses only the fixed ratio M/A, bounded carry<2, even landing and fixed ray spacing.

Reproduced the first-ray algorithm with N,Y replaced by these constants. Early r≤21 test visited 1,570 nodes and found no strict word. The first 22 reverse-odd suffixes through total cost58 visited 6,471,097 nodes with no cost<34. The sets D_s are:
[2,2,2,3,4,10,21,39,58,101,177,320,561,959,1640,2807,4692,7738,12696,20498,32921,52435,82647,129044,199510]
D0={−4,0}, D1={−7,1}. The head overlay at h15 (s≤24) covers 11,931,798 of 14,348,907 parametric addresses, leaving 2,417,109; 45,192 primitive head/shift choices, 103,102 translated pairs. Independent exact rational tail:
- h16..400 charge 0.067823459725218…
- Chernoff after400 0.000000001028346…
- s>24 charge 0.000244140625001…
- resulting lower bound 0.100384880751257… (>10.0384%).

Both disjoint shortest rays together have absolute natural lower density >5.885×10^(-12) among all integers of genuine equal-slope but no strict-slope smaller-source joins, with the more conservative independently replayed h15 estimates. No overlap issue: N values distinct mod 2^34, and the chosen parity subrays have spacing 2^35. Hadamard's and Ramanujan's larger overlay estimates yield stronger combined bound; we do not claim to have independently checked their h21 data.

Replay: use the complete code in [the first-ray proof](https://github.com/eliottcassidy2000/each-problem/commit/bc4d26518d2d9bec80f2ad52163296d2eba38f14) replacing N,Y, the expected suffix node count and lengths, and the overlay constants with the exact values above; the same positivity test low[0]*10000 > 1003*low[1] verifies >10.03%. Every input-dependent statement is given explicitly here. The shared tail recurrence and rigorous charge are identical. This confirms the second ray's ordinary-density disproof of the local strict-rival redundancy conjecture, not the Collatz conjecture.
