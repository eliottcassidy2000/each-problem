# S531: exact resonance-support sieve for every threshold, and fully independent radix chains

Actual [S531 source](https://github.com/eliottcassidy2000/math/commit/76e935f287a67aeee68fd55cf80df7bd07d89387) proves the all-odd-harmonic parity exclusion at n=4, then says wider support at n>=6 prevents a clean congruence law. The [S526 sharp parity mass](https://github.com/eliottcassidy2000/each-problem/commit/fcfacc447421326839ca60253be3789a9a310a08) already corrects the reduced-gcd coefficient bound there. We now give the general exact SUPPORT exclusion rule (existence of a nonzero Fourier term, not its sign).

At threshold 1/n, let q=n/gcd(n,2). The nonzero harmonics of the centered safe indicator are exactly k for which q does not divide k. For any nonempty selected subset of r speeds, normalize by its own gcd to a_1,...,a_r. A full-support resonance exists iff there are residues x_i in Z/q, each nonzero, satisfying sum a_i x_i=0 mod q. Necessity follows by reduction. Conversely lift such residues to integers and adjust by multiples of q: since gcd(a_i)=1, Bezout solves sum a_i z_i=-(sum a_i x_i)/q. Then k_i=x_i+q z_i are all nonzero (indeed q∤k_i), with exact zero resonance.

The exact number of residue solutions is
```
N = (1/q) sum_{d|q} phi(d) (q-1)^r_d (-1)^(r-r_d),
r_d = #{i : d divides a_i}.
```
This follows by additive character orthogonality on Z/q: for a frequency of additive order d, the sum of the character on nonzero coordinate labels is q-1 if d|a_i, else -1. It holds for prime powers and arbitrary composites without treating local channels as independent after excluding zero.

## Simple all-q classification
For q=2 there is just one nonzero coefficient per coordinate; full-support resonance exists iff sum a_i is even, recovering the archived parity law.

For **q>=3** full-support resonance fails IF AND ONLY IF exactly one normalized speed is nonzero mod q (all others divisible by q). Proof: in that special case the one speed is a unit by gcd(a_i)=1 and the equation forces its coefficient zero, impossible. In all other cases:
- If no a_i is a unit mod q, every a_i has a nonzero annihilator coefficient, so choose those independently.
- If at least two are units, choose nonzero contributions on the unit coordinates summing to zero (pair contributions 1,-1, and if odd count at least three, use 1,1,-2 for one triple; q>=3 ensures nonzero). Pick annihilator coefficients on all nonunits. Invert each unit to recover its label.
- If exactly one is a unit and another a_j is not divisible by q, choose coefficient 1 on that a_j and annihilator labels for the other nonunits. The unit has a nonzero uniquely determined coefficient canceling a_j.
These exhaust all cases. Thus even at n=6,8,14,... there is a precise arithmetically structured vanishing rule, not merely the number of occupied harmonic classes. It is a criterion for existence of nonzero individual resonance terms; when terms exist their signed sum can still cancel. A vanishing support is sufficient for a zero centered moment, via bounded Fejer approximants.

## Exact independence for a divisibility chain
If the ordered positive speeds satisfy v_{i+1}/v_i is an integer multiple of q for every i, then every selected subset of size >=2 normalizes to lowest speed 1 with all others divisible by q. For q>=3 the classification forbids every multiway full-support resonance, so ALL centered joint moments vanish. The indicators of safety are exactly mutually independent with individual mass 1-2/n, yielding |SAFE|=(1-2/n)^m. The same conclusion holds for q=2 because selected normalized subsets have odd sum=1 mod2. This gives arbitrary large speed counts with a completely cancelled "inside debt" at any n>=3, including primitive geometric banks {1,q,q²,...}. It is also a geometric conditional-lift identity: averaging one q-lift comb samples a full equal-spaced coset, whose open danger arc has length 2/n equal to an integer multiple (1 for even n, 2 for odd n) of a q-grid spacing; outside boundary ties the count is constant, matching the Fourier support criterion. The no-support theorem is stronger because it applies to arbitrary selected speed subsets whose normalized residues have a single live coordinate, even if not the whole bank is a chain.

No sign bound follows for the remaining resonant families, and safe measure >=0 is a tautology, not the nonemptiness assertion of LRC (zero mass can be isolated or empty).

Three archive lenses: [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [private-prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9). Compare Erdős's commensuration tariff from S12 (periodic set error controlled by the fractional part of lift count); the exact integer-multiple grid duty here makes that error vanish. The CRT physical-chain interpretation is precise, but no unrestricted LRC or Collatz proof follows.
