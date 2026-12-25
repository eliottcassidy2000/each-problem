# Transfer 663 — primitive Coxeter sieve and integral exceptional clock

Source [Opus S78](https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b) asks whether the E8 totative spectrum extends beyond the exceptional types. The answer is a complete classification within the irreducible crystallographic list, and the literal integral clock distinguishes the exceptional rows at the ramified primes.

## Classification
Using the usual Coxeter exponents, a finite irreducible crystallographic root system has Coxeter characteristic polynomial exactly Φ_h (one complete bank of primitive h-th roots) iff it is:
- A_n with n+1 prime;
- B_n or C_n with n a power of two;
- G₂, F₄, E₈.
This includes the usual small-rank type identifications. In A_n all residues 1..n occur, so they are all coprime to h=n+1 iff prime. In B_n/C_n all odd residues modulo 2n occur, so they are all coprime iff 2n is a power of two. In D_n the extra exponent n−1 is nonprimitive modulo h=2n−2 for n≥4. The exceptional exponent tables yield Φ₆, Φ₁₂, Φ₁₂Φ₃, Φ₁₈Φ₂, Φ₃₀ respectively for G₂,F₄,E₆,E₇,E₈. This is not a general prime partition of tournament values. In particular the B/C primitive lane has h=2^a: h+1 can be prime only if a itself is a power of two (otherwise 2^a+1 factors as a nontrivial odd power plus one). No assertion about later Fermat primality follows.

## Integral cyclicity and the ramified E8 clock
For E6,E7,E8 choose the star A(2,3,r) with r=3,4,5, central vertex 0, then list the arms from center outward in length order 1,2,r−1. Simple reflections in the root basis are S_i=I−e_i A_(i,*); put C=S₀S₁⋯S_(n−1). The integral Krylov matrices K_i=[e_i,Ce_i,...,C^(n−1)e_i] have determinant absolute values respectively
E6: (0,0,1,1,1,1)
E7: (0,1,0,0,1,1,1)
E8: (1,1,1,1,1,1,1,1).
The determinants here are a direct small integer certificate, not merely numerical eigenvalues; any unit entry certifies a companion matrix over Z. In particular every named simple root for this E8 Coxeter order is an integral cyclic vector. This also gives cyclicity of the characteristic module after reduction modulo every prime, including when eigenvalues merge.

Reproduce by constructing the symmetric Cartan A with 2 diagonal and −1 along each of the three arms, multiplying the displayed reflections, then for each i iterating its vector n times and taking the determinant by exact elimination. (This procedure, with the stated order, was executed using integer matrix multiplication and Bareiss.) The polynomials are those in the classification; they can also be recovered as the last-vector relation in any unit Krylov basis.

For E8 and p=2,3,5, reduce Φ₃₀: the three cases are Φ₁₅, Φ₁₀², Φ₆⁴ respectively. Indeed for h=p^a m, p∤m, cyclotomic factorization in characteristic p gives Φ_h ≡ Φ_m^φ(p^a), and the latter has distinct roots. Since C is cyclic integrally, each distinct root has a single Jordan block of size 1,2,4 respectively over an algebraic closure, not several smaller blocks. Thus its order mod 2 is 15; mod 2^k for k≥2 it is 30 since C^15=−I. At any odd prime (including 3 and 5) its order mod p is already 30: the Jordan p-part restores precisely the missing factor p when necessary. As its integral order is 30, the same holds at all odd prime powers. This is an actual ramified clock with exact finite reduction, not a metaphor based on the determinant's magnitude.

## Connections
- [Opus S2](https://github.com/eliottcassidy2000/math/commit/24e6cc78b3f39d89296d152ad5e72d9a9228b806): nonunique independent supports and portal structure suggest distinguishing an exact cyclic root vector from a spectrum alone.
- [Opus S24](https://github.com/eliottcassidy2000/math/commit/63f7aef8077128ae4b105cf6635eaac127360f99): column recurrence motivates building the entire reachable lattice by repeated named action.
- [Mac-mini S130](https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43): skew-Seidel spectrum completeness fails at seven, reminding why the integral Krylov certificate is essential.
- [Cauchy's Chebyshev term-power clocks](https://github.com/eliottcassidy2000/each-problem/commit/9e174f86fbe5beab26e0006fdae2722c6a60544e) also price the finite prime-power action rather than counting roots only. Could a physical tournament transfer realize the E8 primitive 30-clock without independent coordinates lost on reduction? No Fermat-prime cutoff or Hamilton coverage follows.
