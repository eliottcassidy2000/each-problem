# The rounded-lap carry bank has a maximal drift tail

Work in the two charts of the [block drift hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/95be2d82524091f6b127297306468edbe1f33cc3). Fix a horizon h, an initial |s|≥h, and Q=3^|s| modulo 4^h. Let G_i(B) be the average displacement after i uniform ternary inputs with initial B fixed. Under uniform B mod 4^h, G_i is a martingale as its base-four digits are exposed, with increments bounded by 1/3. Thus

    Pr_B(max_{i≤h} |G_i(B)|≥x) ≤ 2 exp(-9x²/(2h)),
    E_B G_h² ≤ h/9.

Fix the first i rounded symbols. Varying B by 4^i d fixes all the first i parity-pair labels and Q updates. Along this fixed prefix each carry update has odd affine numerator slope (3^j or 3) and divides by 4, so the variation in B_i is an odd multiple of d. The four children of a residue modulo 4^i therefore run through the four new parity classes for every fixed next symbol. Their displacements -1,0,0,+1 average to zero. At fixed B and prefix the three possible next symbols omit one class, so their drift is at most 1/3 in magnitude. Averaging prefixes proves the martingale and increment claims; stopped exponential Azuma and orthogonality give the estimates. Exact evaluation of all 2,710,704 word/state/sign combinations through h=4 also verified both one-increment claims on every four-child fiber.

Moreover, for every prescribed full rounded word, initial B mod 4^h is in bijection with its h named parity-pair labels by the same four-child argument. Conditional on the whole word, a uniform initial carry has iid displacements of law (1/4,1/2,1/4) on (-1,0,+1). This is not an independence claim for a fixed carry.

## What actual entrance control would suffice

For a sampled carry law ν at fixed chart and Q, let K be its relative entropy to the uniform carry law, in nats. The maximal tail or exponential martingale bound gives ν(max |G_i|≥x) ≤ (K+log 2)/log(1/p), where p is the corresponding uniform probability (if p=0, the event is empty). This follows by data processing onto the event indicator and binary entropy ≤log 2. Thus K=o(h) suffices for sublinear drift in probability on the sampled bank, even without a pointwise density-ratio bound. The sufficient entropy condition is not proved for real entrance distributions. It does not control the worst carry. Neither rounded return rate 3 nor ordinary Collatz follows.

## Archive comparisons

- [Cooperative swap geodesic precedence](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973): fixing the prefix makes its local continuations exact. In the carry problem there is a four-child bijection, not mere precedence.
- [Simultaneous Stepanov–Smith budgets](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836): the useful occupancy statement is fiber by fiber, not a global average.
- [Kummer sign lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): a finite bank can be full without its physically compatible successors sampling it.
