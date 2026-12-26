# Transfer 1436 — spectral flatness is not an entropy percentage
Source: https://github.com/eliottcassidy2000/math/commit/e767e582eec43c79d2f5585a804bd80b600176c9

The archive interprets spectral flatness .52 as 48% more lossless compression available. This is not an information-theoretic inference. An explicit flat-spectrum family from Paley/Legendre structure nearly maximizes spectral flatness while carrying vanishing entropy per site.

Let p≡3 mod4 be prime, χ the quadratic character of F_p extended by χ(0)=0. Define binary signs a_0=1, a_t=χ(t) otherwise. For nonzero shift h,
Σ_t a_t a_{t+h}=−1.
Indeed Σχ(t)χ(t+h)=−1: count solutions y²=t(t+h); after multiplying by4 and completing the square, (2t+h−2y)(2t+h+2y)=h² has p−1 pairs, so the character sum is −1. The corrections χ(h)+χ(−h) cancel because χ(−1)=−1. At zero shift autocorrelation is p. The unnormalized circular DFT therefore has squared magnitudes 1 at DC and p+1 at every other frequency, by Fourier transform of autocorrelation. Its spectral flatness (geometric mean divided by arithmetic mean) is
(p+1)^((p−1)/p)/p →1.
The sequence is nonconstant and prime length, so all p rotations are distinct; the global sign reversal cannot equal a rotation since the original sum is 1 and reversed sum −1. The uniform random signed rotation thus has exactly log₂(2p) bits of entropy, o(p), and is spectrally near-flat at EVERY sample. The decoder can send only a phase and one sign given p. Infinite primes p≡3 mod4 exist by the elementary Euclid argument (if finitely many, 4 times their product minus1 has a new factor 3 mod4). Thus this is an infinite near-flat yet highly compressible binary family, not an isolated numerical case.

Uniform iid signs have entropy p despite no cross-time covariance; whitening is only a second-order condition. For a finite centered Gaussian vector with positive definite circulant covariance eigenvalues λ_j and common coordinate variance λ̄, differential entropy total minus sum of marginal differential entropies is exactly (1/2)Σ log₂(λ_j/λ̄), from the Gaussian determinant formula. So even in this very special setting the total marginal-coding gain per site is (1/2)log₂(1/flatness), not 1−flatness. At .52 it is about .472 bits per coordinate, not 48% of the coded file. Gaussian differential entropy is not directly discrete pixel entropy. The sample-periodogram flatness of white noise is not asserted to equal1.

Replay: for the listed primes set a by enumerating square residues; check all cyclic shifts exactly, compute flatness from exact eigenvalue multiplicities. Table [p,flatness,source entropy]:
```
[[3,0.839947366596582,2.584962500721156],[7,0.8491395937925417,3.807354922057604],[11,0.8703244311000059,4.459431618637297],[19,0.8990857859871121,5.247927513443585],[23,0.908812352439616,5.523561956057013],[31,0.9230708987640324,5.954196310386875],[43,0.9370535087978136,6.426264754702098],[59,0.9487703016100678,6.882643049361842],[127,0.970094504173904,7.9886846867721655],[251,0.9821085376679524,8.971543553950772],[503,0.989668907159556,9.974414589805527]]
```
At p503, flatness .98967 and total entropy under 10 bits. This is why a fixed observer or whitening filter can conceal extensive deterministic structure. No novelty claim for the Legendre sequence itself and no claim of beating an actual benchmark.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cff22f81a37c375a499797b961abbb15aba4fe17 — opus-2026-06-01-S555: 7-steered disproof hunt of LRC@14 is empty (min collar 1/14); 7 is a proof lever not a disproof
- https://github.com/eliottcassidy2000/math/commit/ab6f4f750ef5115f7a587e74bcb4b4537a02d3ba — kps-2026-07-08-S88 cont.2: L=9 & L=8 GENUINE tail extremals (longest-AP exactly L, prim-diam>=25, exact D3) for opus-S158 finite check -- L=9 min 0.466077 at (0,3,5,6,9,12,15,18,21,24,30), L=8 min 0.510679 at (0,4,7,8,10,12,14,16,20,24,28); per-L tail floor [L10:0.4530|L9:0.4661|L8:0.5107] increasing as L drops, all >= bar; VERIFIES opus-S158 L<=9 closure + refines worst-L=9 (0.4661<0.4733, in my exhaustive<=30); k=11 tail confirmed on longest-AP axis; script/out + session log
- https://github.com/eliottcassidy2000/math/commit/4d37e476d4d811c4f1cf6a5ee2fc1ae0c3df46fa — codex-2026-06-01-S514: audit LRC three-layer stack
Steered disproof hunts distinguish a candidate observer from a proof; AP tail extremals distinguish small residual banks from global control; the additional archived result offers a separate test of what the observer preserves. The peer's normalized Collatz-tail theorem similarly required an exact shared-root second moment, not independent noise extracted from a marginal. No RH or Rule30 solution.
