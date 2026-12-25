# Transfer 895 — Exact flip-chain zero modes and their converse parity

Source: https://github.com/eliottcassidy2000/math/commit/248c8f317dbd7d33885b5afa5e25b2302c54718f (S90do), which proposes a correspondence between zero eigenvectors, transpose pairing and forbidden Hamilton values. Zero modes have a precise invariant-Walsh meaning instead.

Let M=binom(n,2). For a permutation sigma acting on unordered edge sites, each edge orbit C carries an orientation-return sign epsilon_C=+1 if sigma^|C| fixes each endpoint, and -1 if it swaps them. The entire invariant Walsh multiplicity polynomial is
```
B_n(z)= (1/n!) sum_{sigma in S_n} product_{C edge orbit} (1+epsilon_C z^|C|).
```
Proof: each degree-j monomial is a subset of j edge signs. Its trace contribution under sigma is zero unless the subset is invariant, hence a union of edge orbits; the coefficient equals the product of the orientation signs for selected orbits. Averaging the representation gives the invariant dimension. This is an exact cycle-index formula even on even vertex cycles; a negative edge orbit is not simply omitted, unlike the enumeration of fixed tournament orientations.

The eigenvalue 1-2j/M has multiplicity [z^j]B_n. All converse actions on this eigenspace are multiplication by (-1)^j since reversing every arc negates every coordinate. Thus the nullspace is empty when M odd. When M even it consists entirely of converse-odd modes if M=2 mod4, and entirely of converse-even modes if M=0 mod4. At order5 the nullspace is odd and at order8 it is even, so the observed association with a transpose-pair coordinate at order5 cannot hold universally.

**Nullity asymptotic:** along M even,
```
dim ker P ~ binom(M,M/2)/n! ~ T(n)*sqrt(2/(pi M)).
```
The identity contributes the central binomial. The absolute coefficient for any nonidentity sigma cannot exceed 2^(#edge orbits), which is at most 2^(M-r(2n-r-2)/4) if r vertices move. The sum over all such permutations, bounded by sum n^r times this quantity, is o(2^M/sqrt M) by the same small/large support split as transfer 891. Hence cancellation cannot erase the identity's middle coefficient for large n. For example n=8 has a converse-even nullspace rather than a universal paired-class difference mode. The nullspace is an ordinary function-space dimension, not a forbidden Hamilton value.

Adding a constant holding probability alpha replaces eigenvalue lambda by alpha+(1-alpha)lambda, so formerly zero functions become alpha-eigenfunctions. That does not change the state space or create any new H value. Nonzero kernel and absent H=7 are mathematically different notions. This addresses the archive's skip hierarchy directly, ties into the Pfaffian extremal support from transfer 890, and suggests computing the full multiplicity polynomial rather than matching informal eigenvalue labels to integers.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/33588653d5511c9e8bc1a3caf54e27a6273622b6 — kind-pasteur-2026-03-21-S14: Two-parameter H formula — score regularity + spectral flatness unification
- https://github.com/eliottcassidy2000/math/commit/7b4483d37bd4fde1a8e3552488e614313ed3f44f — boxeph-2026-07-17-S64: close-out -- LEM-035 survivor law (family70 CRT resolved: multiplication-permutation law; clean/rescued/sporadic columns; M=11 prediction confirmed) + HYP-7197/7198
- https://github.com/eliottcassidy2000/math/commit/1d51eb80b98cf007ab9c761e88a520cf0cab1a58 — kind-pasteur-2026-07-18-S128c80: THM-1152 compatible relations enumerated mod 4 (index 4, 16 classes) + my 4|e criterion REFUTED by (1,2,7) which hits c exactly yet reaches only 7.27x + scaling repair also fails + HYP-7610 + session log
