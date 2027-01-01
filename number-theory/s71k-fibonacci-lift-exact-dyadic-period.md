# S71k: period-three residue and exact 2-adic lift

Actual [S71k source](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada) read in full, including script/output, session log and broadcast. Its geometric Baer identity Φ3(q²)=Φ3(q)Φ6(q) is exact, and Fibonacci x²−x−1 reduces to Φ3 over F2. The script confuses geometric-series sums with cyclotomic polynomials at composite indices, treats all higher Mersenne numbers as composite despite prime examples, and proposes an unsupported Walsh/Frobenius equivalence. Here is the exact lifting statement replacing that analogy.

Let M_a=[[1,a],[1,0]] with odd integer a. Its reduction mod2 has order3; for a even it is not an invertible binary rotation. Over Z the recurrence characteristic polynomial is x²−x−a; only its reduction is shared for all odd a. In particular M_1 and M_−1 cannot be conjugate integrally (different determinants).

For odd a, compute
M_a³−I=[[2a,a(1+a)],[1+a,a−1]],
M_a⁶−I=(a+1)[[a(a+5),a(1+3a)],[1+3a,a²+2a−1]].
The first matrix has exact minimum entry valuation 1, since a odd. The bracket in the second has even entries, with bottom right ≡2 mod4. Thus for a≠−1,
v₂(M_a⁶−I)=1+v₂(a+1)=s≥2.

Whenever M=I+2^s B with s≥2 and some odd entry in B, squaring gives M²−I=2^(s+1)(B+2^(s−1)B²) with exact same primitive B mod2. Raising to any odd power preserves s by binomial expansion. Therefore the exact multiplicative order modulo 2^E is

E=1: 3;
E≥2: 6·2^max(0,E−s) (a≠−1);
E≥2, a=−1: 6, since M_−1³=−I.

To see no shorter period, reduction modulo2 demands multiple of3; M³ not identity mod4, so a multiple of6 is needed for E≥2; the valuation calculation decides precisely the minimum required 2-power. For a=1 this gives the familiar 3·2^(E−1) dyadic Fibonacci matrix period at E≥2. For a=3 the plateau holds one tier longer; arbitrarily long plateaus occur at a≡−1 mod2^s without exact finite-order behavior over Z. At a=−1 the plateau is infinite.

This is a literal integral observer distinction. Mod2 coincidence neither identifies characteristic-zero fields nor equates the tournament converse involution with field Frobenius. The field F4 fixed subfield is F2; there is no automatic natural transformation from even Walsh degrees to that fixed field. The archive's discriminant coincidence D=21 at a=5 does not explain a forbidden Hamilton number.
