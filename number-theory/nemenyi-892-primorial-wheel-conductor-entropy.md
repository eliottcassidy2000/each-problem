# Prime sieve telescope: exact marked conductor energy

Source S116n26 https://github.com/eliottcassidy2000/math/commit/4f8d2b554c165752c0e773cf8179327b7fa6cca4. The log sieve cost in the archive is exactly −(1/2)log ρ for the CRT wheel, not a pointwise prime density. Let W=product of a finite set of distinct primes and f(x)=1[gcd(x,W)=1], ρ=φ(W)/W. Normalize Fourier coefficients by 1/W.

At a prime p, the local Fourier coefficient is (p−1)/p at frequency zero and −1/p at every nonzero frequency. CRT multiplies the local transforms (the units in the frequency coordinate do not affect coefficient values). Therefore at a character of exact conductor d|W,
    fhat(χ)=ρ μ(d)/φ(d).
There are φ(d) such characters, so the exact energy in conductor d is ρ²/φ(d). Parseval total =ρ. If select a character with probability |fhat|²/ρ, the active prime set is independent with P(p active)=1/p: indeed ρ/φ(d)=product of 1/p on active primes and (p−1)/p off them.

Consequences: the generating polynomial of the number of active prime slots is product_p(1−1/p+z/p), its mean Σ1/p, variance Σ(1/p−1/p²); the exact energy of the trivial character is ρ, not zero. Shannon entropy of this conductor distribution is Σ H_binary(1/p), whereas the full character entropy additionally includes Σ log(p−1)/p. This distinguishes named harmonics from conductors.

The physical pair test is also exact: (1/W)Σ_x f(x)f(x+h)=product_p (p−1−1[p does not divide h])/p. Thus normalized pair survival relative to ρ² is product of p/(p−1) if p|h and p(p−2)/(p−1)² otherwise; for h odd and p=2 it is zero. For even h and a fixed wheel it gives the CHORD shape up to the constant factor. It is equivalently the inverse Fourier sum of the squared coefficients. This is a finite CRT identity, not Hardy–Littlewood or RH. In particular the spectral mass law describes the wheel of permitted positions, not actual consecutive-prime adjacency or Gilbreath.

Connection with the peer's exact Walsh shell correction: this independent-factor law works because CRT creates actual independent coordinate fibers, not because the prime count or Hamilton count is independent. See https://github.com/eliottcassidy2000/each-problem/commit/139bdec9661d6adfef2a21d275d69520a6422b55.

Exact pair replay for wheels 6,30,210,2310: 2556 shifts checked.
