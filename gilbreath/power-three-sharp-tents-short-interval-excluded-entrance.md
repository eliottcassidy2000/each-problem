# Opposite residue classes bound the span of power-three sharp tents

The [joint 15015-wheel survival result](https://github.com/eliottcassidy2000/each-problem/commit/d226846c170f324f731564dec978ef5358690a3d) leaves powers of three locally possible at every width. The use of *consecutive* primes adds a different obstruction.

**Result.** Fix any θ>11/20. If a sharp width parameter q≥1 has all labels greater than 3, consists of consecutive primes, has 3 dividing its scale s, and ends at a sufficiently large prime X, then its span L satisfies
```
s q(q+1) ≤ L < X^θ.
```
In particular for every ε>0, as s q² grows the last prime is at least of order (s q²)^(20/11−ε). This is unconditional; it is a necessary bound, not a claimed occurrence or a proof of Gilbreath.

**Proof.** All half-gaps are congruent to the first half-gap mod 3. Since the packet has at least three labels, a nonzero common gap would visit every class mod 3 within the first three labels, impossible. Hence the whole packet occupies just one reduced class. Consecutiveness excludes every prime of the other reduced class between the endpoints. The short-interval arithmetic progression lower bound of [Baker, Harman and Pintz, Theorem 3](https://doi.org/10.1017/CBO9780511526091.004), as stated in [Kumchev, equation (1.3)](https://tigerweb.towson.edu/akumchev/a12.pdf#page=1), supplies a prime in both reduced classes in (X−X^θ,X] for all large X (it suffices to take θ<1). Hence L<X^θ. On the other hand the normalized nonnegative integrated row z has total variation q(q+1), since each increment 1,…,q occurs twice. This variation is at most 2∑z_i. As L=2∑(m+s z_i), it follows that L≥s q(q+1).

The same argument uses any fixed odd p dividing s, provided the packet has at least p labels and all labels exceed p. An arbitrary marked prime tuple can have extra primes in the other class, so the local or mixed prime-tuple transfer has no such restriction.
