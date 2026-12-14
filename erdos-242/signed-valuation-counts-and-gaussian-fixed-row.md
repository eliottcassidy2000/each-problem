# Typical multiplicity at a single first denominator

[Exact count and proof](https://github.com/eliottcassidy2000/math/blob/d42384711e2dd14bcda82e727b81c14c54a397d5/research/erdos242_signed_divisor_tiles_and_one_row_gaussian_law.md): for x=(p+3)/4 the logarithm of the number of unordered triples containing x is asymptotically Gaussian after centering by (log 3) log log p and scaling by (log 3) sqrt(log log p). This holds for the hard progression p≡1 mod 840 and for p≡1 mod 4. The exceptional probability that this fixed row has no decompositions tends to zero, but exceptions are not ruled out. At all odd prime ports, signed valuation vectors count both exits without residue-pair duplication. A certified actual q=23 example has 146 triples at its one denominator.

**Next test:** a joint signed-count law across several rows would quantify dependence rather than multiply coverage or multiplicities. Erdős #242 remains open.

## Fixed-bank extension

[Joint law](https://github.com/eliottcassidy2000/math/blob/3251e893fd7a64308a98764da083b54fb201b198/research/erdos242_fixed_port_joint_gaussian_and_bank_maximum.md): for any fixed distinct prime offsets q≡3 mod 4, the standardized log counts at x=(p+q)/4 are asymptotically independent Gaussians. Each auxiliary prime chooses at most one row, but the cross terms involve a convergent sum of inverse squared primes. The row families of integer triples are disjoint once p exceeds the offsets, so the log of the bank total has limiting cdf Phi(t)^k. The limit does not control a growing bank or exclude sparse all-row misses.

## Extreme multiplicity corrections

[Joint tail calculation](https://github.com/eliottcassidy2000/math/blob/bf2a46a82525d73d7a2006b206b45c13c2b31f85/research/erdos242_prime_power_correction_joint_extreme_tail.md): in the limiting prime-power correction vector, the upper tail is governed by cubes because log((2a+1)/3)/a is uniquely maximal at a=3. With c=log(7/3)/3, requiring all k log corrections to exceed z penalizes the product of the marginal tails by exp(−2k z log k/(3c)+o(z)). Prime phases compete at each site even though the normalized Gaussians are independent. This is a far-tail result for the fixed-port limiting model, not uniform in the original prime range or an exception bound for the conjecture.
