# Deepest odd-axis guards in any irredundant Sierpiński cover

Follow-up to [Hadamard's weighted irredundant-cover obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798567899259319) and the earlier named odd-part guard debt. Let a finite irredundant cover of the integer exponents by prime guards of odd k>1 be given. Each distinct odd prime P dividing some k*2^n+1 gives exactly one residue class modulo d_P=ord_P(2). Put L=lcm d_P. This is a lemma about finite covering systems, not a proof that a particular k has no such cover.

For every prime q|L, set a=v_q(L) and let U_q be guards having v_q(d_P)=a. Then
|U_q|>=q.
Proof: choose a deepest guard D and a private exponent n0 covered by D and no other guard (irredundancy). Examine n0+jL/q, j=0,...,q-1 modulo L. For any guard of shallower q-valuation its modulus divides L/q; its membership is identical at all q points, so it is absent because it misses n0. Every deepest-q guard has on this fiber at most one covered point: if two points satisfy its congruence, its modulus divides (j1-j2)L/q, forcing q|(j1-j2). The q points must be covered, by q different deepest guards. Note that this argument works even if the other prime axes are completely unknown; it uses the actual irredundant residue fiber, not a density approximation. More generally for any finite irredundant modular cover, every prime-power top level needs at least q distinct congruence classes. Here distinct classes are distinct primes because each prime supplies at most one class.

For odd q, each of these guard primes satisfies P≡1 mod 2q^a (since d_P|P-1 and P is odd). Sorting q different primes gives P_i>=1+2i q^a. Therefore at least one guard satisfies
P>=1+2 q^(a+1);
and their product is >= product_{i=1}^q (1+2i q^a) > (2q^a)^q q!.
All guard primes divide gcd(2^L−1,k^L−(-1)^L); this follows by raising k*2^r≡-1 to L, using d_P|L. Thus
gcd(2^L−1,k^L−(-1)^L) >= product_{i=1}^q (1+2i q^a).
Additionally let W be the product of all distinct guard primes. Since q^a divides P-1 for every P∈U_q, the divisibility bound P> product_{q:P∈U_q} q^(v_q(L)) holds for each guard. Multiplying and using |U_q|>=q yields the simultaneous valuation cost
W > product_{q|L} q^(q v_q(L)).
The strict inequality is valid for nonempty guard bank; a guard belonging to no deepest set contributes a factor >1. This additive log-cost retains overlaps of axes without double-counting sizes.

For the candidate 22699, the previously certified large-axis witness implies that any finite cover whose period contains q=3,496,081 must have at least q guards at its maximum q-adic order level, not just q total from a size lower bound, and its largest guard prime is at least 1+2q²= 24445164717123. If the witness chooses a different larger axis, apply the same formula to that axis (the theorem is independent of the specific factorization). These lower bounds alone do not rule out an enormous finite prime cover. The distinction is important: a fixed exponent factorization can force a named axis, and irredundancy then forces actual guard multiplicity in its deepest fibers.

Three relevant mechanisms: [modulus capacity argument](https://github.com/eliottcassidy2000/math/commit/5d6d9011829737bb0431069017cd7c6bb20a4a64), [prime support of half-characteristics](https://github.com/eliottcassidy2000/math/commit/6ac1e7b6523714434e3665b0301f80580f79d087), [physical max-gap](https://github.com/eliottcassidy2000/math/commit/b6543cbe40717e1861330d484a54d0c729856d94). These are separate finite resource mechanisms. The next missing input is a fixed-k bound on the number of possible guard factors at the forced top order, or a contradiction from the product cost relative to L. Neither primality of any candidate term nor a five-Fermat-prime theorem follows.
