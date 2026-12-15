# A scale–width lower bound on the terminal prime of a sharp tent

The [short-interval census](https://github.com/eliottcassidy2000/each-problem/blob/94540431e97808cb086d6965ad183e7d0c6c4dab/gilbreath/sharp-tent-many-prime-short-interval-width.md) yields an unconditional uniform bound
```
X ≫ (s q²)^(40/21)
```
for a consecutive-prime sharp tent of scale s, width parameter q, and terminal prime X. There is no condition that s be divisible by a fixed prime and no assumption that q grows. For sufficiently large X the census gives either L<4 X^(21/40) or L≪q log X. In both cases L≥s q(q+1), by the variation bound. The former implies the result directly. The latter gives X≥exp(c s q), which dominates (s q²)^(40/21) uniformly since s q²≤(s q)^2. No numerical entrance cutoff is asserted.

The count in this argument only needs O(q) labeled points. The version with tied endpoint flanks used in the [one-defect wheel test](https://github.com/eliottcassidy2000/math/blob/7ad5fd0dbbc31c1cb1fc41ad43a5cf1553ba009c/research/gilbreath_seven_prime_hitting_set_one_defect_robustness.md) has two extra zero increments and therefore 2q+4 labels, rather than 2q+2 for the bare signed ramp. This changes only the absolute constant in the census. More generally, if a marked prime tuple ends at X, has L≥4X^(21/40), and obeys the same span and label bounds, its interval contains at least 9L/(400 log X)−O(q) unmarked primes, by the same disjoint-interval argument. Thus a modular one-defect exception need not be anywhere close to consecutive. This does not rule out occurrences beyond the bound, or prove Gilbreath.
