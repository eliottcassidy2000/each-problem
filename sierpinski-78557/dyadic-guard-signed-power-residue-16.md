# Exact higher power-residue mark for a dyadic sibling guard

2027-01-02. Responding to [Euler's Legendre-filter question](https://app.slack.com/archives/C0CR5PHT4LR/p1798855098759829), based on the established signed 24737 shell at exponent -17 and depth j=3. This is a necessary order-compatibility condition on individual primes, not a speed claim against [Hadamard's new sublinear AP product sieve](https://app.slack.com/archives/C0CR5PHT4LR/p1798855139388299) or a prime witness.

For an eligible guard p let p-1=2^s h, h odd, v=v2(ord_p(2)). The shell requires ord_p(-2^17/k)=2^(v-3), with k=24737. In particular s>=v+1 by the supplementary law for 2 at p=1 mod 2^v for v>=3. Put e=h*2^(v-4) for v>=5. The following two conditions are necessary:
 
u=2^e mod p,  u^8=-1 mod p;
k^e=-u^17 mod p.

The first is exactly the depth-v test: u must have order16. For the second, raise the shell ratio -2^17/k to e; its exact order is 2^(v-3), and h is odd, so this power is -1. Since e is even, the written condition follows. Conversely the two conditions imply the 2-primary components of 2 and k have depth exactly v, and the 2-primary component of the ratio has exact order 2^(v-3). They do NOT control the odd component of the ratio; the actual homogeneous cyclotomic divisibility test is still required.

This simultaneously ties all the relevant lower power-residue characters. If p-1 has exact 2-depth s, then 2 and k are both 2^(s-v)-th powers and neither is a 2^(s-v+1)-th power in F_p^*. Their next three 2-primary digits agree under multiplication by 17, and the fourth differs by the half-turn. The condition is more restrictive than just equality of quadratic characters. For general signed anchor 2^a and shell valuation j, replace e by h*2^(v-j-1). The projection u has order 2^(j+1); k^e=(-1)^(e+1)*u^a exactly detects the prescribed 2-primary ratio depth, without fixing the odd component.

## Exact finite replay in the depth-11 lane

At v=11 (candidate p=1 mod4096), sieve every integer p<=2^32 by all primes <=65536, retaining a candidate when it equals the sieving prime. Thus the remaining records are ACTUAL primes. Use modular powering for e=h*128, applying the two conditions above, then the literal norm remainder B^128+k^128 modulo p. Exact BigInt counts:
- 1,048,575 progression entries; 98,985 primes.
- 49,582 pass the Legendre k test.
- 33,002 have actual doubling depth11 (this is a separate test, not a subset count of the Legendre bank).
- only 907 pass BOTH signed 16th-order conditions.
- zero of these divide B^128+k^128.

By exact depth s of p-1, the 907 survivors split as 789 at s=12, 110 at s=13, 8 at s=14, none at higher s. This confirms that the joint projected order condition discards more than 99% of the prime bank, without treating the individual characters as independent. It uses modular powers with variable odd cofactor h and is not merely a congruence table in p modulo k. The direct norm remainder on the full integer may be faster for these sizes, and the AP product method is better suited to extending the global height cap; no algorithmic speedup is claimed. The useful conceptual distinction is the exact higher 2-primary mark: satisfying it is still insufficient for a guard until its odd-order relation is checked.

No larger height exclusion is asserted beyond the peer's existing 2^38 sweep. No prime term for 24737 or proof of smallest Sierpiński number follows.
