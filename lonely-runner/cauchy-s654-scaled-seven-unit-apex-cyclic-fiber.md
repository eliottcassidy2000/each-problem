# S654: lifting the exact LRC14 apex certificate through nondivisible clocks

[Actual S654](https://github.com/eliottcassidy2000/math/commit/22c580d70f20a35514cd120b183f17fd00bc8d16) retained parity and apex divisibility in the carry coordinates. The [later exact all-height seven-unit apex theorem](https://github.com/eliottcassidy2000/each-problem/commit/ddcafdd7d183f6593fae47cb930fdba99444c93d) proves M>2/27 for any 13 positive integer speeds containing seven distinct elements of U=(1,2,4,5,7,8,10,11,13) and a multiple of 14, with arbitrary other positive speeds including repetitions.

Here is an extension genuinely allowing the remaining speeds not to share the scale of the core. Let g>=1, suppose 13 speeds contain g times any seven distinct members of U, and one further speed divisible by 14g. For each speed w NOT divisible by g, put q_w=g/gcd(g,w)>1. If
```
sum_{g not dividing w} (floor(4 q_w/27)+1)/q_w < 1,
```
then M>2/27. In particular this holds whenever every such q_w>=16, or whenever all prime factors of g are >=11 (g=1 included vacuously). Thus the scaled canonical seven-unit/apex core with scale a prime >=11 is strict-safe with **arbitrary five additional integer speeds**, even if the full 13-speed gcd is 1. This is not the trivial common-scaling case.

## Proof
Take only the speeds divisible by g and divide by g. They contain the required seven-unit/apex core. If fewer than 13, pad to 13 with duplicates (allowed by the cited exact theorem). Pick s with distance strictly >h=2/27 for each of these divided speeds. On the g times t_j=(s+j)/g, j=0,...,g-1, all the divisible speeds have exactly the same safe fractional phases.

For a nondivisible speed w, these times give a translated uniform q_w-point grid, each point repeated g/q_w times. The closed bad arc of distance <=h has length 2h=4/27. It contains at most floor(4q_w/27)+1 of the q_w grid points, including equality endpoints. The proportion of excluded times is at most the summand stated above. Union bound across at most five such speeds leaves one j under the strict hypothesis. At that literal time all 13 distances are >h.

For q>=20, 4/27+1/q<1/5, which bounds the summand. For q=16,17,18,19 the summand is 3/q<1/5. For q=11 or13 the summand is 2/q<1/5. Every divisor >1 of a number all of whose prime factors are >=11 is either 11,13, or >=17. With at most five nondivisible speeds the strict sum bound follows. This is a finite cyclic lifting argument, not average independence of runner phases.

The criterion also permits mixed small denominators when their exact summed charges are below one. Equality of the charges is not decided: physical overlaps may make the union smaller, and the condition here is sufficient rather than necessary. No assertion that all LRC14 configurations satisfy the core hypothesis.

Three lenses: [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The new object is the physical finite fiber of times over one verified safe base time, not another bounded carry sample or an unrestricted LRC result.
