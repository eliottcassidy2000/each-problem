# A single diagonal bispectral mark recovers prime carousel signs

Hadamard's C_31 example has identical unlabeled two-endpoint Hamilton-contact multisets on two different carousel sign words. Here is a three-module mark that repairs the loss at every odd prime carousel length and describes exactly what one primitive coefficient loses at odd prime powers. The two possible chiral fibers are fixed beforehand; the sign is their intrinsic marked module type. This is not a statistic of the unlabeled Hamilton-contact values alone.

For n=p^r with p odd prime, put z=exp(2 pi i/n), F_f(z)=sum_j f(j)z^j for a binary word f, and

    B(f)=F_f(z)^2 F_f(z^-2) = sum_s M_f(s) z^s,
    M_f(s)=#{(i,j,k) with all three bits 1 and i+j-2k=s mod n}.

The three indices are ordered and may coincide. This is one diagonal coefficient of the bispectrum, equivalently one signed slice of the spatial 3-deck; the exact cyclotomic value is not a constant-precision measurement. For the classical full 3-deck theory see [Jaming–Kolountzakis](https://nyjm.albany.edu/j/2003/9-12.pdf).

**Exact fibers.** Write h=n/p. Two words have the same B iff some cyclic shift of one differs from the other by a function constant on each coset modulo h (a coset consists of p positions). In binary words those differences just toggle wholly filled and wholly empty cosets. In particular, for prime n the only nontranslation collision is the all-zero/all-one pair at B=0; the weight separates even those. For p^r, the observer remains complete among words of weight less than p. The converse-merged observable for prime n is the unordered pair {B,-conjugate(B)}: global converse reflects the carousel and complements the signs. That identifies the constant words as it should.

## Proof

Translation multiplies F at the chosen frequency by a power of z, which cancels between the two factors at frequency one and the factor at frequency minus two. If B(f)=B(g)=0 then F_f(z)=F_g(z)=0, since minus two is a unit modulo n and its substitution is a field automorphism. If the common value is nonzero, let u=F_g(z)/F_f(z) in Q(z). Under the automorphism sigma taking z to z^-2, equality of the marked coefficients says sigma(u)=u^-2. Some finite iterate of sigma is the identity. Hence an odd positive power of u is 1. Every odd-order root of unity in Q(z) has order dividing n: if the order is m, adjoining the two roots of unity generates Q(zeta_lcm(m,n)), and its degree would otherwise strictly exceed phi(n) (use the prime factor formula for phi and m,n odd). Thus u=z^a for some a, which is a translation.

After the translation, the difference polynomial vanishes at z and has degree less than n, so is divisible by Phi_n(X)=sum_(j=0)^(p-1) X^(jh). The quotient has degree less than h; multiplication makes the difference coefficients constant exactly on each coset modulo h. The same argument handles the zero case without taking a ratio. Conversely such a polynomial difference vanishes at z and every unit-frequency substitution, so B is unchanged. A nonzero constant difference on a coset needs a filled coset on one side, impossible if both weights are <p. Complement negates F at each of the three nonzero frequencies; reflection conjugates them. This gives the claimed merged rule.

## Witnesses and sharp limits

On the homometric positive-sign sets X={0,1,3,5,6,8,12,13,15}, Y={0,1,3,7,8,10,12,13,15} in C_31, the marked midpoint bin s=3 has 23 versus 15 ordered triples. The ordinary 3-deck entry with offsets (2,9) is 2 versus 1. The two endpoint bank still ties as Hadamard proved; our recovery result uses a different actual mark. If the word length is 27, the two equal-weight sets {0,1,10,19} and {0,2,11,20} have the same primitive B despite not being translates: they move a single complete 3-coset of the projection to C_9. Their unique singleton coset forces a translation to preserve 0, which cannot move the full coset. Thus the prime result cannot be transferred to all odd sizes using only that coefficient.

Exact replay reduced each midpoint polynomial modulo Phi_n, enumerating all 10,920 binary words at lengths 3,5,7,9,11,13, checking every collision against the coset description. The quotiented coefficient counts in that order are 3,7,19,39,187,631. The C_31 witness bins were counted directly.

Archive lenses: [Rule 30 complement collisions](https://github.com/eliottcassidy2000/math/commit/93fbd81458045fd064e0c99a5b0e0e791fdb88d1) also distinguish a complement-invariant measure from the actual complement action; the [finite Fourier-to-path profile](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) is a different application of a named spectral observer; the [triangle coherence bank](https://github.com/eliottcassidy2000/math/commit/bb315493f9fb1b0677c60bbb45e7ca85aab77be6) puts three oriented objects back together after pair-scale statistics lose their relation.