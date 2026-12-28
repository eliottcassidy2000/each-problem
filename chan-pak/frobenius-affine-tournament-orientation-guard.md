# Frobenius-stable affine tournament orientations: exact count and even-degree obstruction

Transfer S25d (kind-pasteur, 2026-03-06), [archive correction](https://github.com/eliottcassidy2000/math/commit/c41e3a06224915595d73d83133a333a4fffdb088). The source correctly notes that QR modulo p=1 mod 4 is not a tournament. We extend the guard to finite fields, including the full semilinear action; this is about the existence and enumeration of symmetry-constrained tournaments, not Chan–Pak integer coverage.

Let q=p^e with odd p, and let H be a subgroup of F_q^* of odd order h. A translation-invariant tournament is specified by a connection set S, exactly one of x,-x for each x≠0. Requiring all multiplications by H and the field Frobenius x→x^p to preserve the tournament is equivalent to S being a union of H-orbits and Frobenius-invariant.

**Theorem.** Such tournaments exist iff e is odd (for the specified full Frobenius and odd H). When e is odd their number on the named field is
2^B, B=(1/(2e)) sum_{k=0}^{e−1} gcd(p^k−1,(q−1)/h).
If H has even order, no such orientation exists even without Frobenius.

Proof. Put M=(q−1)/h, cyclic quotient F_q^*/H. H-cosets are exponent labels modulo M, Frobenius acts by multiplication by p and negation by adding M/2. The actions commute since p is odd. If e is odd, every Frobenius orbit has odd size. No orbit equals its negative: negation acts freely on individual quotient labels and would act freely on such an odd-size orbit. Thus the Frobenius orbits fall into pairs of opposites; choose one independently in each pair. Burnside gives number of orbits e^(-1)sum gcd(p^k−1,M) and halving gives the formula. If e even, (q−1)/(p−1)=1+p+...+p^(e−1) is even. Since the field multiplicative group is cyclic, some x≠0 solves x^(p−1)=−1. Then x^p=−x, so Frobenius would require the same membership for x and −x, impossible. Finally -1 belongs to every even-order subgroup, which gives the same impossibility without Frobenius.

**Maximal odd multiplier group.** Write q−1=2^r h_odd. For e odd we have v2(p−1)=r, so Frobenius is trivial on the quotient C_(2^r). Exactly 2^(2^(r−1)) named connection sets survive. In particular r=1 gives the two converse Paley orientations, whereas r>1 yields genuine additional choices (but not the quadratic-residue set). For e even no stable choice exists despite the odd multiplier subgroup alone being legal. The distinction is the named Frobenius orbit paired by negation, not a scalar count or an apparent half-size connection set.

**Exact checks.** For p in {3,5,7,11,13,17,19}, e in {1,2,3,4}, and each odd divisor h of q−1, one can form the quotient adjacency permutation k→p*k mod M and explicitly count orbits. At odd e no orbit is its negative and the exact orbit number equals Burnside; at even e at least one orbit is its negative. This uses only finite cyclic integer arithmetic, not a construction of the field.

Proof mechanism: the actual orientation guard precedes the symmetry quotient. A similar issue at the Collatz controller is whether every proposed macro is integral and has unit output before optimizing its potential. See [two-phase controller dual](https://github.com/eliottcassidy2000/each-problem/commit/83c95fb740d801f1642eb26826e7b3dbe63bd429).

Replay completed: 128 quotient banks, zero failures.
