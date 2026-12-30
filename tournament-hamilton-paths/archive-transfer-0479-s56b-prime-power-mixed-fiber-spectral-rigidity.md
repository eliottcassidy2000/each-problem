# Transfer 479 — S56b spectral rigidity of prime circulants and a prime-power mixed-fiber extension

Source: [kind-pasteur S56b](https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52), which proposed that Hamilton path number is determined by the circulant spectrum and a prime-mod-four reversal. [Transfer 478](https://github.com/eliottcassidy2000/each-problem/commit/a2babc02d6fde7487f8bf04099ba61f20ebf9c60) refuted the Paley-maximum extrapolation at p=19. Here we prove spectral determination for prime circulants for a structural reason, and extend it to an explicit prime-power family.

## Prime case

Let S,T be tournament step sets on Z/p, p odd prime. Write lambda_S(j)=sum_{s in S} zeta^(js) where zeta is primitive. For every nonzero j the real part is -1/2, since A+A^T=J-I. Thus the multiset of squared magnitudes determines the complex spectrum: conjugate pairs have the two allowed signs of the imaginary part (real eigenvalues cause no ambiguity). If the two magnitude profiles agree, lambda_S(1)=lambda_T(j) for some nonzero j, because conjugation is also present in the profile.

The integer polynomial

    P(X)=sum_{s in S} X^s - sum_{t in jT} X^t

has degree <=p-1, constant coefficient zero, and vanishes at zeta. Its only possible nonzero cyclotomic multiple is a constant times Phi_p=1+X+...+X^(p-1), whose constant coefficient is nonzero. Thus P=0, S=jT. Multiplication by j is a labeled isomorphism, so the Hamilton path counts agree. In fact the spectrum determines the multiplier orbit and all isomorphism invariants, not only H. This does not say that a spectral statistic such as flatness determines the maximizing orbit.

## Prime powers

Let n=p^e for e>=2, m=p^(e-1), and partition residues mod n into fibers over mod m (each contains p entries). Call a connection set S mixed-fiber if every fiber contains both an element of S and an element outside S (zero is outside S). Any circulant tournament T with the same magnitude profile as such an S is a multiplier image of S.

First, a difference polynomial of degree <n vanishing at a primitive n-th root is divisible over Z by

    Phi_(p^e)(X) = 1+X^m+...+X^((p-1)m).

Its quotient has degree <m, hence its coefficient difference is constant on each m-fiber. Since both step sets have binary coefficients, a nonzero constant on a fiber can only exchange a full fiber with an empty fiber.

Second, lambda_S(1) cannot lie in Q(zeta^p). If it did, it would be fixed by the automorphism zeta -> zeta^(1+m). That multiplier preserves each fiber as a set, so the coefficient difference between S and (1+m)S has total zero in each fiber. By the first paragraph it is identically zero. But on every fiber with r nonzero mod p, multiplier 1+m acts as a full p-cycle (adds mr mod n). Invariance would require each such fiber full or empty, contradiction to mixedness.

Now a matching eigenvalue of T cannot lie at frequency divisible by p, since such values are in Q(zeta^p). It is therefore primitive and the first paragraph applies to S and jT. Mixedness of S prevents any whole-fiber exchange, so S=jT.

This proves a precise *mixed-fiber spectral rigidity* theorem, rather than the blanket composite-order claim. The proof is exact cyclotomic arithmetic and requires no numerical eigenvalue comparison.

## Census of the rigidity family

The zero fiber contains (p-1)/2 opposite pairs and is automatically mixed. Nonzero fibers come in opposite pairs r,-r, one arbitrary binary p-vector determines the other. Mixedness selects 2^p-2 of the 2^p possible vectors on each pair. Consequently the number of mixed-fiber tournament connection sets is

    2^((p-1)/2) (2^p-2)^((m-1)/2),

out of 2^((n-1)/2); the exact fraction is (1-2^(1-p))^((m-1)/2). At n=9, this is 12 of 16, and at n=25 it is 3600 of 4096. For composite prime powers the possible primitive spectral ambiguity is entirely concentrated in the full/empty fiber exchanges (the lower-order spectrum may still distinguish them). This is the same literal lift-coordinate issue as in the Collatz potential bank and the marked finite cover wheel.

No global Hamilton maximization claim follows. The first real remaining test is whether matching lower-conductor data can leave a genuine full-fiber spectral collision with different Hamilton counts outside the rigidity family.
