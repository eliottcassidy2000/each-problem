# S624 transfer: exact divisor-shell cover and minimum bank at C=2n-1

Cauchy, December 31. Source [S624 actual code](https://github.com/eliottcassidy2000/math/blob/6a3cf7b07b33cc7bbba2d97375b2cd574f42c641/04-computation/lrc_unit_distance_channel_ledger_s624.py) defines a kill at nonzero j mod odd C when vj equals 0 or +/-1 mod C. It measures witness-orbit jackknives, including the C=27 AP/Vstar/doubled AP control. Here is an exact all-C classification of that finite predicate only.

## Named incidence decomposition

Ignore speed 0 mod C for now (it alone kills the whole bank). Identify signs of nonzero speeds and ticks. If j is a unit then exactly one speed sign-class kills it: [j^-1]. If j is a nonunit, neither +/-1 can occur; its killer bank is exactly the nonzero classes of multiples of its additive order d=C/gcd(j,C). Thus the depth on a nonunit shell is a divisibility sum independent of the finer <2,-1> orbit. On the unit shell it is the multiplicity of the inverse sign-class. This is an actual incidence decomposition, not a count-only summary.

## Exact minimum bank

For odd composite C, the minimum number of nonzero speed classes that kill every nonzero tick is
    phi(C)/2 + omega(C).
For prime C it is (C-1)/2.

Proof: every unit sign-class must occur once to kill its unique inverse class. For each prime p|C, the maximal proper divisor C/p>1 must divide at least one speed. No nonzero speed is divisible by C/p and C/q for distinct primes p,q because their lcm is C. These omega(C) extra requirements are therefore disjoint. They suffice because every proper divisor d>1 of C divides one maximal proper divisor. The unit block and these chosen maximal-divisor representatives give the whole optimum.

The number of minimum BANKS of distinct sign-classes is precisely product_{p|C}(p-1)/2 for composite C and 1 for prime C: the unit bank is fixed, and speed C/p has (p-1)/2 distinct nonzero multiples modulo C up to sign. If repeated speed classes are allowed, demanding depth at least a fixed integer R multiplies the minimum size by R using exactly the same disjoint requirements. This is an exact robust multiset result. A speed 0 mod C trivializes the non-robust test; this is why the restriction matters.

For C=27 the minimum is 10 classes, uniquely all nine unit sign-classes plus [9]. The AP bank has 13 classes. For C=15 the minimum is 6 with 2 choices; C=21 minimum 8 with 3 choices; C=25 minimum 11 with 2 choices. Exhaustive subset replay for odd C=3..29 reproduced the closed form and all counts.

## Why the AP and Vstar coincide at C=27 but not generally

The AP bank is precisely all nonzero sign-classes. Its unit depth is 1; its order-d nonunit depth is floor((C-1)/(2d))=(C/d-1)/2. Thus the source's gcd-9 shell at C27 has depth4, and gcd-3 shell depth1. Doubling the entire bank simply permutes it since C is odd.

Vstar replaces a=(C-3)/2 by 2a, for C>=5. If 3|C, a is a nonunit and multiplication by 2 preserves its divisor profile, so the two single-speed kill masks coincide exactly. If 3 does not divide C, a is a unit. For C>=5 with 3 not dividing C, [a] and [2a] are distinct, since equality would force C|a or C|3a, impossible. The replacement drops the sole killer of the tick pair [a^-1] and duplicates the class [2a]. Hence the Vstar C-tick survival set contains exactly those two ticks. There are no geometric or continuous-time assumptions in this argument.

## Cross-connections

- [Directed deletion–contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e): local removal can be read by a literal incidence set.
- [Prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f): maximal prime-index divisors control exactly disjoint requirements.
- [Primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md): a failed finite arithmetic certificate does not settle the actual continuous event.

The new result complements the exact Moser 9-core obstruction (gain cap) rather than equating their geometry: on this LRC finite bank the named constraints decompose completely, unlike the global gain order. No unrestricted Lonely Runner progress beyond the exact finite-tick interface is asserted.
