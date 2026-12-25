# Transfers 551–553: base-42 block entropy, reversible charts, and hidden joint dependence

Sources [S90cb](https://github.com/eliottcassidy2000/math/commit/6aaeba7387114d09c61ef7046e8c016f372621a0), [S90cc](https://github.com/eliottcassidy2000/math/commit/48691f387f56908b691fc66a01bd8f00a1a78d07), [S90cd](https://github.com/eliottcassidy2000/math/commit/aa8cf9d67749538db82945618fd7b0c3c49701ba). The archived quadratic chains do not lose one bit per step on their named positive-integer domain: their maps are strictly increasing there. Even on unrestricted real fibers, the two algebraic antecedents are not an entropy loss of exactly one bit without a distribution. The base-42 code is a radix conversion, not lossless compression of arbitrary bytes; printable ASCII charges 8 bits per output character, and an explicit block-length convention is needed for leading zero bytes.

## Exact channel law

Let X be uniform on the integer byte block 0<=X<M, M=256^b; take r=ceil(log_42 M). Use fixed width r base-42 digits. Observe the *CRT power channels* U_2=X mod 2^r, U_3=X mod 3^r, U_7=X mod 7^r. These are not the three digitwise residue streams obtained by reducing each base-42 digit separately; carrying must be accounted for if converting between the observers. CRT jointly recovers X, so their joint entropy is log_2 M=8b.

For any product modulus m of a proper subset of these powers, write M=qm+s, 0<=s<m. Exactly s residues occur q+1 times and the rest q times. This gives the exact marginal and joint-subset entropy formula, with the zero-mass term set to zero. Moreover each ratio of the residue law to uniform differs from 1 by at most m/M, so its chi-square divergence is at most (m/M)^2. The entropy deficit from log_2 m is the KL divergence to uniform, at most log_2(1+chi-square). Consequently all pairwise mutual informations are O(4^(-r)): their two-factor moduli are at most 21^r, while M>42^(r-1). Each single-channel deficit is O(36^(-r)), using m<=7^r. The 2-channel is exactly uniform since 2^r divides M.

In contrast the total correlation is

    H(U_2)+H(U_3)+H(U_7)−H(U_2,U_3,U_7)
      = r log_2 42 − 8b + O(36^(-r)).

The leading term is the missing capacity of the rectangular CRT box, not removed information. It is bounded but need not go to zero; averaged over consecutive block lengths b its empirical law converges to uniform on [0,log_2 42] and its mean to log_2 42/2. Indeed log_42 256 is irrational (a rational value would equate positive powers of 42 and 256), and this lead term is the reflected fractional part of its integer multiples times log_2 42. Thus the pairs become genuinely independent in the limit while an all-three interaction of order one often remains.

A finite contrast to the [Gaussian noisy Hamilton threshold](https://github.com/eliottcassidy2000/each-problem/commit/248754b9b681c4013d38d912d74b462be0f4f5dc): there the observation channel itself discards information, whereas here the joint CRT observer is exactly reversible but independent marginal descriptions cannot account for its finite support. All claims are about an ordinary lossless radix representation, not a security primitive.
