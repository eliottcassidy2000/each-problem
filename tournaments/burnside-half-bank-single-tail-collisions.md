# A Burnside divisor bank can miss a cycle even at 70% of the order

Continue the [prime-only Burnside clock](https://github.com/eliottcassidy2000/each-problem/commit/6edf122db714a769e20c45fe9586de4947c65d98). Its order-38 collision was for primes only. The full bank of all odd divisor counts through D already collides at order 10 with D=6: (1,9) versus (3,7). Both have two parts, exponent 5, and the same counts through 6; appending a 7-cycle distinguishes them. Adding common singleton cycles preserves the equality, but there is also a growing-width family.

## Exact tail classification when D >= floor(n/2)

At most one part exceeds D. Every proper divisor of such a part lies below D, because odd proper divisors are at most one third of the part. Use downward inversion on the truncated bank. A missing large part a contributes to this inverted small multiplicity vector the signed shadow

    r_l(a) = -mu(a/l) if l is a proper divisor of a, and 0 otherwise.

Indeed the complete inversion of the single part has multiplicities supported only at a, so deleting the a slot subtracts its one Möbius term at every proper divisor. A truncated collision at fixed order must have either identical tails or two distinct tails a,b of equal totient. This follows from n=sum_d phi(d) a_d, since the only omitted positive slot on each side is a_a=1 or a_b=1. If neither has a tail, or if the tails are identical, downward inversion determines the same partition.

For tails a,b, the exact small-part multiplicity difference between the a-side and b-side is r(b)-r(a). The two sides of least order use its positive and negative parts, respectively; every other solution is common padding. The orders agree precisely when phi(a)=phi(b), as also follows by summing the truncated inversion. The Burnside exponent agrees automatically: n and a_1 agree, and the omitted term phi(d) binom(a_d,2) is zero. This remains a condition for the stated D,n regime only (the least padded witness itself need not fall in a prescribed D,n regime).

## An infinite scaled family

Let L>9 be prime. Compare

    (L,9L,3,7)   and   (3L,7L,1,9).

Both have n=10(L+1), the same four parts and exponent, and identical truncated counts through D=7L−1. To see equality, probes not divisible by L see the scaled base contents just as if unscaled and the swapped unscaled pair cancels them. Probes divisible by L have d/L<7 and the unscaled parts contribute equally (if L>9, neither contributes). Within-scale pair gcd sums agree, and the cross-scale gcd sums equal those without the scaling, by coprimality and symmetry, so the exponent agrees as well. At d=7L the second bank has one more divisible part. For L>9, D/n tends to 7/10 from below along primes. This is a collision in a named observation layer, not a sharp upper bound on the recovery threshold.

Replay of all odd partitions through n=10 confirms the small witness is the first for D=floor(n/2); the larger family is proved directly. No estimate on the analytic Burnside tail follows from the collision alone.
