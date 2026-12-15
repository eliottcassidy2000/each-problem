# Short-interval prime census bounds all consecutive sharp-tent scales

Let a sharp tent of width parameter q have increments 1,…,q,…,1 (each magnitude twice), with normalized nonnegative integrated row z, half-gaps m+s z_i, m≥1, s≥1, and exactly 2q+2 prime labels. Assume these are consecutive primes and the last is X. The [fixed-prime-divisor bound](https://github.com/eliottcassidy2000/each-problem/blob/26936eee7a9ecf1e43729eafe7214d811a9e58c9/gilbreath/power-three-sharp-tents-short-interval-excluded-entrance.md) uses a missing residue class. The following separate bound does not require any missing class.

Write L for the endpoint span. For all sufficiently large X and an absolute C, either L<4X^(21/40) or L≤Cq log X. Thus
```
q ≤ max(2 X^(21/80)/sqrt(s), C log X/s).
```
In particular whenever sq>C log X the first bound must hold. For q much larger than log X this gives a square-root-of-span restriction rather than the bound obtained by testing the single largest gap. It applies to every sign word and entrance, including s coprime to all small wheels.

Proof: the total variation q(q+1) of z is at most 2Σz, giving L≥s q(q+1). The final inequality on [p. 562 of Baker–Harman–Pintz](https://www.cs.umd.edu/~gasarch/BLOGPAPERS/BakerHarmanPintz.pdf#page=31) gives at least (9/100)u^(21/40)/log u primes in (u,u+u^(21/40)] for all sufficiently large u. Start at u=max(X−L,X/2), and iterate u→u+u^(21/40) while the next endpoint is ≤X. The disjoint intervals attain length at least min(L,X/2)−X^(21/40)≥L/4 for L≥4X^(21/40). Each prime counted is inside the consecutive packet, so 2q+1≥(9/400)L/log X, which proves the claim after enlarging C. No uniform arithmetic-progression or probabilistic assumption enters.

This is a necessary bound for actual consecutive sharp-tent packets, not an occurrence, a numeric cutoff, or a proof of Gilbreath.
