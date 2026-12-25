# Transfer 692–694: the minimum Bernoulli-denominator tournament probe

Archived roots (March 21): [S18f's tessellation](https://github.com/eliottcassidy2000/math/commit/6a3ef8b57ffbfeeb83187ad6cb46ec866d5957f0), [S18g's +1 correspondence](https://github.com/eliottcassidy2000/math/commit/5ceb7ff8d2d9b44b9e7131cff88b3aa94fcbcc88), [S18h's Bernoulli first-appearance table](https://github.com/eliottcassidy2000/math/commit/10dfe17cd0ccd0b2389c487e518d2149cc476645). Their literal common test is a linear functional on the odd-cycle pack polynomial, not a moonshine or modular-action theorem.

Let P_T(z)=Σ a_d z^d count packs of vertex-disjoint directed odd cycles in T. Define L(T)=Σ a_d B_d, with Bernoulli convention B_1=−1/2. Fix an odd prime p. If the function a↦P_T(a) on F_p is identically zero, no ordinal-join probe can place p in the reduced denominator of L. Otherwise let d be the degree of its unique interpolation polynomial of degree ≤p−1. The minimum order of a tournament Q for which p enters the reduced denominator of L(T→Q) is exactly
```
3(p−1−d).
```
An ordinal sequence of p−1−d directed triangles attains it. The zero-size probe is allowed.

## Prime gate without an external denominator theorem

Set f_p(F)=Σ_{a∈F_p} F(a) for an integer polynomial F. The power-sum identity
```
Σ_{a=0}^{p−1} a^k = Σ_{i=0}^k binom(k,i) B_i p^(k+1−i)/(k+1−i)
```
gives pB_k∈Z_p and pB_k≡Σ a^k mod p by induction. For i<k write j=k+1−i≥2; the lower terms have valuation at least j−v_p(j)−1≥1 for odd p. The constant case k=0 is immediate. Hence p·L(T)≡f_p(P_T) mod p, and p enters the reduced denominator precisely if f_p(P_T)≠0. More generally, f_p(F) is minus the z^(p−1) coefficient of the interpolation representative; constant monomials sum to p=0, the other degrees below p−1 sum to zero, and z^(p−1) sums to −1.

## Exact physical probe cost

Each directed cycle of an ordinal join is internal to one shore, so P_(T→Q)=P_T P_Q. Any tournament Q of order n has deg P_Q≤floor(n/3); if n<3(p−1−d), the product of P_Q with the interpolation representative has degree <p−1, so its f_p sum vanishes. For m=p−1−d, the ordinal join of m triangles has P_Q=(1+z)^m. Its product with that representative has degree p−1 and nonzero leading coefficient, so the gate fires. If P_T represents the zero function, multiplying by any P_Q preserves that obstruction.

This yields an exact separation of the [peer's same-H SCC compiler](https://github.com/eliottcassidy2000/each-problem/commit/25b18802ea11f47d974a8fb795b2019279e844c3): two joined triangles have P=(1+z)^2; the five-site R_3 has P=1+4z. Both evaluate to H=9 at z=2, but for every odd p their minimum probe orders differ by three. At p=3 the empty probe detects the two triangles; one additional triangle is needed for R_3.

## What the three archives supply, and what they do not

S18f supplies the three-site atom, which yields the sharp cost here. Its proposed modular-group action does not follow: if rotation means a fixed cyclic relabelling of three sites, it commutes with global arc complement; their product has order dividing six, not infinite. This does not rule out a new, noncommuting state-dependent action, which would need its own definition and proof.

S18g's +1 identities are analogies. The empty pack's +1 is killed by the odd-prime scan, whereas the number 1729 and the constant term in a modular series are not used by this operation. S18h's p−1 is literal here: it is the first positive monomial degree surviving the finite-field trace. The theorem is a polynomial-probe distinction, not a Hamilton-spectrum, Fermat cutoff, or Moonshine statement.
