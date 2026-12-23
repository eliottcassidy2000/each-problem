# Archive pass 4 (5861): sharp all-prime address precision and orientation cost of power sensors

**Status:** exact p-adic/CRT theorem, not a global absolute shtuka construction or Collatz proof. Historical packet [POWER-SENSORS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourth_power_budgets_20261208/POWER-SENSORS.md) gives the dyadic sensor, alongside [local fourth-power sums](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourth_power_budgets_20261208/FOUR-SUMS.md) and [irregular Mellin mesh](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourth_power_budgets_20261208/IRREGULAR-MESH.md). The three uses of four have different information targets.

## The all-prime theorem

For prime p, exponent m≥1 and address depth k≥1, observe x^m mod p^L for arbitrary integer x. The desired address is x mod p^k, considered modulo multiplication by the GENUINE p-adic mth roots of unity (not all mth roots modulo p^k). The exact minimum L is

L=m(k−1)+1.

For odd p, the unit ambiguity group is μ_g, g=gcd(m,p−1), the Teichmüller subgroup. For p=2 it is trivial if m is odd, and ±1 if m is even (indistinguishable at depth1). On unit-only inputs and odd p, the minimum L falls to k+v_p(m) for k≥2, and to 1 for k=1.

Proof for odd p: a nonzero output at the stated precision has valuation ma with a<k, so recover a=v_p(x). Divide by p^(ma). Writing the remaining odd-prime unit as ωu, ω Teichmüller, u∈1+pZ_p, its m-power modulo p^{L−ma} recovers ω^m mod p (thus the μ_g orbit). For t=k−a≥2 the needed unit precision is t+v_p(m). Indeed v_p(u^m−v^m)=v_p(u−v)+v_p(m) by the principal-unit factorization/LTE. The available precision is m(t−1)+1≥t+v_p(m), using v_p(m)≤m−1. For t=1 only residue-field torsion is needed. Zero output implies a≥k. Sharpness: p^(k−1) and p^k collide at precision L−1, and are not even in the same valuation class. Unit-only sharpness for k≥2 is the pair 1,1+p^(k−1), whose power difference has valuation k−1+v_p(m) and whose ratio is a nontrivial principal unit modulo p^k. The p=2 proof is the archived one, using units split as ±1 times 1+4Z_2 and the signless LTE formula. At k=1 the direct parity read suffices.

## Sharp joint CRT precision and marker cost

Let target address modulus M=∏ p^k and sensor modulus Q arbitrary. Recovery up to the above independent true root actions for ALL integers x is possible exactly when Q is divisible by

Q_min(M,m)=∏_{p^k||M} p^[m(k−1)+1].

Sufficiency follows by CRT and the local theorem. For necessity at a missing/insufficient p-component, impose the two conflicting local classes p^(k−1), p^k to sufficient precision and choose equal residues on all other prime factors of Q and M. CRT produces actual integers with identical observed Q-residues but inequivalent M-addresses. Thus primes outside M cannot repair an insufficient target prime, without a separate height bound on x.

If the complete oriented address is wanted, the minimum worst-case number of values of an additional discrete marker is exactly
D=∏_{odd p|M}gcd(m,p−1) × (2 if 4|M and m even, else 1).
Indeed the sensor at Q_min determines exactly the orbit; a canonical ordering of its root translates gives a D-valued marker that resolves every orbit, allowing padding for nonunits. Conversely take unit addresses with the genuine local root actions, lifted to residue classes modulo the full Q_min. The D addresses are distinct modulo M and have identical power sensor values, and CRT constructs all of them. Every orientation marker must distinguish them. The sharp binary side budget is ceil(log₂ D). Even arbitrarily high local power precision retains these genuine torsion ambiguities; it is not a missing principal digit.

For instance m=4, M=2^8·3^3·5^2 requires Q_min=2^29·3^9·5^5, and D=2·2·4=16, exactly four orientation bits. This is a literal separation of power precision, prime support (the historical M₄=240) and torsion orientation.

Independent exhaustive check: 68 parameter triples p∈{2,3,5,7}, m≤7, k≤3, restricted to p^L≤100,000; every x mod p^L was grouped by its power and the marked orbit key. No collisions across different orbit keys; the lower-precision valuation collision replays in every case.

Cross-index: [character graded image vs integral support spill](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/character-graded-image-versus-integral-support-spill.md) distinguishes a digit image from a complete lift; [projective quadratic read cost](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) explicitly separates coefficient budget from integral height, and [240 numerical index](https://github.com/eliottcassidy2000/numerology/blob/main/240/README.md) keeps E8 roots independent of the fourth-power support modulus. The exact local marker is an actual torsion/carry sidecar in the absolute shtuka problem's common-frame comparison, not a replacement for its global product or archimedean estimate.

Next: test whether a single marked integral lift of bounded height can carry all these locally minimal sidecars simultaneously without the height growing at the CRT product scale. This theorem places the exact local target on that test.
